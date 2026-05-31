'use client'

import { useEffect, useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { cn } from '@/lib/utils'

type OrderStatus = 'PENDING' | 'CONFIRMED' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED' | 'RETURNED'
type PaymentStatus = 'UNPAID' | 'PAID' | 'REFUNDED' | 'FAILED'

interface OrderCustomer {
  name: string
  email: string
}

interface AdminOrder {
  id: string
  orderNumber: string
  customer: OrderCustomer
  itemsCount: number
  total: number
  paymentMethod: string
  paymentStatus: PaymentStatus
  status: OrderStatus
  createdAt: string
}

interface PaginationMeta {
  page: number
  limit: number
  total: number
  totalPages: number
}

const STATUS_TABS: { label: string; value: OrderStatus | 'ALL' }[] = [
  { label: 'All', value: 'ALL' },
  { label: 'Pending', value: 'PENDING' },
  { label: 'Confirmed', value: 'CONFIRMED' },
  { label: 'Processing', value: 'PROCESSING' },
  { label: 'Shipped', value: 'SHIPPED' },
  { label: 'Delivered', value: 'DELIVERED' },
  { label: 'Cancelled', value: 'CANCELLED' },
  { label: 'Returned', value: 'RETURNED' },
]

const STATUS_STYLES: Record<OrderStatus, string> = {
  PENDING:    'bg-amber-50 text-amber-700 border-amber-200',
  CONFIRMED:  'bg-blue-50 text-blue-700 border-blue-200',
  PROCESSING: 'bg-purple-50 text-purple-700 border-purple-200',
  SHIPPED:    'bg-indigo-50 text-indigo-700 border-indigo-200',
  DELIVERED:  'bg-green-50 text-green-700 border-green-200',
  CANCELLED:  'bg-red-50 text-red-700 border-red-200',
  RETURNED:   'bg-boutiq-gray5 text-boutiq-gray60 border-boutiq-gray15',
}

const PAYMENT_STATUS_STYLES: Record<PaymentStatus, string> = {
  UNPAID:   'bg-amber-50 text-amber-700',
  PAID:     'bg-green-50 text-green-700',
  REFUNDED: 'bg-blue-50 text-blue-700',
  FAILED:   'bg-red-50 text-red-700',
}

function OrderStatusBadge({ status }: { status: OrderStatus }) {
  return (
    <span className={cn('inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold border', STATUS_STYLES[status])}>
      {status.charAt(0) + status.slice(1).toLowerCase()}
    </span>
  )
}

function PaymentStatusBadge({ status }: { status: PaymentStatus }) {
  return (
    <span className={cn('inline-flex items-center px-2 py-0.5 rounded text-xs font-medium', PAYMENT_STATUS_STYLES[status])}>
      {status.charAt(0) + status.slice(1).toLowerCase()}
    </span>
  )
}

function PaymentMethodBadge({ method }: { method: string }) {
  const label = method === 'COD' ? 'Cash on Delivery' : method === 'INSTAPAY' ? 'Instapay' : method
  return (
    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-boutiq-gray5 text-boutiq-gray60 border border-boutiq-gray15">
      {label}
    </span>
  )
}

function SkeletonRow() {
  return (
    <tr className="border-b border-boutiq-gray8">
      {[100, 160, 80, 80, 100, 80, 120, 80, 60].map((w, i) => (
        <td key={i} className="px-4 py-3">
          <div className="h-4 bg-boutiq-gray8 rounded animate-pulse" style={{ width: w }} />
        </td>
      ))}
    </tr>
  )
}

function exportCSV(orders: AdminOrder[]) {
  const headers = ['Order #', 'Customer', 'Email', 'Items', 'Total', 'Payment', 'Pay Status', 'Order Status', 'Date']
  const rows = orders.map(o => [
    o.orderNumber,
    o.customer.name,
    o.customer.email,
    o.itemsCount,
    o.total.toFixed(2),
    o.paymentMethod,
    o.paymentStatus,
    o.status,
    new Date(o.createdAt).toLocaleDateString(),
  ])
  const csv = [headers, ...rows].map(r => r.map(v => `"${v}"`).join(',')).join('\n')
  const blob = new Blob([csv], { type: 'text/csv' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `orders-${new Date().toISOString().slice(0, 10)}.csv`
  a.click()
  URL.revokeObjectURL(url)
}

export default function AdminOrdersPage() {
  const router = useRouter()
  const [orders, setOrders] = useState<AdminOrder[]>([])
  const [meta, setMeta] = useState<PaginationMeta>({ page: 1, limit: 20, total: 0, totalPages: 1 })
  const [loading, setLoading] = useState(true)
  const [statusFilter, setStatusFilter] = useState<OrderStatus | 'ALL'>('ALL')
  const [search, setSearch] = useState('')
  const [searchInput, setSearchInput] = useState('')
  const [page, setPage] = useState(1)

  const fetchOrders = useCallback(async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams({ page: String(page), limit: '20' })
      if (statusFilter !== 'ALL') params.set('status', statusFilter)
      if (search) params.set('search', search)
      const res = await fetch(`/api/orders?${params}`)
      const data = await res.json()
      const raw: any[] = data.orders ?? data
      const mapped: AdminOrder[] = raw.map((o: any) => ({
        id: o.id,
        orderNumber: o.orderNumber,
        customer: {
          name: o.user?.name ?? o.guestName ?? 'Guest',
          email: o.user?.email ?? o.guestEmail ?? '—',
        },
        itemsCount: o.items?.length ?? o.itemsCount ?? 0,
        total: o.total,
        paymentMethod: o.paymentMethod,
        paymentStatus: o.paymentStatus,
        status: o.status,
        createdAt: o.createdAt,
      }))
      setOrders(mapped)
      if (data.meta) setMeta(data.meta)
      else if (data.total != null) setMeta(m => ({ ...m, total: data.total, totalPages: data.totalPages ?? 1 }))
    } catch {
      setOrders([])
    } finally {
      setLoading(false)
    }
  }, [page, statusFilter, search])

  useEffect(() => {
    fetchOrders()
  }, [fetchOrders])

  function handleStatusFilter(status: OrderStatus | 'ALL') {
    setStatusFilter(status)
    setPage(1)
  }

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault()
    setPage(1)
    setSearch(searchInput)
  }

  const formatPrice = (price: number) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price)

  const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })

  return (
    <div className="p-6 lg:p-8 font-urbanist">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-boutiq-black tracking-tight">Orders</h1>
          <p className="text-sm text-boutiq-gray60 mt-0.5">{loading ? '—' : meta.total} orders total</p>
        </div>
        <button
          onClick={() => exportCSV(orders)}
          className="inline-flex items-center gap-2 border border-boutiq-gray15 text-boutiq-black text-sm font-medium px-4 py-2.5 rounded-lg hover:bg-boutiq-gray5 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
          </svg>
          Export CSV
        </button>
      </div>

      {/* Status Tabs */}
      <div className="flex items-center gap-1 mb-5 overflow-x-auto pb-1 scrollbar-none">
        {STATUS_TABS.map(tab => (
          <button
            key={tab.value}
            onClick={() => handleStatusFilter(tab.value)}
            className={cn(
              'px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-colors',
              statusFilter === tab.value
                ? 'bg-boutiq-black text-white'
                : 'text-boutiq-gray60 hover:text-boutiq-black hover:bg-boutiq-gray5'
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Search */}
      <form onSubmit={handleSearchSubmit} className="mb-5">
        <div className="relative max-w-sm">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-boutiq-gray30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search by order number…"
            value={searchInput}
            onChange={e => setSearchInput(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm border border-boutiq-gray15 rounded-lg bg-white text-boutiq-black placeholder:text-boutiq-gray30 focus:outline-none focus:ring-2 focus:ring-boutiq-black/10 focus:border-boutiq-gray30 transition"
          />
        </div>
      </form>

      {/* Table */}
      <div className="bg-white rounded-xl border border-boutiq-gray8 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-boutiq-gray5 border-b border-boutiq-gray8">
                {['Order #', 'Customer', 'Items', 'Total', 'Payment', 'Pay Status', 'Status', 'Date', ''].map((h, i) => (
                  <th key={i} className={cn('px-4 py-3 text-left text-xs font-semibold text-boutiq-gray60 uppercase tracking-wider', i === 8 && 'text-right')}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                Array.from({ length: 8 }).map((_, i) => <SkeletonRow key={i} />)
              ) : orders.length === 0 ? (
                <tr>
                  <td colSpan={9} className="px-4 py-12 text-center text-boutiq-gray60 text-sm">
                    No orders found.
                  </td>
                </tr>
              ) : (
                orders.map(order => (
                  <tr
                    key={order.id}
                    className="border-b border-boutiq-gray8 hover:bg-boutiq-gray5 cursor-pointer transition-colors"
                    onClick={() => router.push(`/admin/orders/${order.id}`)}
                  >
                    <td className="px-4 py-3">
                      <span className="font-mono text-xs font-semibold text-boutiq-black">{order.orderNumber}</span>
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-medium text-boutiq-black text-sm leading-tight">{order.customer.name}</p>
                      <p className="text-xs text-boutiq-gray60 mt-0.5">{order.customer.email}</p>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-boutiq-gray60">{order.itemsCount} item{order.itemsCount !== 1 ? 's' : ''}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="font-semibold text-boutiq-black tabular-nums">{formatPrice(order.total)}</span>
                    </td>
                    <td className="px-4 py-3">
                      <PaymentMethodBadge method={order.paymentMethod} />
                    </td>
                    <td className="px-4 py-3">
                      <PaymentStatusBadge status={order.paymentStatus} />
                    </td>
                    <td className="px-4 py-3">
                      <OrderStatusBadge status={order.status} />
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-xs text-boutiq-gray60 whitespace-nowrap">{formatDate(order.createdAt)}</span>
                    </td>
                    <td className="px-4 py-3 text-right" onClick={e => e.stopPropagation()}>
                      <button
                        onClick={() => router.push(`/admin/orders/${order.id}`)}
                        className="text-xs font-medium px-2.5 py-1 rounded border border-boutiq-gray15 text-boutiq-black hover:bg-boutiq-gray5 transition-colors"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {!loading && meta.totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-boutiq-gray8 bg-boutiq-gray5">
            <p className="text-xs text-boutiq-gray60">Page {meta.page} of {meta.totalPages} &middot; {meta.total} orders</p>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className="px-3 py-1.5 text-xs font-medium rounded border border-boutiq-gray15 text-boutiq-black disabled:opacity-40 hover:bg-white transition-colors"
              >
                Previous
              </button>
              {Array.from({ length: Math.min(meta.totalPages, 7) }, (_, i) => i + 1).map(pageNum => (
                <button
                  key={pageNum}
                  onClick={() => setPage(pageNum)}
                  className={cn(
                    'w-8 h-7 text-xs font-medium rounded border transition-colors',
                    page === pageNum ? 'bg-boutiq-black text-white border-boutiq-black' : 'border-boutiq-gray15 text-boutiq-black hover:bg-white'
                  )}
                >
                  {pageNum}
                </button>
              ))}
              <button
                onClick={() => setPage(p => Math.min(meta.totalPages, p + 1))}
                disabled={page === meta.totalPages}
                className="px-3 py-1.5 text-xs font-medium rounded border border-boutiq-gray15 text-boutiq-black disabled:opacity-40 hover:bg-white transition-colors"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
