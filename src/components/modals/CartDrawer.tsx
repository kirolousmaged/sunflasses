'use client'

import { AnimatePresence, motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { X, Trash } from '@phosphor-icons/react'
import { useCart } from '@/context/CartContext'
import { formatPrice } from '@/lib/utils'
import QuantityInput from '@/components/ui/QuantityInput'

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, total, itemCount } = useCart()

  return (
    <>
      {/* Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/40 z-50"
            onClick={closeCart}
          />
        )}
      </AnimatePresence>

      {/* Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-white z-50 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-boutiq-gray8">
              <div className="flex items-center gap-2">
                <h2 className="font-urbanist font-medium text-xl text-boutiq-black">Cart</h2>
                {itemCount > 0 && (
                  <span className="font-urbanist font-normal text-base text-boutiq-gray60">
                    ({itemCount})
                  </span>
                )}
              </div>
              <button
                onClick={closeCart}
                className="text-boutiq-black hover:text-boutiq-gray60 transition-colors"
                aria-label="Close cart"
              >
                <X size={24} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 px-6">
                  <p className="font-urbanist font-medium text-xl text-boutiq-black">
                    Your cart is empty
                  </p>
                  <p className="font-urbanist text-base text-boutiq-gray60 text-center">
                    Add some beautiful sunglasses to get started.
                  </p>
                  <Link
                    href="/shop/category/all"
                    onClick={closeCart}
                    className="mt-4 font-urbanist font-medium text-base text-boutiq-black underline hover:text-boutiq-gray60 transition-colors"
                  >
                    Shop Now
                  </Link>
                </div>
              ) : (
                <div className="flex flex-col divide-y divide-boutiq-gray8">
                  {items.map((item) => {
                    const price = item.product.isSale && item.product.salePrice
                      ? item.product.salePrice
                      : item.product.price
                    return (
                      <div key={item.product.id} className="flex gap-4 p-6">
                        {/* Thumbnail */}
                        <div className="relative w-20 h-20 flex-shrink-0 bg-boutiq-gray5 overflow-hidden">
                          <Image
                            src={item.product.images[0]}
                            alt={item.product.name}
                            fill
                            className="object-cover"
                          />
                        </div>

                        {/* Info */}
                        <div className="flex flex-col flex-1 gap-2">
                          <div className="flex justify-between items-start">
                            <Link
                              href={`/shop/${item.product.slug}`}
                              onClick={closeCart}
                              className="font-urbanist font-medium text-base text-boutiq-black hover:text-boutiq-gray60 transition-colors leading-tight"
                            >
                              {item.product.name}
                            </Link>
                            <button
                              onClick={() => removeItem(item.product.id)}
                              className="text-boutiq-gray30 hover:text-boutiq-black transition-colors ml-2 flex-shrink-0"
                              aria-label="Remove item"
                            >
                              <Trash size={16} />
                            </button>
                          </div>

                          <p className="font-urbanist text-base text-boutiq-gray60">
                            {formatPrice(price)}
                          </p>

                          <QuantityInput
                            value={item.quantity}
                            onChange={(qty) => updateQuantity(item.product.id, qty)}
                          />
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-boutiq-gray8 p-6 flex flex-col gap-4">
                <div className="flex justify-between items-center">
                  <span className="font-urbanist font-medium text-base text-boutiq-black">
                    Subtotal
                  </span>
                  <span className="font-urbanist font-medium text-xl text-boutiq-black">
                    {formatPrice(total)}
                  </span>
                </div>
                <p className="font-urbanist text-[14px] text-boutiq-gray60">
                  Shipping and taxes calculated at checkout.
                </p>
                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="w-full h-12 bg-boutiq-black text-white font-urbanist font-medium text-base hover:bg-boutiq-hover transition-colors flex items-center justify-center"
                >
                  Checkout
                </Link>
                <button
                  onClick={closeCart}
                  className="w-full h-12 border border-boutiq-gray15 text-boutiq-black font-urbanist font-medium text-base hover:border-boutiq-black transition-colors"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
