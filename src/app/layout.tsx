import type { Metadata } from 'next'
import { Urbanist } from 'next/font/google'
import './globals.css'
import { CartProvider } from '@/context/CartContext'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import CartDrawer from '@/components/modals/CartDrawer'
import PopupModal from '@/components/modals/PopupModal'

const urbanist = Urbanist({
  subsets: ['latin'],
  weight: ['400', '500', '600', '800', '900'],
  variable: '--font-urbanist',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'BOUTIQ — Luxury Sunglasses',
  description:
    'Discover stylish, high-quality sunglasses designed to elevate your look and protect your eyes. Shop the BOUTIQ collection today.',
  keywords: ['sunglasses', 'luxury eyewear', 'boutiq', 'fashion', 'UV protection'],
  openGraph: {
    title: 'BOUTIQ — Luxury Sunglasses',
    description: 'Discover stylish, high-quality sunglasses designed to elevate your look.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={urbanist.variable}>
      <body className="font-urbanist bg-boutiq-bg text-boutiq-black antialiased">
        <CartProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
          <PopupModal />
        </CartProvider>
      </body>
    </html>
  )
}
