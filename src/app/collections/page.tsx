import type { Metadata } from 'next'
import Button from '@/components/ui/Button'

export const metadata: Metadata = {
  title: 'Collections — BOUTIQ',
  description: 'Explore our curated collections: New Arrivals, Sale, and Bestsellers.',
}

const COLLECTIONS = [
  {
    id: 'new-arrivals',
    name: 'New Arrivals',
    description: 'Discover the latest trends and new releases—fresh picks for you.',
    href: '/collections/new-arrivals',
    imageLeft: true,
  },
  {
    id: 'sale',
    name: 'Sale',
    description: "Amazing deals on your favorite items. Grab them before they're gone!",
    href: '/collections/sale',
    imageLeft: false,
  },
  {
    id: 'bestsellers',
    name: 'Bestsellers',
    description: 'Shop the most popular items, loved by our customers.',
    href: '/collections/bestsellers',
    imageLeft: true,
  },
]

export default function CollectionsPage() {
  return (
    <div className="w-full">
      {/* Header */}
      <div className="px-9 pt-[164px] pb-8">
        <h1
          className="font-urbanist font-medium text-boutiq-black"
          style={{ fontSize: 40, lineHeight: '1.2em' }}
        >
          Collections
        </h1>
      </div>

      {/* Collection banners */}
      <div className="w-full flex flex-col p-1 gap-1">
        {COLLECTIONS.map((col) => (
          <div
            key={col.id}
            className="w-full overflow-hidden flex flex-col md:flex-row"
            style={{ minHeight: 700 }}
          >
            {/* Image half */}
            {col.imageLeft && (
              <div className="flex-1 bg-boutiq-gray5 flex items-center justify-center p-4">
                <div
                  className="relative bg-boutiq-gray8 flex items-center justify-center"
                  style={{ maxWidth: '50%', width: '100%', height: 396 }}
                >
                  <span className="font-urbanist font-medium text-boutiq-gray30 text-sm tracking-widest uppercase">
                    {col.name}
                  </span>
                </div>
              </div>
            )}

            {/* Text half */}
            <div className="flex-1 bg-boutiq-gray5 flex flex-col items-center justify-center gap-2 p-4">
              <div className="flex flex-col gap-3 max-w-[396px] text-center">
                <h2
                  className="font-urbanist font-medium text-boutiq-black"
                  style={{ fontSize: 24, lineHeight: '28px' }}
                >
                  {col.name}
                </h2>
                <p
                  className="font-urbanist font-normal text-boutiq-black"
                  style={{ fontSize: 20, lineHeight: '30px' }}
                >
                  {col.description}
                </p>
                <div className="flex justify-center mt-2">
                  <Button href={col.href} variant="underline-dark-small">
                    Shop Now
                  </Button>
                </div>
              </div>
            </div>

            {/* Image half (right) */}
            {!col.imageLeft && (
              <div className="flex-1 bg-boutiq-gray5 flex items-center justify-center p-4">
                <div
                  className="relative bg-boutiq-gray8 flex items-center justify-center"
                  style={{ maxWidth: '50%', width: '100%', height: 396 }}
                >
                  <span className="font-urbanist font-medium text-boutiq-gray30 text-sm tracking-widest uppercase">
                    {col.name}
                  </span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
