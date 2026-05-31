import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { getAdminSession } from '@/lib/auth'

// GET /api/products
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)

    const page = Math.max(1, parseInt(searchParams.get('page') ?? '1', 10))
    const limit = Math.min(100, Math.max(1, parseInt(searchParams.get('limit') ?? '20', 10)))
    const search = searchParams.get('search')?.trim() ?? ''
    const category = searchParams.get('category')?.trim() ?? ''
    const isNewParam = searchParams.get('isNew')
    const isSaleParam = searchParams.get('isSale')
    const isActiveParam = searchParams.get('isActive')

    const adminSession = await getAdminSession()

    // Build where clause
    const where: Record<string, unknown> = {}

    // Public users only see active products
    if (!adminSession) {
      where.isActive = true
    } else if (isActiveParam !== null && isActiveParam !== '') {
      where.isActive = isActiveParam === 'true'
    }

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ]
    }

    if (category) {
      where.category = {
        OR: [
          { id: category },
          { slug: category },
        ],
      }
    }

    if (isNewParam !== null && isNewParam !== '') {
      where.isNew = isNewParam === 'true'
    }

    if (isSaleParam !== null && isSaleParam !== '') {
      where.isSale = isSaleParam === 'true'
    }

    const skip = (page - 1) * limit

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          images: {
            orderBy: { position: 'asc' },
          },
          category: true,
        },
      }),
      prisma.product.count({ where }),
    ])

    const totalPages = Math.ceil(total / limit)

    return NextResponse.json({ products, total, page, totalPages })
  } catch (error) {
    console.error('[PRODUCTS_GET]', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

const createProductSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  slug: z.string().min(1, 'Slug is required'),
  description: z.string().default(''),
  price: z.number().positive('Price must be positive'),
  salePrice: z.number().positive().nullable().optional(),
  stock: z.number().int().min(0).default(0),
  isNew: z.boolean().default(false),
  isSale: z.boolean().default(false),
  isActive: z.boolean().default(true),
  categoryId: z.string().nullable().optional(),
  features: z.array(z.string()).default([]),
  sizes: z.any().default([]),
})

// POST /api/products
export async function POST(req: NextRequest) {
  try {
    const adminSession = await getAdminSession()
    if (!adminSession) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const body = await req.json()
    const parsed = createProductSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      )
    }

    const data = parsed.data

    // Check slug uniqueness
    const existing = await prisma.product.findUnique({
      where: { slug: data.slug },
    })
    if (existing) {
      return NextResponse.json(
        { error: 'A product with this slug already exists' },
        { status: 409 }
      )
    }

    const product = await prisma.product.create({
      data: {
        name: data.name,
        slug: data.slug,
        description: data.description,
        price: data.price,
        salePrice: data.salePrice ?? null,
        stock: data.stock,
        isNew: data.isNew,
        isSale: data.isSale,
        isActive: data.isActive,
        categoryId: data.categoryId ?? null,
        features: data.features,
        sizes: data.sizes,
      },
      include: {
        images: { orderBy: { position: 'asc' } },
        category: true,
      },
    })

    return NextResponse.json({ product }, { status: 201 })
  } catch (error) {
    console.error('[PRODUCTS_POST]', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
