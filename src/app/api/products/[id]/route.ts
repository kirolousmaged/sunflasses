import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { getAdminSession } from '@/lib/auth'

type RouteParams = { params: Promise<{ id: string }> }

export async function GET(req: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params

    const product = await prisma.product.findFirst({
      where: { OR: [{ id }, { slug: id }] },
      include: {
        images: { orderBy: { position: 'asc' } },
        category: true,
      },
    })

    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 })
    }

    const relatedWhere: Record<string, unknown> = { id: { not: product.id }, isActive: true }
    if (product.categoryId) relatedWhere.categoryId = product.categoryId

    let related = await prisma.product.findMany({
      where: relatedWhere,
      take: 3,
      orderBy: { createdAt: 'desc' },
      include: { images: { orderBy: { position: 'asc' }, take: 1 }, category: true },
    })

    if (related.length < 3 && product.categoryId) {
      const existingIds = [product.id, ...related.map((r) => r.id)]
      const backfill = await prisma.product.findMany({
        where: { id: { notIn: existingIds }, isActive: true },
        take: 3 - related.length,
        orderBy: { createdAt: 'desc' },
        include: { images: { orderBy: { position: 'asc' }, take: 1 }, category: true },
      })
      related = [...related, ...backfill]
    }

    return NextResponse.json({ product, related })
  } catch (error) {
    console.error('[PRODUCT_GET]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

const updateProductSchema = z.object({
  name: z.string().min(1).optional(),
  slug: z.string().min(1).optional(),
  description: z.string().optional(),
  price: z.number().positive().optional(),
  salePrice: z.number().positive().nullable().optional(),
  stock: z.number().int().min(0).optional(),
  isNew: z.boolean().optional(),
  isSale: z.boolean().optional(),
  isActive: z.boolean().optional(),
  categoryId: z.string().nullable().optional(),
  features: z.array(z.string()).optional(),
  sizes: z.any().optional(),
})

export async function PUT(req: NextRequest, { params }: RouteParams) {
  try {
    const adminSession = await getAdminSession()
    if (!adminSession) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { id } = await params
    const body = await req.json()
    const parsed = updateProductSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json({ error: 'Validation failed', details: parsed.error.flatten().fieldErrors }, { status: 400 })
    }

    const existing = await prisma.product.findFirst({ where: { OR: [{ id }, { slug: id }] } })
    if (!existing) return NextResponse.json({ error: 'Product not found' }, { status: 404 })

    if (parsed.data.slug && parsed.data.slug !== existing.slug) {
      const slugConflict = await prisma.product.findUnique({ where: { slug: parsed.data.slug } })
      if (slugConflict) return NextResponse.json({ error: 'Slug already exists' }, { status: 409 })
    }

    const product = await prisma.product.update({
      where: { id: existing.id },
      data: parsed.data,
      include: { images: { orderBy: { position: 'asc' } }, category: true },
    })

    return NextResponse.json({ product })
  } catch (error) {
    console.error('[PRODUCT_PUT]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// Also support PATCH for partial updates
export async function PATCH(req: NextRequest, { params }: RouteParams) {
  return PUT(req, { params })
}

export async function DELETE(req: NextRequest, { params }: RouteParams) {
  try {
    const adminSession = await getAdminSession()
    if (!adminSession) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { id } = await params
    const existing = await prisma.product.findFirst({ where: { OR: [{ id }, { slug: id }] } })
    if (!existing) return NextResponse.json({ error: 'Product not found' }, { status: 404 })

    const product = await prisma.product.update({
      where: { id: existing.id },
      data: { isActive: false },
      select: { id: true, slug: true, isActive: true },
    })

    return NextResponse.json({ product })
  } catch (error) {
    console.error('[PRODUCT_DELETE]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
