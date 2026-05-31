'use client'

import { useEffect, useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { cn } from '@/lib/utils'

interface AdminProduct {
  id: string
  slug: string
  name: string
  price: number
  salePrice?: number | null
  stock: number
  isActive: boolean
  isNew?: boolean
  isSale?: boolean
  category: { id: string; name: string; slug: string } | null
  images: { id: string; url: string; alt: string | null; position: number }[]
}

interface PaginationMeta {
  page: number
  limit: number
  total: number
  totalPages: number
}

function StockBadge({ stock }: { stock: number }) {
  if (stock < 5) {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-600">
        <span className="w-1.5 h-1.5 rounded-full bg-red-500 inline-block" />
        {stock}
      </span>
    )
  }
  if (stock < 10) {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-600">
        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 inline-block" />
        {stock}
      </span>
    )
  }
  return (
    <span className="inline-flex items-center gap-1 text-xs font-medium text-boutiq-gray60">
      <span className="w-1.5 h-1.5 rounded-full bg-boutiq-gray30 inline-block" />
      {stock}
    </span>
  )
}

function StatusBadge({ isActive }: { isActive: boolean }) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold tracking-wide',
        isActive
          ? 'bg-green-50 text-green-700 border border-green-200'
          : 'bg-boutiq-gray5 text-boutiq-gray60 border border-boutiq-gray15'
      )}
    >
      {isActive ? 'Active' : 'Inactive'}
    </span>
  )
}

function SkeletonRow() {
  return (
    <tr className="border-b border-boutiq-gray8">
      {[48, 200, 100, 60, 80, 100].map((w, i) => (
        <td key={i} className="px-4 py-3">
          <div className={`h-4 bg-boutiq-gray8 rounded animate-pulse`} style={{ width: w }} />
        </td>
      ))}
      <td className="px-4 py-3">
        <div className="flex gap-2">
          <div className="w-12 h-6 bg-boutiq-gray8 rounded animate-pulse" />
          <div className="w-14 h-6 bg-boutiq-gray8 rounded animate-pulse" />
        </div>
      </td>
    </tr>
  )
}

export default function AdminProductsPage() {
  const router = useRouter()
  const [products, setProducts] = useState<AdminProduct[]>([])
  const [meta, setMeta] = useState<PaginationMeta>({ page: 1, limit: 20, total: 0, totalPages: 1 })
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [searchInput, setSearchInput] = useState('')
  const [page, setPage] = useState(1)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [togglingId, setTogglingId] = useState<string | null>(null)

  const fetchProducts = useCallback(async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: '20',
        ...(search ? { search } : {}),
      })
      const res = await fetch(`/api/products?${params}`)
      const data = await res.json()
      setProducts(data.products ?? data)
      if (data.meta) setMeta(data.meta)
    } catch {
      setProducts([])
    } finally {
      setLoading(false)
    }
  }, [page, search])

  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault()
    setPage(1)
    setSearch(searchInput)
  }

  async function handleDelete(product: AdminProduct) {
    if (!confirm(`Delete "${product.name}"? This cannot be undone.`)) return
    setDeletingId(product.id)
    try {
      await fetch(`/api/products/${product.id}`, { method: 'DELETE' })
      setProducts(prev => prev.filter(p => p.id !== product.id))
    } finally {
      setDeletingId(null)
    }
  }

  async function handleToggleActive(product: AdminProduct) {
    setTogglingId(product.id)
    try {
      const res = await fetch(`/api/products/${product.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isActive: !product.isActive }),
      })
      if (res.ok) {
        setProducts(prev =>
          prev.map(p => (p.id === product.id ? { ...p, isActive: !p.isActive } : p))
        )
      }
    } finally {
      setTogglingId(null)
    }
  }

  const formatPrice = (price: number) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price)

  return (
    <div className="p-6 lg:p-8 font-urbanist">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-boutiq-black tracking-tight">Products</h1>
          <p className="text-sm text-boutiq-gray60 mt-0.5">
            {loading ? '—' : meta.total} products total
          </p>
        </div>
        <Link
          href="/admin/products/new"
          className="inline-flex items-center gap-2 bg-boutiq-black text-white text-sm font-semibold px-4 py-2.5 rounded-lg hover:bg-boutiq-hover transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          Add Product
        </Link>
      </div>

      {/* Search */}
      <form onSubmit={handleSearchSubmit} className="mb-5">
        <div className="relative max-w-sm">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-boutiq-gray30"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search products…"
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
                <th className="px-4 py-3 text-left text-xs font-semibold text-boutiq-gray60 uppercase tracking-wider w-16">
                  Image
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-boutiq-gray60 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-boutiq-gray60 uppercase tracking-wider">
                  Price
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-boutiq-gray60 uppercase tracking-wider">
                  Stock
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-boutiq-gray60 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-boutiq-gray60 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-boutiq-gray60 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                Array.from({ length: 8 }).map((_, i) => <SkeletonRow key={i} />)
              ) : products.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center text-boutiq-gray60 text-sm">
                    No products found.{' '}
                    <Link href="/admin/products/new" className="text-boutiq-black underline font-medium">
                      Add your first product
                    </Link>
                  </td>
                </tr>
              ) : (
                products.map(product => (
                  <tr
                    key={product.id}
                    className="border-b border-boutiq-gray8 hover:bg-boutiq-gray5 cursor-pointer transition-colors"
                    onClick={() => router.push(`/admin/products/${product.id}`)}
                  >
                    <td className="px-4 py-3">
                      {product.images?.[0]?.url ? (
                        <div className="w-12 h-12 rounded-lg overflow-hidden bg-boutiq-gray5 flex-shrink-0 relative">
                          <Image
                            src={product.images[0].url}
                            alt={product.name}
                            fill
                            className="object-cover"
                            sizes="48px"
                          />
                        </div>
                      ) : (
                        <div className="w-12 h-12 rounded-lg bg-boutiq-gray8 flex items-center justify-center">
                          <svg className="w-5 h-5 text-boutiq-gray30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909M3.75 18h16.5M3.75 6h16.5" />
                          </svg>
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-medium text-boutiq-black leading-tight">{product.name}</p>
                      <p className="text-xs text-boutiq-gray60 mt-0.5">{product.slug}</p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-medium text-boutiq-black tabular-nums">
                        {formatPrice(product.price)}
                      </p>
                      {product.salePrice && (
                        <p className="text-xs text-red-500 tabular-nums mt-0.5">
                          {formatPrice(product.salePrice)}
                        </p>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <StockBadge stock={product.stock} />
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge isActive={product.isActive} />
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-boutiq-gray60 capitalize">{product.category?.name ?? '—'}</span>
                    </td>
                    <td
                      className="px-4 py-3"
                      onClick={e => e.stopPropagation()}
                    >
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleToggleActive(product)}
                          disabled={togglingId === product.id}
                          className={cn(
                            'text-xs font-medium px-2.5 py-1 rounded border transition-colors',
                            product.isActive
                              ? 'border-boutiq-gray15 text-boutiq-gray60 hover:border-boutiq-gray30 hover:text-boutiq-black'
                              : 'border-green-200 text-green-700 hover:bg-green-50'
                          )}
                          aria-label={product.isActive ? 'Deactivate product' : 'Activate product'}
                        >
                          {togglingId === product.id ? '…' : product.isActive ? 'Disable' : 'Enable'}
                        </button>
                        <Link
                          href={`/admin/products/${product.id}`}
                          className="text-xs font-medium px-2.5 py-1 rounded border border-boutiq-gray15 text-boutiq-black hover:bg-boutiq-gray5 transition-colors"
                        >
                          Edit
                        </Link>
                        <button
                          onClick={() => handleDelete(product)}
                          disabled={deletingId === product.id}
                          className="text-xs font-medium px-2.5 py-1 rounded border border-red-200 text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50"
                          aria-label={`Delete ${product.name}`}
                        >
                          {deletingId === product.id ? '…' : 'Delete'}
                        </button>
                      </div>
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
            <p className="text-xs text-boutiq-gray60">
              Page {meta.page} of {meta.totalPages} &middot; {meta.total} results
            </p>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className="px-3 py-1.5 text-xs font-medium rounded border border-boutiq-gray15 text-boutiq-black disabled:opacity-40 hover:bg-white transition-colors"
              >
                Previous
              </button>
              {Array.from({ length: Math.min(meta.totalPages, 7) }, (_, i) => {
                const pageNum = i + 1
                return (
                  <button
                    key={pageNum}
                    onClick={() => setPage(pageNum)}
                    className={cn(
                      'w-8 h-7 text-xs font-medium rounded border transition-colors',
                      page === pageNum
                        ? 'bg-boutiq-black text-white border-boutiq-black'
                        : 'border-boutiq-gray15 text-boutiq-black hover:bg-white'
                    )}
                  >
                    {pageNum}
                  </button>
                )
              })}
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
