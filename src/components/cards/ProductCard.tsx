'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import type { Product } from '@/lib/types'
import { formatPrice, cn } from '@/lib/utils'

interface ProductCardProps {
  product: Product
  className?: string
  height?: number
}

export default function ProductCard({ product, className, height = 492 }: ProductCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
      className={cn('w-full bg-boutiq-gray5 overflow-hidden relative', className)}
      style={{ height }}
    >
      <Link href={`/shop/${product.slug}`} className="block w-full h-full">
        {/* Product Image */}
        <div className="absolute inset-0">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover"
            priority={false}
          />
        </div>

        {/* Bottom info overlay */}
        <div className="absolute bottom-8 left-8 right-8 z-10 flex items-end justify-between">
          <span className="font-urbanist font-medium text-xl text-boutiq-black leading-[1.4em]">
            {product.name}
          </span>
          <span className="font-urbanist font-medium text-base text-boutiq-black ml-4 flex-shrink-0">
            {product.isSale && product.salePrice ? (
              <span className="flex flex-col items-end">
                <span className="line-through text-boutiq-gray30 text-sm">{formatPrice(product.price)}</span>
                <span>{formatPrice(product.salePrice)}</span>
              </span>
            ) : (
              formatPrice(product.price)
            )}
          </span>
        </div>

        {/* New / Sale badge */}
        {(product.isNew || product.isSale) && (
          <div className="absolute top-6 left-6 z-10">
            <span className="font-urbanist font-medium text-[12px] uppercase tracking-wider bg-boutiq-black text-white px-3 py-1">
              {product.isSale ? 'Sale' : 'New'}
            </span>
          </div>
        )}
      </Link>
    </motion.div>
  )
}
