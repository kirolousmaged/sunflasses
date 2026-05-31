'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/lib/utils'

type OrderStatus = 'PENDING' | 'CONFIRMED' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED' | 'RETURNED'
type PaymentStatus = 'UNPAID' | 'PAID' | 'REFUNDED' | 'FAILED'

interface OrderItem {
  id: string
  productId: string
  name: string
  image?: string
  price: number
  quantity: number
  size?: string
}

interface ShippingAddress {
  fullName: string
  phone: string
  addressLine1: string
  addressLine2?: string
  city: string
  state?: string
  postalCode?: string
  country: string
}

interface OrderDetail {
  id: string
  orderNumber: string
  createdAt: string
  status: OrderStatus
  customer: {
    name: string
    email: string
    phone?: string
  }
  shippingAddress: ShippingAddress
  items: OrderItem[]
  subtotal: number
  shippingCost: number
  total: number
  paymentMethod: string
  paymentStatus: PaymentStatus
  instapayRef?: string
  trackingNumber?: string
  notes?: string
}

const ORDER_STATUSES: OrderStatus[] = ['PENDING', 'CONFIRMED', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED', 'RETURNED']

const STATUS_STYLES: Record<OrderStatus, string> = {
  PENDING:    'bg-amber-50 text-amber-700 border-amber-200',
  CONFIRMED:  'bg-blue-50 text-blue-700 border-blue-200',
  PROCESSING: 'bg-purple-50 text-purple-700 border-purple-200',
  SHIPPED:    'bg-indigo-50 text-indigo-700 border-indigo-200',
  DELIVERED:  'bg-green-50 text-green-700 border-green-200',
  CANCELLED:  'bg-red-50 text-red-700 border-red-200',
  RETURNED:   'bg-boutiq-gray5 text-boutiq-gray60 border-boutiq-gray15',
}

function SectionCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white border border-boutiq-gray8 rounded-xl p-5">
      <h3 className="text-xs font-semibold text-boutiq-gray60 uppercase tracking-widest mb-4">{title}</h3>
      {children}
    </div>
  )
}

export default function OrderDetailPage() {
  const params = useParams()
  const orderId = params.id as string

  const [order, setOrder] = useState<OrderDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [statusValue, setStatusValue] = useState<OrderStatus>('PENDING')
  const [trackingNumber, setTrackingNumber] = useState('')
  const [notes, setNotes] = useState('')
  const [saving, setSaving] = useState(false)
  const [saveSuccess, setSaveSuccess] = useState(false)

  useEffect(() => {
    async function fetchOrder() {
      setLoading(true)
      try {
        const res = await fetch(`/api/orders/${orderId}`)
        if (!res.ok) throw new Error('Order not found')
        const data = await res.json()
        const raw: any = data.order ?? data
        const shippingAddr = raw.shippingAddress ?? {}
        const o: OrderDetail = {
          ...raw,
          customer: {
            name: raw.user?.name ?? raw.guestName ?? 'Guest',
            email: raw.user?.email ?? raw.guestEmail ?? '—',
            phone: raw.user?.phone ?? shippingAddr.phone,
          },
          shippingAddress: {
            fullName: shippingAddr.fullName ?? raw.user?.name ?? raw.guestName ?? '',
            phone: shippingAddr.phone,
            addressLine1: shippingAddr.street ?? shippingAddr.addressLine1 ?? '',
            addressLine2: shippingAddr.addressLine2,
            city: shippingAddr.city ?? '',
            state: shippingAddr.state,
            postalCode: shippingAddr.postalCode,
            country: shippingAddr.country ?? '',
          },
        }
        setOrder(o)
        setStatusValue(o.status)
        setTrackingNumber(o.trackingNumber ?? '')
        setNotes(o.notes ?? '')
      } catch {
        setError('Failed to load order.')
      } finally {
        setLoading(false)
      }
    }
    fetchOrder()
  }, [orderId])

  async function handleSave() {
    setSaving(true)
    setSaveSuccess(false)
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: statusValue, trackingNumber, notes }),
      })
      if (res.ok) {
        const data = await res.json()
        const updated = data.order ?? data
        setOrder(prev => prev ? { ...prev, status: updated.status ?? statusValue, trackingNumber: updated.trackingNumber ?? trackingNumber, notes: updated.notes ?? notes } : prev)
        setSaveSuccess(true)
        setTimeout(() => setSaveSuccess(false), 3000)
      }
    } finally {
      setSaving(false)
    }
  }

  function handlePrintInvoice() {
    window.print()
  }

  const formatPrice = (price: number) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price)

  const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString('en-US', { weekday: 'short', month: 'long', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })

  if (loading) {
    return (
      <div className="p-6 lg:p-8 max-w-5xl mx-auto font-urbanist">
        <div className="h-5 w-48 bg-boutiq-gray8 rounded animate-pulse mb-6" />
        <div className="h-8 w-72 bg-boutiq-gray8 rounded animate-pulse mb-8" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-48 bg-boutiq-gray8 rounded-xl animate-pulse" />
          ))}
        </div>
      </div>
    )
  }

  if (error || !order) {
    return (
      <div className="p-6 lg:p-8 font-urbanist">
        <p className="text-sm text-red-600">{error || 'Order not found.'}</p>
        <Link href="/admin/orders" className="text-sm text-boutiq-black underline mt-2 inline-block">Back to Orders</Link>
      </div>
    )
  }

  return (
    <div className="p-6 lg:p-8 font-urbanist max-w-5xl mx-auto">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm mb-6" aria-label="Breadcrumb">
        <Link href="/admin" className="text-boutiq-gray60 hover:text-boutiq-black transition-colors">Admin</Link>
        <span className="text-boutiq-gray30">/</span>
        <Link href="/admin/orders" className="text-boutiq-gray60 hover:text-boutiq-black transition-colors">Orders</Link>
        <span className="text-boutiq-gray30">/</span>
        <span className="text-boutiq-black font-medium">{order.orderNumber}</span>
      </nav>

      {/* Header */}
      <div className="flex items-start justify-between mb-6 gap-4 flex-wrap">
        <div>
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-2xl font-semibold text-boutiq-black tracking-tight">{order.orderNumber}</h1>
            <span className={cn('inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold border', STATUS_STYLES[order.status])}>
              {order.status.charAt(0) + order.status.slice(1).toLowerCase()}
            </span>
          </div>
          <p className="text-sm text-boutiq-gray60 mt-1">{formatDate(order.createdAt)}</p>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            onClick={handlePrintInvoice}
            className="inline-flex items-center gap-2 border border-boutiq-gray15 text-boutiq-black text-sm font-medium px-4 py-2 rounded-lg hover:bg-boutiq-gray5 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0 1 10.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0 .229 2.523a1.125 1.125 0 0 1-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0 0 21 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 0 0-1.913-.247M6.34 18H5.25A2.25 2.25 0 0 1 3 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.056 48.056 0 0 1 1.913-.247m10.5 0a48.536 48.536 0 0 0-10.5 0m10.5 0V3.375c0-.621-.504-1.125-1.125-1.125h-8.25c-.621 0-1.125.504-1.125 1.125v3.659M18 10.5h.008v.008H18V10.5Zm-3 0h.008v.008H15V10.5Z" />
            </svg>
            Print Invoice
          </button>
          <button
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center gap-2 bg-boutiq-black text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-boutiq-hover transition-colors disabled:opacity-60"
          >
            {saving && <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
            {saving ? 'Saving…' : 'Save Changes'}
          </button>
        </div>
      </div>

      {saveSuccess && (
        <div className="mb-4 px-4 py-3 rounded-lg bg-green-50 border border-green-200 text-green-700 text-sm font-medium">
          Changes saved successfully.
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Order Items */}
          <SectionCard title="Order Items">
            <div className="space-y-3">
              {order.items.map(item => (
                <div key={item.id} className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-lg overflow-hidden bg-boutiq-gray5 flex-shrink-0 relative border border-boutiq-gray8">
                    {item.image ? (
                      <Image src={item.image} alt={item.name} fill className="object-cover" sizes="56px" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <svg className="w-5 h-5 text-boutiq-gray30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159" />
                        </svg>
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-boutiq-black truncate">{item.name}</p>
                    {item.size && (
                      <p className="text-xs text-boutiq-gray60">Size: {item.size}</p>
                    )}
                    <p className="text-xs text-boutiq-gray60">
                      {formatPrice(item.price)} × {item.quantity}
                    </p>
                  </div>
                  <p className="text-sm font-semibold text-boutiq-black tabular-nums flex-shrink-0">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-boutiq-gray8 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-boutiq-gray60">Subtotal</span>
                <span className="tabular-nums font-medium text-boutiq-black">{formatPrice(order.subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-boutiq-gray60">Shipping</span>
                <span className="tabular-nums font-medium text-boutiq-black">
                  {order.shippingCost === 0 ? 'Free' : formatPrice(order.shippingCost)}
                </span>
              </div>
              <div className="flex justify-between text-sm font-semibold pt-2 border-t border-boutiq-gray8">
                <span className="text-boutiq-black">Total</span>
                <span className="tabular-nums text-boutiq-black text-base">{formatPrice(order.total)}</span>
              </div>
            </div>
          </SectionCard>

          {/* Status Update */}
          <SectionCard title="Update Order">
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-boutiq-gray60 uppercase tracking-wider mb-1.5" htmlFor="status">
                  Order Status
                </label>
                <select
                  id="status"
                  value={statusValue}
                  onChange={e => setStatusValue(e.target.value as OrderStatus)}
                  className="w-full px-3 py-2.5 text-sm border border-boutiq-gray15 rounded-lg bg-white text-boutiq-black focus:outline-none focus:ring-2 focus:ring-boutiq-black/10 focus:border-boutiq-gray30 transition"
                >
                  {ORDER_STATUSES.map(s => (
                    <option key={s} value={s}>{s.charAt(0) + s.slice(1).toLowerCase()}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-boutiq-gray60 uppercase tracking-wider mb-1.5" htmlFor="tracking">
                  Tracking Number
                </label>
                <input
                  id="tracking"
                  type="text"
                  value={trackingNumber}
                  onChange={e => setTrackingNumber(e.target.value)}
                  placeholder="Enter tracking number…"
                  className="w-full px-3 py-2.5 text-sm border border-boutiq-gray15 rounded-lg bg-white text-boutiq-black placeholder:text-boutiq-gray30 focus:outline-none focus:ring-2 focus:ring-boutiq-black/10 focus:border-boutiq-gray30 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-boutiq-gray60 uppercase tracking-wider mb-1.5" htmlFor="notes">
                  Notes
                </label>
                <textarea
                  id="notes"
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                  rows={3}
                  placeholder="Add internal notes…"
                  className="w-full px-3 py-2.5 text-sm border border-boutiq-gray15 rounded-lg bg-white text-boutiq-black placeholder:text-boutiq-gray30 focus:outline-none focus:ring-2 focus:ring-boutiq-black/10 focus:border-boutiq-gray30 transition resize-none"
                />
              </div>
            </div>
          </SectionCard>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {/* Customer */}
          <SectionCard title="Customer">
            <div className="space-y-2 text-sm">
              <p className="font-semibold text-boutiq-black">{order.customer.name}</p>
              <a href={`mailto:${order.customer.email}`} className="text-boutiq-gray60 hover:text-boutiq-black transition-colors block">
                {order.customer.email}
              </a>
              {order.customer.phone && (
                <a href={`tel:${order.customer.phone}`} className="text-boutiq-gray60 hover:text-boutiq-black transition-colors block">
                  {order.customer.phone}
                </a>
              )}
            </div>
          </SectionCard>

          {/* Shipping Address */}
          <SectionCard title="Shipping Address">
            <address className="not-italic text-sm space-y-1 text-boutiq-gray60">
              <p className="font-medium text-boutiq-black">{order.shippingAddress.fullName}</p>
              {order.shippingAddress.phone && <p>{order.shippingAddress.phone}</p>}
              <p>{order.shippingAddress.addressLine1}</p>
              {order.shippingAddress.addressLine2 && <p>{order.shippingAddress.addressLine2}</p>}
              <p>{[order.shippingAddress.city, order.shippingAddress.state, order.shippingAddress.postalCode].filter(Boolean).join(', ')}</p>
              <p>{order.shippingAddress.country}</p>
            </address>
          </SectionCard>

          {/* Payment */}
          <SectionCard title="Payment">
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-boutiq-gray60">Method</span>
                <span className="font-medium text-boutiq-black">
                  {order.paymentMethod === 'COD' ? 'Cash on Delivery' : order.paymentMethod === 'INSTAPAY' ? 'Instapay' : order.paymentMethod}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-boutiq-gray60">Status</span>
                <span className={cn(
                  'inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold',
                  order.paymentStatus === 'PAID' ? 'bg-green-50 text-green-700' :
                  order.paymentStatus === 'UNPAID' ? 'bg-amber-50 text-amber-700' :
                  order.paymentStatus === 'REFUNDED' ? 'bg-blue-50 text-blue-700' :
                  'bg-red-50 text-red-700'
                )}>
                  {order.paymentStatus.charAt(0) + order.paymentStatus.slice(1).toLowerCase()}
                </span>
              </div>
              {order.instapayRef && (
                <div>
                  <span className="text-boutiq-gray60 text-xs uppercase tracking-wider font-semibold">Instapay Ref</span>
                  <p className="text-boutiq-black font-mono text-xs mt-1">{order.instapayRef}</p>
                </div>
              )}
              {order.trackingNumber && (
                <div>
                  <span className="text-boutiq-gray60 text-xs uppercase tracking-wider font-semibold">Tracking #</span>
                  <p className="text-boutiq-black font-mono text-xs mt-1">{order.trackingNumber}</p>
                </div>
              )}
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  )
}
