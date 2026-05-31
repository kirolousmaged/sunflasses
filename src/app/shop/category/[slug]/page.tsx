import type { Metadata } from 'next'
import ProductCard from '@/components/cards/ProductCard'
import { getProducts, productToLegacy } from '@/lib/products'

interface Props { params: Promise<{ slug: string }> }

export const revalidate = 60

export async function generateStaticParams() {
  return ['all', 'new-arrivals', 'sale', 'bestsellers'].map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const titles: Record<string, string> = { all: 'Shop All', 'new-arrivals': 'New Arrivals', sale: 'Sale', bestsellers: 'Bestsellers' }
  return { title: `${titles[slug] ?? 'Shop'} — BOUTIQ` }
}

const FILTER_LABELS: Record<string, string> = {
  all: 'Shop All', 'new-arrivals': 'New Arrivals', sale: 'Sale', bestsellers: 'Bestsellers',
}

export default async function ShopCategoryPage({ params }: Props) {
  const { slug } = await params
  const title = FILTER_LABELS[slug] ?? 'Shop'

  let products: ReturnType<typeof productToLegacy>[] = []
  try {
    const opts = slug === 'new-arrivals' ? { isNew: true } : slug === 'sale' ? { isSale: true } : {}
    const raw = await getProducts(opts)
    products = slug === 'bestsellers' ? raw.reverse().map(productToLegacy) : raw.map(productToLegacy)
  } catch {
    products = []
  }

  return (
    <div className="w-full">
      <div className="px-9 pt-[164px] pb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <h1 className="font-urbanist font-medium text-boutiq-black" style={{ fontSize: 40, lineHeight: '1.2em' }}>
          {title}
        </h1>
        <div className="flex flex-wrap gap-2">
          {Object.entries(FILTER_LABELS).map(([s, label]) => (
            <a key={s} href={`/shop/category/${s}`} className={`px-4 py-2 font-urbanist font-medium text-sm transition-colors ${slug === s ? 'bg-boutiq-black text-white' : 'bg-boutiq-gray5 text-boutiq-black hover:bg-boutiq-gray8'}`}>
              {label}
            </a>
          ))}
        </div>
      </div>
      <section className="w-full p-1">
        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} height={492} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-64 gap-4">
            <p className="font-urbanist font-medium text-xl text-boutiq-black">No products found</p>
            <a href="/shop/category/all" className="font-urbanist text-base text-boutiq-gray60 hover:text-boutiq-black underline transition-colors">
              View all products
            </a>
          </div>
        )}
      </section>
    </div>
  )
}
