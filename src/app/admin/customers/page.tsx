'use client'

import { useEffect, useState, useCallback } from 'react'
import { cn } from '@/lib/utils'

interface CustomerOrder {
  id: string
  orderNumber: string
  total: number
  status: string
  createdAt: string
}

interface Customer {
  id: string
  name: string
  email: string
  phone?: string
  ordersCount: number
  totalSpent?: number
  createdAt: string
  recentOrders?: CustomerOrder[]
}

interface PaginationMeta {
  page: number
  limit: number
  total: number
  totalPages: number
}

function SkeletonRow() {
  return (
    <tr className="border-b border-boutiq-gray8">
      {[160, 200, 120, 60, 100].map((w, i) => (
        <td key={i} className="px-4 py-3">
          <div className="h-4 bg-boutiq-gray8 rounded animate-pulse" style={{ width: w }} />
        </td>
      ))}
    </tr>
  )
}

function CustomerModal({ customer, onClose }: { customer: Customer; onClose: () => void }) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  const formatPrice = (price: number) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price)

  const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })

  const STATUS_STYLES: Record<string, string> = {
    PENDING:    'bg-amber-50 text-amber-700',
    CONFIRMED:  'bg-blue-50 text-blue-700',
    PROCESSING: 'bg-purple-50 text-purple-700',
    SHIPPED:    'bg-indigo-50 text-indigo-700',
    DELIVERED:  'bg-green-50 text-green-700',
    CANCELLED:  'bg-red-50 text-red-700',
    RETURNED:   'bg-boutiq-gray5 text-boutiq-gray60',
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Customer details for ${customer.name}`}
    >
      <div className="absolute inset-0 bg-boutiq-black/40" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-lg z-10 overflow-hidden">
        {/* Header */}
        <div className="flex items-start justify-between p-6 border-b border-boutiq-gray8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-boutiq-gray5 flex items-center justify-center flex-shrink-0">
              <span className="text-lg font-bold text-boutiq-gray60">
                {customer.name.charAt(0).toUpperCase()}
              </span>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-boutiq-black">{customer.name}</h2>
              <p className="text-sm text-boutiq-gray60">{customer.email}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-boutiq-gray5 transition-colors"
            aria-label="Close modal"
          >
            <svg className="w-4 h-4 text-boutiq-gray60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 divide-x divide-boutiq-gray8 border-b border-boutiq-gray8">
          {[
            { label: 'Orders', value: customer.ordersCount },
            { label: 'Total Spent', value: customer.totalSpent ? formatPrice(customer.totalSpent) : '—' },
            { label: 'Member Since', value: formatDate(customer.createdAt) },
          ].map(stat => (
            <div key={stat.label} className="px-4 py-4 text-center">
              <p className="text-base font-semibold text-boutiq-black">{stat.value}</p>
              <p className="text-xs text-boutiq-gray60 mt-0.5">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Contact */}
        <div className="px-6 py-4 border-b border-boutiq-gray8">
          <h3 className="text-xs font-semibold text-boutiq-gray60 uppercase tracking-widest mb-3">Contact</h3>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2 text-boutiq-gray60">
              <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
              </svg>
              <a href={`mailto:${customer.email}`} className="hover:text-boutiq-black transition-colors">{customer.email}</a>
            </div>
            {customer.phone && (
              <div className="flex items-center gap-2 text-boutiq-gray60">
                <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                </svg>
                <a href={`tel:${customer.phone}`} className="hover:text-boutiq-black transition-colors">{customer.phone}</a>
              </div>
            )}
          </div>
        </div>

        {/* Recent Orders */}
        <div className="px-6 py-4 max-h-52 overflow-y-auto">
          <h3 className="text-xs font-semibold text-boutiq-gray60 uppercase tracking-widest mb-3">Recent Orders</h3>
          {customer.recentOrders && customer.recentOrders.length > 0 ? (
            <div className="space-y-2">
              {customer.recentOrders.map(order => (
                <div key={order.id} className="flex items-center justify-between py-2 border-b border-boutiq-gray8 last:border-0">
                  <div>
                    <p className="text-xs font-mono font-semibold text-boutiq-black">{order.orderNumber}</p>
                    <p className="text-xs text-boutiq-gray60">{formatDate(order.createdAt)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={cn('text-xs px-2 py-0.5 rounded font-medium', STATUS_STYLES[order.status] ?? 'bg-boutiq-gray5 text-boutiq-gray60')}>
                      {order.status.charAt(0) + order.status.slice(1).toLowerCase()}
                    </span>
                    <span className="text-xs font-semibold text-boutiq-black tabular-nums">{formatPrice(order.total)}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-boutiq-gray60">No orders yet.</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default function AdminCustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([])
  const [meta, setMeta] = useState<PaginationMeta>({ page: 1, limit: 20, total: 0, totalPages: 1 })
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [searchInput, setSearchInput] = useState('')
  const [page, setPage] = useState(1)
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null)
  const [loadingCustomerOrders, setLoadingCustomerOrders] = useState(false)

  const fetchCustomers = useCallback(async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams({ page: String(page), limit: '20' })
      if (search) params.set('search', search)
      const res = await fetch(`/api/customers?${params}`)
      const data = await res.json()
      setCustomers(data.customers ?? data)
      if (data.meta) setMeta(data.meta)
    } catch {
      setCustomers([])
    } finally {
      setLoading(false)
    }
  }, [page, search])

  useEffect(() => {
    fetchCustomers()
  }, [fetchCustomers])

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault()
    setPage(1)
    setSearch(searchInput)
  }

  async function handleSelectCustomer(customer: Customer) {
    setSelectedCustomer(customer)
    if (!customer.recentOrders) {
      setLoadingCustomerOrders(true)
      try {
        const res = await fetch(`/api/customers/${customer.id}/orders?limit=5`)
        if (res.ok) {
          const data = await res.json()
          setSelectedCustomer(prev =>
            prev ? { ...prev, recentOrders: data.orders ?? data } : prev
          )
        }
      } finally {
        setLoadingCustomerOrders(false)
      }
    }
  }

  const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })

  return (
    <div className="p-6 lg:p-8 font-urbanist">
      {selectedCustomer && (
        <CustomerModal
          customer={
            loadingCustomerOrders
              ? { ...selectedCustomer, recentOrders: undefined }
              : selectedCustomer
          }
          onClose={() => setSelectedCustomer(null)}
        />
      )}

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-boutiq-black tracking-tight">Customers</h1>
          <p className="text-sm text-boutiq-gray60 mt-0.5">{loading ? '—' : meta.total} customers total</p>
        </div>
      </div>

      {/* Search */}
      <form onSubmit={handleSearchSubmit} className="mb-5">
        <div className="relative max-w-sm">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-boutiq-gray30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search by name or email…"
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
                {['Name', 'Email', 'Phone', 'Orders', 'Joined'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-boutiq-gray60 uppercase tracking-wider">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                Array.from({ length: 8 }).map((_, i) => <SkeletonRow key={i} />)
              ) : customers.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-12 text-center text-boutiq-gray60 text-sm">
                    No customers found.
                  </td>
                </tr>
              ) : (
                customers.map(customer => (
                  <tr
                    key={customer.id}
                    className="border-b border-boutiq-gray8 hover:bg-boutiq-gray5 cursor-pointer transition-colors"
                    onClick={() => handleSelectCustomer(customer)}
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-boutiq-gray8 flex items-center justify-center flex-shrink-0">
                          <span className="text-xs font-bold text-boutiq-gray60">
                            {customer.name.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <span className="font-medium text-boutiq-black">{customer.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-boutiq-gray60">{customer.email}</td>
                    <td className="px-4 py-3 text-boutiq-gray60">{customer.phone ?? '—'}</td>
                    <td className="px-4 py-3">
                      <span className="font-medium text-boutiq-black">{customer.ordersCount}</span>
                    </td>
                    <td className="px-4 py-3 text-boutiq-gray60 text-xs">{formatDate(customer.createdAt)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {!loading && meta.totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-boutiq-gray8 bg-boutiq-gray5">
            <p className="text-xs text-boutiq-gray60">Page {meta.page} of {meta.totalPages} &middot; {meta.total} customers</p>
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
