import type { Metadata } from 'next'
import ProductCard from '@/components/cards/ProductCard'
import { getProducts, productToLegacy } from '@/lib/products'

export const metadata: Metadata = { title: 'Bestsellers — BOUTIQ' }
export const revalidate = 60

export default async function BestsellersPage() {
  const products = await getProducts().then((ps) => ps.map(productToLegacy)).catch(() => [])
  return (
    <div className="w-full">
      <div className="px-9 pt-[164px] pb-8">
        <h1 className="font-urbanist font-medium text-boutiq-black" style={{ fontSize: 40 }}>Bestsellers</h1>
      </div>
      <section className="w-full p-1">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1">
          {products.map((p) => <ProductCard key={p.id} product={p} height={492} />)}
        </div>
      </section>
    </div>
  )
}
