import type { Metadata } from 'next'
import ProductCard from '@/components/cards/ProductCard'
import { getProducts, productToLegacy } from '@/lib/products'

export const metadata: Metadata = { title: 'Sale — BOUTIQ' }
export const revalidate = 60

export default async function SalePage() {
  const products = await getProducts({ isSale: true }).then((ps) => ps.map(productToLegacy)).catch(() => [])
  return (
    <div className="w-full">
      <div className="px-9 pt-[164px] pb-8">
        <h1 className="font-urbanist font-medium text-boutiq-black" style={{ fontSize: 40 }}>Sale</h1>
      </div>
      <section className="w-full p-1">
        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1">
            {products.map((p) => <ProductCard key={p.id} product={p} height={492} />)}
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
