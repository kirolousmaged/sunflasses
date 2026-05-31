import type { Metadata } from 'next'
import ProductCard from '@/components/cards/ProductCard'
import { PRODUCTS } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Bestsellers — BOUTIQ',
  description: 'Shop our most popular sunglasses, loved by our customers.',
}

export default function BestsellersPage() {
  return (
    <div className="w-full">
      <div className="px-9 pt-[164px] pb-8">
        <h1 className="font-urbanist font-medium text-boutiq-black" style={{ fontSize: 40, lineHeight: '1.2em' }}>
          Bestsellers
        </h1>
      </div>
      <section className="w-full p-1">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} height={492} />
          ))}
        </div>
      </section>
    </div>
  )
}
