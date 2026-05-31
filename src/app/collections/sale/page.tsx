import type { Metadata } from 'next'
import ProductCard from '@/components/cards/ProductCard'
import { PRODUCTS } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Sale — BOUTIQ',
  description: 'Shop our sale collection and save on premium sunglasses.',
}

export default function SalePage() {
  const products = PRODUCTS.filter((p) => p.isSale)

  return (
    <div className="w-full">
      <div className="px-9 pt-[164px] pb-8">
        <h1 className="font-urbanist font-medium text-boutiq-black" style={{ fontSize: 40, lineHeight: '1.2em' }}>
          Sale
        </h1>
        <p className="font-urbanist font-normal text-boutiq-gray60 mt-2" style={{ fontSize: 20, lineHeight: '30px' }}>
          Amazing deals on your favorite items.
        </p>
      </div>
      <section className="w-full p-1">
        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} height={492} />
            ))}
          </div>
        ) : (
          <div className="flex items-center justify-center h-64">
            <p className="font-urbanist text-base text-boutiq-gray60">No sale items at this time.</p>
          </div>
        )}
      </section>
    </div>
  )
}
