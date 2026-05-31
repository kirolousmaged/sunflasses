'use client'

import { useEffect, useState } from 'react'
import { formatPrice } from '@/lib/utils'

interface AnalyticsData {
  revenue: { total: number; thisMonth: number; lastMonth: number; growth: number }
  orders: { total: number; thisMonth: number; pending: number }
  customers: { total: number; newThisMonth: number }
  topProducts: { productId: string; name: string; _sum: { quantity: number } }[]
  ordersByDay: { date: string; count: number; revenue: number }[]
}

export default function AnalyticsPage() {
  const [data, setData] = useState<AnalyticsData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/analytics')
      .then((r) => r.json())
      .then(setData)
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return <div className="space-y-4">{[...Array(4)].map((_, i) => <div key={i} className="bg-white border border-boutiq-gray8 h-32 animate-pulse" />)}</div>
  }

  if (!data) return <p className="text-boutiq-gray60">Failed to load analytics.</p>

  const maxRevenue = Math.max(...data.ordersByDay.map((d) => d.revenue), 1)
  const maxCount = Math.max(...data.ordersByDay.map((d) => d.count), 1)

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-1">
        {[
          { label: 'Total Revenue', value: formatPrice(data.revenue.total) },
          { label: 'This Month', value: formatPrice(data.revenue.thisMonth) },
          { label: 'Total Orders', value: data.orders.total.toString() },
          { label: 'Total Customers', value: data.customers.total.toString() },
        ].map((k) => (
          <div key={k.label} className="bg-white p-6 border border-boutiq-gray8">
            <p className="font-urbanist font-medium text-xs uppercase tracking-widest text-boutiq-gray30 mb-2">{k.label}</p>
            <p className="font-urbanist font-medium text-boutiq-black text-2xl">{k.value}</p>
          </div>
        ))}
      </div>

      {/* Revenue over time */}
      <div className="bg-white p-6 border border-boutiq-gray8">
        <h2 className="font-urbanist font-medium text-base text-boutiq-black mb-6">Revenue by Day (Last 30 Days)</h2>
        {data.ordersByDay.length === 0 ? (
          <p className="text-boutiq-gray60 text-sm">No order data yet.</p>
        ) : (
          <div className="space-y-6">
            {/* Revenue bars */}
            <div>
              <p className="font-urbanist text-xs text-boutiq-gray30 uppercase tracking-widest mb-3">Revenue</p>
              <div className="flex items-end gap-1 h-40">
                {data.ordersByDay.map((d, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1 group">
                    <div className="relative flex-1 w-full flex items-end">
                      <div
                        className="w-full bg-boutiq-black group-hover:opacity-70 transition-opacity"
                        style={{ height: `${Math.max(2, (d.revenue / maxRevenue) * 100)}%` }}
                        title={`${new Date(d.date).toLocaleDateString()}: ${formatPrice(d.revenue)}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {/* Orders count bars */}
            <div>
              <p className="font-urbanist text-xs text-boutiq-gray30 uppercase tracking-widest mb-3">Orders</p>
              <div className="flex items-end gap-1 h-24">
                {data.ordersByDay.map((d, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center group">
                    <div className="relative flex-1 w-full flex items-end">
                      <div
                        className="w-full bg-boutiq-gray60 group-hover:opacity-70 transition-opacity"
                        style={{ height: `${Math.max(2, (d.count / maxCount) * 100)}%` }}
                        title={`${new Date(d.date).toLocaleDateString()}: ${d.count} orders`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Top products */}
      <div className="bg-white p-6 border border-boutiq-gray8">
        <h2 className="font-urbanist font-medium text-base text-boutiq-black mb-6">Top Selling Products</h2>
        {data.topProducts.length === 0 ? (
          <p className="text-boutiq-gray60 text-sm">No sales data yet.</p>
        ) : (
          <div className="space-y-3">
            {data.topProducts.map((p, i) => {
              const maxQty = data.topProducts[0]._sum.quantity ?? 1
              const pct = ((p._sum.quantity ?? 0) / maxQty) * 100
              return (
                <div key={p.productId} className="flex items-center gap-4">
                  <span className="font-urbanist font-medium text-sm text-boutiq-gray30 w-4">{i + 1}</span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-urbanist font-medium text-sm text-boutiq-black">{p.name}</span>
                      <span className="font-urbanist text-sm text-boutiq-gray60">{p._sum.quantity} sold</span>
                    </div>
                    <div className="h-1.5 bg-boutiq-gray8 rounded-full overflow-hidden">
                      <div className="h-full bg-boutiq-black rounded-full" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Growth summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-6 border border-boutiq-gray8">
          <p className="font-urbanist text-xs text-boutiq-gray30 uppercase tracking-widest mb-2">Revenue Growth</p>
          <p className={`font-urbanist font-medium text-2xl ${data.revenue.growth >= 0 ? 'text-green-600' : 'text-red-500'}`}>
            {data.revenue.growth >= 0 ? '+' : ''}{data.revenue.growth.toFixed(1)}%
          </p>
          <p className="font-urbanist text-sm text-boutiq-gray60 mt-1">vs last month</p>
        </div>
        <div className="bg-white p-6 border border-boutiq-gray8">
          <p className="font-urbanist text-xs text-boutiq-gray30 uppercase tracking-widest mb-2">New Customers</p>
          <p className="font-urbanist font-medium text-2xl text-boutiq-black">{data.customers.newThisMonth}</p>
          <p className="font-urbanist text-sm text-boutiq-gray60 mt-1">this month</p>
        </div>
        <div className="bg-white p-6 border border-boutiq-gray8">
          <p className="font-urbanist text-xs text-boutiq-gray30 uppercase tracking-widest mb-2">Pending Orders</p>
          <p className="font-urbanist font-medium text-2xl text-yellow-600">{data.orders.pending}</p>
          <p className="font-urbanist text-sm text-boutiq-gray60 mt-1">need attention</p>
        </div>
      </div>
    </div>
  )
}
