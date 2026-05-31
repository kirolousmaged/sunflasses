import { prisma } from './prisma'
import type { Product as PrismaProduct, ProductImage, Category } from '@prisma/client'

export type FullProduct = PrismaProduct & {
  images: ProductImage[]
  category: Category | null
}

export async function getProducts(opts?: {
  isNew?: boolean
  isSale?: boolean
  categorySlug?: string
  limit?: number
  page?: number
}) {
  const where: Record<string, unknown> = { isActive: true }
  if (opts?.isNew) where.isNew = true
  if (opts?.isSale) where.isSale = true
  if (opts?.categorySlug && opts.categorySlug !== 'all') {
    where.category = { slug: opts.categorySlug }
  }

  const products = await prisma.product.findMany({
    where,
    include: {
      images: { orderBy: { position: 'asc' } },
      category: true,
    },
    orderBy: { createdAt: 'desc' },
    take: opts?.limit ?? 100,
    skip: opts?.page ? (opts.page - 1) * (opts.limit ?? 100) : 0,
  })

  return products
}

export async function getProductBySlug(slug: string): Promise<FullProduct | null> {
  return prisma.product.findUnique({
    where: { slug, isActive: true },
    include: {
      images: { orderBy: { position: 'asc' } },
      category: true,
    },
  })
}

export function productToLegacy(p: FullProduct) {
  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    price: p.price,
    salePrice: p.salePrice ?? undefined,
    images: p.images.map((img) => img.url),
    category: p.category?.slug ?? 'all',
    description: p.description,
    features: p.features,
    sizes: p.sizes as { size: string; lensWidth: string; bridgeWidth: string; templeLength: string }[],
    isNew: p.isNew,
    isSale: p.isSale,
  }
}
