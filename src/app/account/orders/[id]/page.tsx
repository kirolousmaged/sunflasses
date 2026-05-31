'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'

interface ShippingAddress {
  fullName: string
  phone: string
  email?: string
  street: string
  city: string
  state?: string
  country: string
}

interface OrderItem {
  id: string
  name: string
  price: number
  quantity: number
  image?: string
}

interface Order {
  id: string
  orderNumber: string
  status: string
  paymentMethod: string
  paymentStatus: string
  subtotal: number
  shippingCost: number
  total: number
  notes?: string
  instapayRef?: string
  trackingNumber?: string
  shippingAddress: ShippingAddress
  items: OrderItem[]
  createdAt: string
  updatedAt: string
}

const ORDER_STEPS = [
  { key: 'PENDING', label: 'Pending' },
  { key: 'CONFIRMED', label: 'Confirmed' },
  { key: 'PROCESSING', label: 'Processing' },
  { key: 'SHIPPED', label: 'Shipped' },
  { key: 'DELIVERED', label: 'Delivered' },
]

const CANCELLED_STEPS = ['CANCELLED', 'RETURNED']

function getStepIndex(status: string): number {
  return ORDER_STEPS.findIndex((s) => s.key === status)
}

export default function OrderDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [order, setOrder] = useState<Order | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`/api/orders/${params.id}`)
        if (res.status === 404) { router.push('/account/orders'); return }
        if (!res.ok) { setError('Failed to load order.'); return }
        const data = await res.json()
        setOrder(data.order)
      } catch {
        setError('Something went wrong.')
      } finally {
        setLoading(false)
      }
    }
    if (params.id) load()
  }, [params.id, router])

  function formatDate(iso: string) {
    return new Date(iso).toLocaleDateString('en-EG', {
      year: 'numeric', month: 'long', day: 'numeric',
      hour: '2-digit', minute: '2-digit',
    })
  }

  function handlePrint() {
    window.print()
  }

  if (loading) {
    return (
      <div className="space-y-4">
        {[0,1,2,3].map((i) => (
          <div key={i} className="h-20 bg-boutiq-gray8 animate-pulse rounded-sm"/>
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <div className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 rounded-sm">
        {error}
      </div>
    )
  }

  if (!order) return null

  const currentStep = getStepIndex(order.status)
  const isCancelled = CANCELLED_STEPS.includes(order.status)

  const STATUS_BADGE: Record<string, string> = {
    PENDING: 'bg-amber-50 text-amber-700 border-amber-200',
    CONFIRMED: 'bg-blue-50 text-blue-700 border-blue-200',
    PROCESSING: 'bg-purple-50 text-purple-700 border-purple-200',
    SHIPPED: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    DELIVERED: 'bg-green-50 text-green-700 border-green-200',
    CANCELLED: 'bg-red-50 text-red-700 border-red-200',
    RETURNED: 'bg-boutiq-gray5 text-boutiq-gray60 border-boutiq-gray15',
  }

  return (
    <div className="space-y-6 print:space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Link
              href="/account/orders"
              className="text-xs text-boutiq-gray60 hover:text-boutiq-black transition-colors print:hidden"
            >
              ← Orders
            </Link>
          </div>
          <h1 className="text-2xl font-semibold text-boutiq-black tracking-tight">
            {order.orderNumber}
          </h1>
          <p className="text-sm text-boutiq-gray60 mt-1">{formatDate(order.createdAt)}</p>
        </div>
        <div className="flex items-center gap-3 print:hidden">
          <span
            className={`text-xs font-medium px-2.5 py-1 border rounded-sm ${STATUS_BADGE[order.status] ?? 'bg-boutiq-gray5 text-boutiq-gray60 border-boutiq-gray15'}`}
          >
            {order.status.charAt(0) + order.status.slice(1).toLowerCase()}
          </span>
          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 text-xs font-medium text-boutiq-gray60 hover:text-boutiq-black transition-colors border border-boutiq-gray15 px-3 h-8 hover:border-boutiq-gray30"
            aria-label="Print order"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <polyline points="6 9 6 2 18 2 18 9"/>
              <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/>
              <rect x="6" y="14" width="12" height="8"/>
            </svg>
            Print
          </button>
        </div>
      </div>

      {/* Status timeline */}
      {!isCancelled && (
        <div className="border border-boutiq-gray8 p-5 print:border-0 print:px-0">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-boutiq-black mb-5">
            Order Progress
          </h2>
          <div className="relative">
            {/* Track line */}
            <div className="absolute top-3.5 left-0 right-0 h-px bg-boutiq-gray15 mx-[calc(100%/10)]" aria-hidden="true"/>
            <div
              className="absolute top-3.5 left-0 h-px bg-boutiq-black mx-[calc(100%/10)] transition-all duration-500"
              style={{
                right: currentStep < 0
                  ? '100%'
                  : `${((ORDER_STEPS.length - 1 - currentStep) / (ORDER_STEPS.length - 1)) * 80}%`,
              }}
              aria-hidden="true"
            />
            <ol className="relative flex justify-between">
              {ORDER_STEPS.map((step, i) => {
                const done = currentStep >= i
                const active = currentStep === i
                return (
                  <li key={step.key} className="flex flex-col items-center gap-2 flex-1">
                    <div
                      className={`w-7 h-7 rounded-full border-2 flex items-center justify-center z-10 transition-colors ${
                        done
                          ? 'bg-boutiq-black border-boutiq-black'
                          : 'bg-white border-boutiq-gray15'
                      }`}
                      aria-label={step.label + (active ? ' (current)' : done ? ' (completed)' : '')}
                    >
                      {done && (
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                          <polyline points="20 6 9 17 4 12"/>
                        </svg>
                      )}
                    </div>
                    <span
                      className={`text-xs text-center leading-tight ${
                        active ? 'font-semibold text-boutiq-black' : done ? 'text-boutiq-gray60' : 'text-boutiq-gray30'
                      }`}
                    >
                      {step.label}
                    </span>
                  </li>
                )
              })}
            </ol>
          </div>
          {order.trackingNumber && (
            <p className="mt-4 text-xs text-boutiq-gray60">
              Tracking number:{' '}
              <span className="font-semibold text-boutiq-black tabular-nums">{order.trackingNumber}</span>
            </p>
          )}
        </div>
      )}

      {isCancelled && (
        <div className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          This order has been{' '}
          <strong>{order.status.toLowerCase()}</strong>.
        </div>
      )}

      {/* 2-col grid: items + sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Items */}
        <div className="lg:col-span-2 border border-boutiq-gray8">
          <div className="px-4 py-3 border-b border-boutiq-gray8 bg-boutiq-gray5">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-boutiq-black">
              Order Items
            </h2>
          </div>
          <div className="divide-y divide-boutiq-gray8">
            {order.items.map((item) => (
              <div key={item.id} className="flex items-center gap-4 px-4 py-4">
                <div className="w-14 h-14 bg-boutiq-gray5 shrink-0 overflow-hidden">
                  {item.image ? (
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={56}
                      height={56}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-boutiq-gray30">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/>
                        <polyline points="21 15 16 10 5 21"/>
                      </svg>
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-boutiq-black truncate">{item.name}</p>
                  <p className="text-xs text-boutiq-gray60 mt-0.5">
                    {item.price.toLocaleString('en-EG')} EGP × {item.quantity}
                  </p>
                </div>
                <p className="text-sm font-semibold text-boutiq-black tabular-nums shrink-0">
                  {(item.price * item.quantity).toLocaleString('en-EG')} EGP
                </p>
              </div>
            ))}
          </div>
          {/* Totals */}
          <div className="px-4 py-4 border-t border-boutiq-gray8 space-y-2">
            <div className="flex justify-between text-sm text-boutiq-gray60">
              <span>Subtotal</span>
              <span className="tabular-nums">{order.subtotal.toLocaleString('en-EG')} EGP</span>
            </div>
            <div className="flex justify-between text-sm text-boutiq-gray60">
              <span>Shipping</span>
              <span className="tabular-nums">
                {order.shippingCost === 0 ? (
                  <span className="text-green-600 font-medium">FREE</span>
                ) : (
                  `${order.shippingCost.toLocaleString('en-EG')} EGP`
                )}
              </span>
            </div>
            <div className="flex justify-between text-sm font-semibold text-boutiq-black pt-2 border-t border-boutiq-gray8">
              <span>Total</span>
              <span className="tabular-nums">{order.total.toLocaleString('en-EG')} EGP</span>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Shipping */}
          <div className="border border-boutiq-gray8 p-4">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-boutiq-black mb-3">
              Shipping Address
            </h2>
            <div className="text-sm text-boutiq-gray60 space-y-0.5">
              <p className="font-medium text-boutiq-black">{order.shippingAddress.fullName}</p>
              <p>{order.shippingAddress.street}</p>
              <p>
                {order.shippingAddress.city}
                {order.shippingAddress.state ? `, ${order.shippingAddress.state}` : ''}
              </p>
              <p>{order.shippingAddress.country}</p>
              <p className="pt-1">{order.shippingAddress.phone}</p>
              {order.shippingAddress.email && <p>{order.shippingAddress.email}</p>}
            </div>
          </div>

          {/* Payment */}
          <div className="border border-boutiq-gray8 p-4">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-boutiq-black mb-3">
              Payment
            </h2>
            <div className="text-sm text-boutiq-gray60 space-y-1">
              <p>
                Method:{' '}
                <span className="font-medium text-boutiq-black">
                  {order.paymentMethod === 'COD' ? 'Cash on Delivery' : 'Instapay'}
                </span>
              </p>
              <p>
                Status:{' '}
                <span
                  className={`font-medium ${
                    order.paymentStatus === 'PAID'
                      ? 'text-green-600'
                      : order.paymentStatus === 'FAILED'
                      ? 'text-red-600'
                      : 'text-amber-600'
                  }`}
                >
                  {order.paymentStatus.charAt(0) + order.paymentStatus.slice(1).toLowerCase()}
                </span>
              </p>
              {order.instapayRef && (
                <p>
                  Ref:{' '}
                  <span className="font-medium text-boutiq-black tabular-nums">{order.instapayRef}</span>
                </p>
              )}
            </div>
          </div>

          {/* Notes */}
          {order.notes && (
            <div className="border border-boutiq-gray8 p-4">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-boutiq-black mb-2">
                Notes
              </h2>
              <p className="text-sm text-boutiq-gray60">{order.notes}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
