import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth'
import { z } from 'zod'

const shippingAddressSchema = z.object({
  fullName: z.string().min(2),
  phone: z.string().min(7),
  email: z.string().email().optional(),
  street: z.string().min(5),
  city: z.string().min(2),
  state: z.string().optional(),
  country: z.string().default('Egypt'),
})

const orderItemSchema = z.object({
  productId: z.string(),
  quantity: z.number().int().min(1),
})

const createOrderSchema = z.object({
  items: z.array(orderItemSchema).min(1),
  paymentMethod: z.enum(['COD', 'INSTAPAY']),
  shippingAddress: shippingAddressSchema,
  notes: z.string().optional(),
  instapayRef: z.string().optional(),
  guestEmail: z.string().email().optional(),
  guestName: z.string().optional(),
})

function generateOrderNumber(): string {
  const ts = Date.now().toString(36).toUpperCase()
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase()
  return `BQ-${ts}-${rand}`
}

export async function GET(req: NextRequest) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { searchParams } = new URL(req.url)
  const page = parseInt(searchParams.get('page') ?? '1')
  const limit = parseInt(searchParams.get('limit') ?? '20')
  const status = searchParams.get('status')
  const search = searchParams.get('search')

  const where: Record<string, unknown> = {}

  // Non-admins can only see their own orders
  if (session.role !== 'ADMIN') {
    where.userId = session.userId
  } else {
    if (status) where.status = status
    if (search) {
      where.OR = [
        { orderNumber: { contains: search, mode: 'insensitive' } },
        { guestName: { contains: search, mode: 'insensitive' } },
        { guestEmail: { contains: search, mode: 'insensitive' } },
      ]
    }
  }

  const [orders, total] = await Promise.all([
    prisma.order.findMany({
      where,
      include: {
        items: { include: { product: { include: { images: { take: 1, orderBy: { position: 'asc' } } } } } },
        user: { select: { id: true, name: true, email: true } },
      },
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.order.count({ where }),
  ])

  return NextResponse.json({ orders, total, page, totalPages: Math.ceil(total / limit) })
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession()
    const body = await req.json()
    const data = createOrderSchema.parse(body)

    // Fetch products and validate stock
    const productIds = data.items.map((i) => i.productId)
    const products = await prisma.product.findMany({
      where: { id: { in: productIds }, isActive: true },
      include: { images: { take: 1, orderBy: { position: 'asc' } } },
    })

    if (products.length !== productIds.length) {
      return NextResponse.json({ error: 'One or more products not found' }, { status: 400 })
    }

    // Check stock
    for (const item of data.items) {
      const product = products.find((p) => p.id === item.productId)!
      if (product.stock < item.quantity) {
        return NextResponse.json(
          { error: `Insufficient stock for ${product.name}` },
          { status: 400 }
        )
      }
    }

    // Fetch shipping settings
    const shippingSetting = await prisma.setting.findUnique({ where: { key: 'shipping' } })
    const shippingConfig = (shippingSetting?.value as { freeShippingThreshold: number; standardRate: number }) ?? {
      freeShippingThreshold: 300,
      standardRate: 50,
    }

    // Calculate totals
    const subtotal = data.items.reduce((sum, item) => {
      const product = products.find((p) => p.id === item.productId)!
      const price = product.isSale && product.salePrice ? product.salePrice : product.price
      return sum + price * item.quantity
    }, 0)

    const shippingCost = subtotal >= shippingConfig.freeShippingThreshold ? 0 : shippingConfig.standardRate
    const total = subtotal + shippingCost

    // Create order in transaction
    const order = await prisma.$transaction(async (tx) => {
      const newOrder = await tx.order.create({
        data: {
          orderNumber: generateOrderNumber(),
          paymentMethod: data.paymentMethod,
          paymentStatus: data.paymentMethod === 'INSTAPAY' && data.instapayRef ? 'PAID' : 'PENDING',
          subtotal,
          shippingCost,
          total,
          notes: data.notes,
          instapayRef: data.instapayRef,
          shippingAddress: data.shippingAddress,
          userId: session?.userId ?? undefined,
          guestEmail: data.guestEmail,
          guestName: data.guestName,
          items: {
            create: data.items.map((item) => {
              const product = products.find((p) => p.id === item.productId)!
              const price = product.isSale && product.salePrice ? product.salePrice : product.price
              return {
                productId: item.productId,
                name: product.name,
                price,
                quantity: item.quantity,
                image: product.images[0]?.url,
              }
            }),
          },
        },
        include: { items: true },
      })

      // Decrement stock
      for (const item of data.items) {
        await tx.product.update({
          where: { id: item.productId },
          data: { stock: { decrement: item.quantity } },
        })
      }

      return newOrder
    })

    return NextResponse.json({ order }, { status: 201 })
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: err.errors[0].message }, { status: 400 })
    }
    console.error(err)
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 })
  }
}
