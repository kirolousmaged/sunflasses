'use client'

import { useState } from 'react'
import QuantityInput from '@/components/ui/QuantityInput'
import { useCart } from '@/context/CartContext'
import type { Product } from '@/lib/types'

interface AddToCartProps {
  product: Product
}

export default function AddToCart({ product }: AddToCartProps) {
  const [qty, setQty] = useState(1)
  const { addItem, openCart } = useCart()

  const handleAddToCart = () => {
    addItem(product, qty)
    openCart()
  }

  return (
    <div className="flex flex-col gap-3">
      <QuantityInput value={qty} onChange={setQty} />
      <button
        onClick={handleAddToCart}
        className="w-full h-12 bg-boutiq-black text-white font-urbanist font-medium text-base hover:bg-boutiq-hover transition-colors"
      >
        Add to Cart
      </button>
      <button className="w-full h-12 border border-boutiq-gray15 text-boutiq-black font-urbanist font-medium text-base hover:border-boutiq-black transition-colors">
        Buy Now
      </button>
    </div>
  )
}
