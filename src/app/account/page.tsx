'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

interface MeUser {
  id: string
  name: string | null
  email: string
  phone: string | null
  createdAt: string
}

interface OrderItem {
  id: string
  name: string
  quantity: number
  price: number
}

interface Order {
  id: string
  orderNumber: string
  status: string
  total: number
  createdAt: string
  items: OrderItem[]
}

const STATUS_COLORS: Record<string, string> = {
  PENDING: 'bg-amber-50 text-amber-700 border-amber-200',
  CONFIRMED: 'bg-blue-50 text-blue-700 border-blue-200',
  PROCESSING: 'bg-purple-50 text-purple-700 border-purple-200',
  SHIPPED: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  DELIVERED: 'bg-green-50 text-green-700 border-green-200',
  CANCELLED: 'bg-red-50 text-red-700 border-red-200',
  RETURNED: 'bg-boutiq-gray5 text-boutiq-gray60 border-boutiq-gray15',
}

export default function AccountPage() {
  const [user, setUser] = useState<MeUser | null>(null)
  const [orders, setOrders] = useState<Order[]>([])
  const [totalSpent, setTotalSpent] = useState(0)
  const [totalOrders, setTotalOrders] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      try {
        const [meRes, ordersRes] = await Promise.all([
          fetch('/api/auth/me'),
          fetch('/api/orders?limit=3'),
        ])
        if (meRes.ok) {
          const { user } = await meRes.json()
          setUser(user)
        }
        if (ordersRes.ok) {
          const data = await ordersRes.json()
          setOrders(data.orders ?? [])
          setTotalOrders(data.total ?? 0)
          const spent = (data.orders ?? []).reduce(
            (sum: number, o: Order) => sum + o.total,
            0
          )
          setTotalSpent(spent)
        }
      } catch {
        // handled by layout auth guard
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  function formatDate(iso: string) {
    return new Date(iso).toLocaleDateString('en-EG', {
      year: 'numeric', month: 'short', day: 'numeric',
    })
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-48 bg-boutiq-gray8 animate-pulse rounded-sm"/>
        <div className="grid grid-cols-3 gap-4">
          {[0,1,2].map((i) => (
            <div key={i} className="h-24 bg-boutiq-gray8 animate-pulse rounded-sm"/>
          ))}
        </div>
      </div>
    )
  }

  const memberSince = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString('en-EG', { year: 'numeric', month: 'long' })
    : '—'

  return (
    <div className="space-y-8">
      {/* Greeting */}
      <div>
        <h1 className="text-2xl font-semibold text-boutiq-black tracking-tight">
          Hello, {user?.name?.split(' ')[0] ?? 'there'}
        </h1>
        <p className="text-sm text-boutiq-gray60 mt-1">
          Welcome to your account dashboard
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="border border-boutiq-gray8 p-5">
          <p className="text-xs font-medium uppercase tracking-widest text-boutiq-gray60">
            Total Orders
          </p>
          <p className="mt-2 text-3xl font-semibold text-boutiq-black tabular-nums">
            {totalOrders}
          </p>
        </div>
        <div className="border border-boutiq-gray8 p-5">
          <p className="text-xs font-medium uppercase tracking-widest text-boutiq-gray60">
            Total Spent
          </p>
          <p className="mt-2 text-3xl font-semibold text-boutiq-black tabular-nums">
            {totalSpent.toLocaleString('en-EG')} <span className="text-base font-normal text-boutiq-gray60">EGP</span>
          </p>
        </div>
        <div className="border border-boutiq-gray8 p-5">
          <p className="text-xs font-medium uppercase tracking-widest text-boutiq-gray60">
            Member Since
          </p>
          <p className="mt-2 text-xl font-semibold text-boutiq-black">
            {memberSince}
          </p>
        </div>
      </div>

      {/* Recent orders */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-boutiq-black">
            Recent Orders
          </h2>
          {totalOrders > 0 && (
            <Link
              href="/account/orders"
              className="text-xs text-boutiq-gray60 hover:text-boutiq-black underline underline-offset-2 transition-colors"
            >
              View all
            </Link>
          )}
        </div>

        {orders.length === 0 ? (
          <div className="border border-boutiq-gray8 p-8 text-center">
            <p className="text-sm text-boutiq-gray60 mb-4">You haven&apos;t placed any orders yet.</p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 bg-boutiq-black text-white text-xs font-semibold uppercase tracking-widest px-5 h-10 hover:bg-boutiq-hover transition-colors"
            >
              Shop Now
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-boutiq-gray8 border border-boutiq-gray8">
            {orders.map((order) => (
              <div key={order.id} className="flex items-center justify-between px-4 py-4 gap-4">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-boutiq-black tabular-nums">
                    {order.orderNumber}
                  </p>
                  <p className="text-xs text-boutiq-gray60 mt-0.5">
                    {formatDate(order.createdAt)} &middot; {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span
                    className={`text-xs font-medium px-2 py-1 border rounded-sm ${STATUS_COLORS[order.status] ?? 'bg-boutiq-gray5 text-boutiq-gray60 border-boutiq-gray15'}`}
                  >
                    {order.status.charAt(0) + order.status.slice(1).toLowerCase()}
                  </span>
                  <span className="text-sm font-semibold text-boutiq-black tabular-nums whitespace-nowrap">
                    {order.total.toLocaleString('en-EG')} EGP
                  </span>
                  <Link
                    href={`/account/orders/${order.id}`}
                    className="text-xs text-boutiq-gray60 hover:text-boutiq-black underline underline-offset-2 transition-colors"
                  >
                    View
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick links */}
      <div>
        <h2 className="text-sm font-semibold uppercase tracking-widest text-boutiq-black mb-4">
          Quick Links
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { href: '/shop', label: 'Shop', icon: (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
            )},
            { href: '/account/orders', label: 'Orders', icon: (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <polyline points="9 11 12 14 22 4"/>
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
              </svg>
            )},
            { href: '/account/profile', label: 'Profile', icon: (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
            )},
            { href: '/account/addresses', label: 'Addresses', icon: (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
            )},
          ].map((ql) => (
            <Link
              key={ql.href}
              href={ql.href}
              className="flex flex-col items-center gap-2 p-4 border border-boutiq-gray8 hover:border-boutiq-gray30 text-boutiq-gray60 hover:text-boutiq-black transition-colors text-xs font-medium uppercase tracking-widest"
            >
              {ql.icon}
              {ql.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
