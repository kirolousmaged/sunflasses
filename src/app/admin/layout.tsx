'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
  SquaresFour,
  Package,
  ShoppingCart,
  Users,
  ChartBar,
  Gear,
  SignOut,
  List,
  X,
} from '@phosphor-icons/react'
import { cn } from '@/lib/utils'

const NAV_ITEMS = [
  { label: 'Dashboard', href: '/admin', icon: SquaresFour },
  { label: 'Products', href: '/admin/products', icon: Package },
  { label: 'Orders', href: '/admin/orders', icon: ShoppingCart },
  { label: 'Customers', href: '/admin/customers', icon: Users },
  { label: 'Analytics', href: '/admin/analytics', icon: ChartBar },
  { label: 'Settings', href: '/admin/settings', icon: Gear },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [adminName, setAdminName] = useState('Admin')

  useEffect(() => {
    fetch('/api/auth/me')
      .then((r) => r.json())
      .then((d) => { if (d.name) setAdminName(d.name) })
      .catch(() => {})
  }, [])

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push('/admin/login')
    router.refresh()
  }

  // Skip layout for login page
  if (pathname === '/admin/login') return <>{children}</>

  const Sidebar = ({ mobile = false }: { mobile?: boolean }) => (
    <div className={cn('flex flex-col h-full bg-boutiq-black text-white', mobile ? 'w-full' : 'w-64')}>
      {/* Logo */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
        <Link href="/admin" className="font-urbanist font-extrabold text-sm uppercase tracking-[0.2em]">
          BOUTIQ
        </Link>
        {mobile && (
          <button onClick={() => setSidebarOpen(false)} className="text-white/60 hover:text-white">
            <X size={20} />
          </button>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 overflow-y-auto">
        <div className="flex flex-col gap-0.5">
          {NAV_ITEMS.map((item) => {
            const isActive = item.href === '/admin'
              ? pathname === '/admin'
              : pathname.startsWith(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  'flex items-center gap-3 px-4 py-2.5 font-urbanist font-medium text-sm transition-colors',
                  isActive
                    ? 'bg-white/15 text-white'
                    : 'text-white/60 hover:text-white hover:bg-white/8'
                )}
              >
                <item.icon size={18} />
                {item.label}
              </Link>
            )
          })}
        </div>
      </nav>

      {/* User */}
      <div className="px-3 py-4 border-t border-white/10">
        <div className="flex items-center gap-3 px-4 py-2 mb-1">
          <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
            <span className="font-urbanist font-medium text-xs text-white">
              {adminName.charAt(0).toUpperCase()}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-urbanist font-medium text-sm text-white truncate">{adminName}</p>
            <p className="font-urbanist text-xs text-white/40">Administrator</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-2.5 font-urbanist font-medium text-sm text-white/60 hover:text-white hover:bg-white/8 transition-colors"
        >
          <SignOut size={18} />
          Logout
        </button>
        <Link
          href="/"
          target="_blank"
          className="w-full flex items-center gap-3 px-4 py-2.5 font-urbanist font-medium text-sm text-white/60 hover:text-white hover:bg-white/8 transition-colors"
        >
          View Store ↗
        </Link>
      </div>
    </div>
  )

  return (
    <div className="flex h-screen bg-boutiq-gray5 overflow-hidden">
      {/* Desktop sidebar */}
      <aside className="hidden md:flex flex-col w-64 flex-shrink-0">
        <Sidebar />
      </aside>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div className="w-64 flex-shrink-0">
            <Sidebar mobile />
          </div>
          <div
            className="flex-1 bg-black/50"
            onClick={() => setSidebarOpen(false)}
          />
        </div>
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="bg-white border-b border-boutiq-gray8 px-6 py-4 flex items-center gap-4">
          <button
            onClick={() => setSidebarOpen(true)}
            className="md:hidden text-boutiq-black hover:text-boutiq-gray60 transition-colors"
          >
            <List size={24} />
          </button>
          <h1 className="font-urbanist font-medium text-base text-boutiq-black capitalize flex-1">
            {NAV_ITEMS.find((n) =>
              n.href === '/admin'
                ? pathname === '/admin'
                : pathname.startsWith(n.href)
            )?.label ?? 'Admin'}
          </h1>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-auto p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
