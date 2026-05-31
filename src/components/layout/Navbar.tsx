'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import { List, X, ShoppingBag, UserCircle } from '@phosphor-icons/react'
import { useCart } from '@/context/CartContext'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { label: 'Shop', href: '/shop/category/all' },
  { label: 'Collections', href: '/collections' },
  { label: 'About', href: '/about' },
]

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()
  const { openCart, itemCount } = useCart()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-40 transition-all duration-300',
        isScrolled
          ? 'bg-white/90 backdrop-blur-sm shadow-[0_1px_0_rgba(0,0,0,0.04)]'
          : 'bg-transparent'
      )}
    >
      {/* Desktop */}
      <nav className="hidden md:flex items-center justify-between px-9 py-4">
        {/* Logo */}
        <Link
          href="/"
          className="font-urbanist font-extrabold text-sm uppercase tracking-[0.2em] text-boutiq-black hover:text-boutiq-gray60 transition-colors"
        >
          BOUTIQ
        </Link>

        {/* Center links */}
        <div className="flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href || pathname.startsWith(link.href + '/')
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'font-urbanist font-medium text-base text-boutiq-black transition-colors hover:text-boutiq-gray60',
                  isActive && 'underline underline-offset-4'
                )}
              >
                {link.label}
              </Link>
            )
          })}
        </div>

        {/* Right: Account + Cart */}
        <div className="flex items-center gap-4">
        <Link href="/account" className="text-boutiq-black hover:text-boutiq-gray60 transition-colors" aria-label="Account">
          <UserCircle size={24} />
        </Link>
        <button
          onClick={openCart}
          className="relative flex items-center gap-1 text-boutiq-black hover:text-boutiq-gray60 transition-colors"
          aria-label={`Cart (${itemCount} items)`}
        >
          <ShoppingBag size={24} />
          {itemCount > 0 && (
            <span className="absolute -top-1 -right-2 w-4 h-4 bg-boutiq-black text-white text-[10px] font-medium rounded-full flex items-center justify-center">
              {itemCount > 9 ? '9+' : itemCount}
            </span>
          )}
        </button>
        </div>
      </nav>

      {/* Mobile */}
      <div className="md:hidden">
        <div className="flex items-center justify-between px-5 py-4">
          <Link
            href="/"
            className="font-urbanist font-extrabold text-sm uppercase tracking-[0.2em] text-boutiq-black"
          >
            BOUTIQ
          </Link>

          <div className="flex items-center gap-4">
            <button
              onClick={openCart}
              className="relative text-boutiq-black"
              aria-label={`Cart (${itemCount} items)`}
            >
              <ShoppingBag size={24} />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-2 w-4 h-4 bg-boutiq-black text-white text-[10px] font-medium rounded-full flex items-center justify-center">
                  {itemCount > 9 ? '9+' : itemCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="text-boutiq-black"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <List size={24} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              className="overflow-hidden bg-white border-t border-boutiq-gray8"
            >
              <nav className="flex flex-col px-5 py-4 gap-4">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="font-urbanist font-medium text-base text-boutiq-black hover:text-boutiq-gray60 transition-colors py-2"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
