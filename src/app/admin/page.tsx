'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { formatPrice } from '@/lib/utils'

interface Analytics {
  revenue: { total: number; thisMonth: number; lastMonth: number; growth: number }
  orders: { total: number; thisMonth: number; pending: number }
  customers: { total: number; newThisMonth: number }
  lowStockProducts: { id: string; name: string; stock: number; images: { url: string }[] }[]
  recentOrders: {
    id: string
    orderNumber: string
    total: number
    status: string
    paymentMethod: string
    createdAt: string
    user?: { name?: string; email: string }
    guestName?: string
    guestEmail?: string
    items: { name: string }[]
  }[]
  ordersByDay: { date: string; count: number; revenue: number }[]
}

const STATUS_COLORS: Record<string, string> = {
  PENDING: 'bg-yellow-100 text-yellow-700',
  CONFIRMED: 'bg-blue-100 text-blue-700',
  PROCESSING: 'bg-purple-100 text-purple-700',
  SHIPPED: 'bg-indigo-100 text-indigo-700',
  DELIVERED: 'bg-green-100 text-green-700',
  CANCELLED: 'bg-red-100 text-red-700',
  RETURNED: 'bg-gray-100 text-gray-600',
}

function StatCard({
  label,
  value,
  sub,
  growth,
}: {
  label: string
  value: string
  sub?: string
  growth?: number
}) {
  return (
    <div className="bg-white p-6 border border-boutiq-gray8">
      <p className="font-urbanist font-medium text-xs uppercase tracking-widest text-boutiq-gray30 mb-3">
        {label}
      </p>
      <p className="font-urbanist font-medium text-boutiq-black" style={{ fontSize: 28 }}>
        {value}
      </p>
      {sub && (
        <p className="font-urbanist text-sm text-boutiq-gray60 mt-1">{sub}</p>
      )}
      {growth !== undefined && (
        <p className={`font-urbanist text-sm mt-1 font-medium ${growth >= 0 ? 'text-green-600' : 'text-red-500'}`}>
          {growth >= 0 ? '+' : ''}{growth.toFixed(1)}% vs last month
        </p>
      )}
    </div>
  )
}

function MiniBarChart({ data }: { data: { date: string; revenue: number }[] }) {
  if (!data.length) return <div className="h-20 flex items-center justify-center text-boutiq-gray30 text-sm">No data</div>
  const max = Math.max(...data.map((d) => d.revenue), 1)
  return (
    <div className="flex items-end gap-0.5 h-20">
      {data.slice(-30).map((d, i) => (
        <div
          key={i}
          title={`${new Date(d.date).toLocaleDateString()}: ${formatPrice(d.revenue)}`}
          className="flex-1 bg-boutiq-black rounded-sm min-w-[2px] cursor-pointer hover:opacity-70 transition-opacity"
          style={{ height: `${Math.max(4, (d.revenue / max) * 100)}%` }}
        />
      ))}
    </div>
  )
}

export default function AdminDashboard() {
  const [data, setData] = useState<Analytics | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/analytics')
      .then((r) => r.json())
      .then(setData)
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white p-6 border border-boutiq-gray8 animate-pulse h-28" />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="bg-white p-6 border border-boutiq-gray8 animate-pulse h-64" />
          ))}
        </div>
      </div>
    )
  }

  if (!data) return <p className="text-boutiq-gray60">Failed to load analytics.</p>

  return (
    <div className="space-y-6">
      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-1">
        <StatCard
          label="Total Revenue"
          value={formatPrice(data.revenue.total)}
          sub={`This month: ${formatPrice(data.revenue.thisMonth)}`}
          growth={data.revenue.growth}
        />
        <StatCard
          label="Total Orders"
          value={data.orders.total.toString()}
          sub={`${data.orders.pending} pending`}
        />
        <StatCard
          label="Customers"
          value={data.customers.total.toString()}
          sub={`+${data.customers.newThisMonth} this month`}
        />
        <StatCard
          label="This Month"
          value={formatPrice(data.revenue.thisMonth)}
          sub={`${data.orders.thisMonth} orders`}
        />
      </div>

      {/* Charts + Low Stock */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Revenue chart */}
        <div className="lg:col-span-2 bg-white p-6 border border-boutiq-gray8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-urbanist font-medium text-base text-boutiq-black">Revenue (30 days)</h2>
            <span className="font-urbanist text-sm text-boutiq-gray60">{formatPrice(data.revenue.thisMonth)} this month</span>
          </div>
          <MiniBarChart data={data.ordersByDay} />
        </div>

        {/* Low stock */}
        <div className="bg-white p-6 border border-boutiq-gray8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-urbanist font-medium text-base text-boutiq-black">Low Stock</h2>
            <Link href="/admin/products" className="font-urbanist text-xs text-boutiq-gray60 hover:text-boutiq-black underline">
              View all
            </Link>
          </div>
          {data.lowStockProducts.length === 0 ? (
            <p className="font-urbanist text-sm text-boutiq-gray60">All products are well stocked.</p>
          ) : (
            <div className="flex flex-col gap-3">
              {data.lowStockProducts.map((p) => (
                <Link key={p.id} href={`/admin/products/${p.id}`} className="flex items-center gap-3 hover:bg-boutiq-gray5 -mx-2 px-2 py-1 rounded transition-colors">
                  <div className="w-10 h-10 bg-boutiq-gray5 flex-shrink-0 overflow-hidden">
                    {p.images[0] && (
                      <img src={p.images[0].url} alt={p.name} className="w-full h-full object-cover" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-urbanist font-medium text-sm text-boutiq-black truncate">{p.name}</p>
                    <p className={`font-urbanist text-xs font-medium ${p.stock === 0 ? 'text-red-500' : p.stock < 5 ? 'text-orange-500' : 'text-yellow-600'}`}>
                      {p.stock === 0 ? 'Out of stock' : `${p.stock} left`}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recent orders */}
      <div className="bg-white border border-boutiq-gray8">
        <div className="flex items-center justify-between px-6 py-4 border-b border-boutiq-gray8">
          <h2 className="font-urbanist font-medium text-base text-boutiq-black">Recent Orders</h2>
          <Link href="/admin/orders" className="font-urbanist text-xs text-boutiq-gray60 hover:text-boutiq-black underline">
            View all
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-boutiq-gray8">
                {['Order', 'Customer', 'Items', 'Total', 'Payment', 'Status', 'Date'].map((h) => (
                  <th key={h} className="text-left px-4 py-3 font-urbanist font-medium text-xs uppercase tracking-widest text-boutiq-gray30">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.recentOrders.map((order) => {
                const customer = order.user?.name ?? order.guestName ?? order.user?.email ?? order.guestEmail ?? 'Guest'
                return (
                  <tr key={order.id} className="border-b border-boutiq-gray8 hover:bg-boutiq-gray5 cursor-pointer" onClick={() => window.location.href = `/admin/orders/${order.id}`}>
                    <td className="px-4 py-3 font-urbanist font-medium text-sm text-boutiq-black">{order.orderNumber}</td>
                    <td className="px-4 py-3 font-urbanist text-sm text-boutiq-gray60 max-w-[140px] truncate">{customer}</td>
                    <td className="px-4 py-3 font-urbanist text-sm text-boutiq-gray60">{order.items.length}</td>
                    <td className="px-4 py-3 font-urbanist font-medium text-sm text-boutiq-black">{formatPrice(order.total)}</td>
                    <td className="px-4 py-3">
                      <span className="font-urbanist text-xs font-medium text-boutiq-gray60 bg-boutiq-gray5 px-2 py-1">
                        {order.paymentMethod}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`font-urbanist text-xs font-medium px-2 py-1 ${STATUS_COLORS[order.status] ?? 'bg-gray-100 text-gray-600'}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-urbanist text-sm text-boutiq-gray60">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
