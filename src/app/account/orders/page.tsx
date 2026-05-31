'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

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

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch('/api/orders')
        if (!res.ok) {
          setError('Failed to load orders.')
          return
        }
        const data = await res.json()
        setOrders(data.orders ?? [])
      } catch {
        setError('Something went wrong.')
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

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-boutiq-black tracking-tight">My Orders</h1>
        <p className="text-sm text-boutiq-gray60 mt-1">Track and manage your orders</p>
      </div>

      {loading && (
        <div className="space-y-3">
          {[0,1,2,3].map((i) => (
            <div key={i} className="h-16 bg-boutiq-gray8 animate-pulse rounded-sm"/>
          ))}
        </div>
      )}

      {error && (
        <div className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 rounded-sm">
          {error}
        </div>
      )}

      {!loading && !error && orders.length === 0 && (
        <div className="border border-boutiq-gray8 py-16 px-4 text-center">
          <div className="w-12 h-12 rounded-full bg-boutiq-gray5 flex items-center justify-center mx-auto mb-4">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#AFB4B6" strokeWidth="1.5">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
          </div>
          <h2 className="text-base font-semibold text-boutiq-black mb-1">No orders yet</h2>
          <p className="text-sm text-boutiq-gray60 mb-6">
            When you place an order, it will appear here.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 bg-boutiq-black text-white text-xs font-semibold uppercase tracking-widest px-6 h-10 hover:bg-boutiq-hover transition-colors"
          >
            Shop Now
          </Link>
        </div>
      )}

      {!loading && !error && orders.length > 0 && (
        <>
          {/* Desktop table */}
          <div className="hidden sm:block border border-boutiq-gray8">
            <table className="w-full text-sm">
              <thead className="bg-boutiq-gray5 border-b border-boutiq-gray8">
                <tr>
                  {['Order #', 'Date', 'Items', 'Total', 'Status', ''].map((h) => (
                    <th
                      key={h}
                      className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-widest text-boutiq-gray60"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-boutiq-gray8">
                {orders.map((order) => (
                  <tr key={order.id} className="hover:bg-boutiq-gray5 transition-colors">
                    <td className="px-4 py-4 font-semibold text-boutiq-black tabular-nums">
                      {order.orderNumber}
                    </td>
                    <td className="px-4 py-4 text-boutiq-gray60">
                      {formatDate(order.createdAt)}
                    </td>
                    <td className="px-4 py-4 text-boutiq-gray60">
                      {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                    </td>
                    <td className="px-4 py-4 font-semibold text-boutiq-black tabular-nums">
                      {order.total.toLocaleString('en-EG')} EGP
                    </td>
                    <td className="px-4 py-4">
                      <span
                        className={`text-xs font-medium px-2 py-1 border rounded-sm ${STATUS_COLORS[order.status] ?? 'bg-boutiq-gray5 text-boutiq-gray60 border-boutiq-gray15'}`}
                      >
                        {order.status.charAt(0) + order.status.slice(1).toLowerCase()}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-right">
                      <Link
                        href={`/account/orders/${order.id}`}
                        className="text-xs font-medium text-boutiq-black underline underline-offset-2 hover:text-boutiq-hover transition-colors"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="sm:hidden space-y-3">
            {orders.map((order) => (
              <div key={order.id} className="border border-boutiq-gray8 p-4">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <p className="text-sm font-semibold text-boutiq-black tabular-nums">
                      {order.orderNumber}
                    </p>
                    <p className="text-xs text-boutiq-gray60 mt-0.5">
                      {formatDate(order.createdAt)}
                    </p>
                  </div>
                  <span
                    className={`text-xs font-medium px-2 py-1 border rounded-sm shrink-0 ${STATUS_COLORS[order.status] ?? 'bg-boutiq-gray5 text-boutiq-gray60 border-boutiq-gray15'}`}
                  >
                    {order.status.charAt(0) + order.status.slice(1).toLowerCase()}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-xs text-boutiq-gray60">
                    {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                  </p>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-boutiq-black tabular-nums">
                      {order.total.toLocaleString('en-EG')} EGP
                    </span>
                    <Link
                      href={`/account/orders/${order.id}`}
                      className="text-xs font-medium text-boutiq-black underline underline-offset-2"
                    >
                      View
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
