import type { Metadata } from 'next'
import ProductCard from '@/components/cards/ProductCard'
import { PRODUCTS } from '@/lib/data'

interface Props {
  params: { slug: string }
}

export async function generateStaticParams() {
  return ['all', 'new-arrivals', 'sale', 'bestsellers'].map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const titles: Record<string, string> = {
    all: 'Shop All',
    'new-arrivals': 'New Arrivals',
    sale: 'Sale',
    bestsellers: 'Bestsellers',
  }
  const title = titles[params.slug] ?? 'Shop'
  return { title: `${title} — BOUTIQ` }
}

function filterProducts(slug: string) {
  switch (slug) {
    case 'new-arrivals':
      return PRODUCTS.filter((p) => p.isNew)
    case 'sale':
      return PRODUCTS.filter((p) => p.isSale)
    case 'bestsellers':
      return [...PRODUCTS].reverse()
    default:
      return PRODUCTS
  }
}

const FILTER_LABELS: Record<string, string> = {
  all: 'Shop All',
  'new-arrivals': 'New Arrivals',
  sale: 'Sale',
  bestsellers: 'Bestsellers',
}

export default function ShopCategoryPage({ params }: Props) {
  const products = filterProducts(params.slug)
  const title = FILTER_LABELS[params.slug] ?? 'Shop'

  return (
    <div className="w-full">
      {/* Header */}
      <div className="px-9 pt-[164px] pb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <h1
          className="font-urbanist font-medium text-boutiq-black"
          style={{ fontSize: 40, lineHeight: '1.2em' }}
        >
          {title}
        </h1>

        {/* Filter pills */}
        <div className="flex flex-wrap gap-2">
          {Object.entries(FILTER_LABELS).map(([slug, label]) => (
            <a
              key={slug}
              href={`/shop/category/${slug}`}
              className={`px-4 py-2 font-urbanist font-medium text-sm transition-colors ${
                params.slug === slug
                  ? 'bg-boutiq-black text-white'
                  : 'bg-boutiq-gray5 text-boutiq-black hover:bg-boutiq-gray8'
              }`}
            >
              {label}
            </a>
          ))}
        </div>
      </div>

      {/* Grid */}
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
            <a
              href="/shop/category/all"
              className="font-urbanist text-base text-boutiq-gray60 hover:text-boutiq-black underline transition-colors"
            >
              View all products
            </a>
          </div>
        )}
      </section>
    </div>
  )
}
