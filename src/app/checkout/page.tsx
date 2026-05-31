'use client'

import { useState, useEffect, FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { useCart } from '@/context/CartContext'

interface ContactForm {
  fullName: string
  email: string
  phone: string
}

interface ShippingForm {
  street: string
  city: string
  state: string
  country: string
}

type PaymentMethod = 'COD' | 'INSTAPAY'

const FREE_SHIPPING_THRESHOLD = 300
const SHIPPING_COST = 50

export default function CheckoutPage() {
  const router = useRouter()
  const { items, total: cartTotal, itemCount, removeItem } = useCart()

  function clearCart() {
    items.forEach((item) => removeItem(item.product.id))
  }

  const [contact, setContact] = useState<ContactForm>({ fullName: '', email: '', phone: '' })
  const [shipping, setShipping] = useState<ShippingForm>({ street: '', city: '', state: '', country: 'Egypt' })
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('COD')
  const [instapayRef, setInstapayRef] = useState('')
  const [notes, setNotes] = useState('')
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [successOrder, setSuccessOrder] = useState<{ id: string; orderNumber: string } | null>(null)

  // Pre-fill from /api/auth/me if logged in
  useEffect(() => {
    fetch('/api/auth/me')
      .then((r) => r.ok ? r.json() : null)
      .then((data) => {
        if (data?.user) {
          setContact((prev) => ({
            ...prev,
            fullName: data.user.name ?? '',
            email: data.user.email ?? '',
            phone: data.user.phone ?? '',
          }))
        }
      })
      .catch(() => {/* guest checkout ok */})
  }, [])

  const shippingCost = cartTotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST
  const orderTotal = cartTotal + shippingCost

  function setC(field: keyof ContactForm) {
    return (e: React.ChangeEvent<HTMLInputElement>) => {
      setContact((prev) => ({ ...prev, [field]: e.target.value }))
      if (fieldErrors[field]) setFieldErrors((p) => ({ ...p, [field]: '' }))
    }
  }
  function setS(field: keyof ShippingForm) {
    return (e: React.ChangeEvent<HTMLInputElement>) => {
      setShipping((prev) => ({ ...prev, [field]: e.target.value }))
      if (fieldErrors[field]) setFieldErrors((p) => ({ ...p, [field]: '' }))
    }
  }

  function validate(): boolean {
    const errors: Record<string, string> = {}
    if (!contact.fullName.trim()) errors.fullName = 'Full name is required.'
    if (!contact.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email)) errors.email = 'Valid email required.'
    if (!contact.phone.trim()) errors.phone = 'Phone number is required.'
    if (!shipping.street.trim()) errors.street = 'Street address is required.'
    if (!shipping.city.trim()) errors.city = 'City is required.'
    if (!shipping.country.trim()) errors.country = 'Country is required.'
    if (paymentMethod === 'INSTAPAY' && !instapayRef.trim()) {
      errors.instapayRef = 'Please enter the transaction reference.'
    }
    setFieldErrors(errors)
    return Object.keys(errors).length === 0
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')
    if (items.length === 0) { setError('Your cart is empty.'); return }
    if (!validate()) return
    setSubmitting(true)

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: items.map((i) => ({ productId: i.product.id, quantity: i.quantity })),
          paymentMethod,
          shippingAddress: {
            fullName: contact.fullName.trim(),
            phone: contact.phone.trim(),
            email: contact.email.trim(),
            street: shipping.street.trim(),
            city: shipping.city.trim(),
            state: shipping.state.trim() || undefined,
            country: shipping.country.trim(),
          },
          notes: notes.trim() || undefined,
          instapayRef: paymentMethod === 'INSTAPAY' ? instapayRef.trim() : undefined,
          guestEmail: contact.email.trim(),
          guestName: contact.fullName.trim(),
        }),
      })

      const data = await res.json()
      if (!res.ok) {
        setError(data.error ?? 'Failed to place order.')
        return
      }

      // Clear cart
      clearCart()
      setSuccessOrder({ id: data.order.id, orderNumber: data.order.orderNumber })
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const inputClass = (field: string) =>
    `w-full h-11 rounded-none border bg-white px-3.5 text-sm text-boutiq-black placeholder:text-boutiq-gray30 focus:outline-none transition-colors ${
      fieldErrors[field]
        ? 'border-red-400 focus:border-red-500'
        : 'border-boutiq-gray15 focus:border-boutiq-black'
    }`

  // ── Success screen ──────────────────────────────────────────────
  if (successOrder) {
    return (
      <div className="min-h-[calc(100dvh-140px)] flex items-center justify-center px-4 py-16">
        <div className="max-w-sm w-full text-center">
          <div className="w-14 h-14 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-5">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
          </div>
          <h1 className="text-2xl font-semibold text-boutiq-black mb-2">Order Placed!</h1>
          <p className="text-sm text-boutiq-gray60 mb-1">
            Thank you for your order.
          </p>
          <p className="text-sm font-semibold text-boutiq-black mb-6 tabular-nums">
            Order #{successOrder.orderNumber}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href={`/account/orders/${successOrder.id}`}
              className="h-11 bg-boutiq-black text-white text-xs font-semibold uppercase tracking-widest px-6 hover:bg-boutiq-hover transition-colors flex items-center justify-center"
            >
              View Order
            </Link>
            <Link
              href="/shop"
              className="h-11 border border-boutiq-gray15 text-xs font-medium text-boutiq-gray60 px-6 hover:border-boutiq-gray30 hover:text-boutiq-black transition-colors flex items-center justify-center"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    )
  }

  // ── Empty cart ──────────────────────────────────────────────────
  if (itemCount === 0) {
    return (
      <div className="min-h-[calc(100dvh-140px)] flex items-center justify-center px-4 py-16">
        <div className="max-w-sm w-full text-center">
          <p className="text-base font-semibold text-boutiq-black mb-2">Your cart is empty</p>
          <p className="text-sm text-boutiq-gray60 mb-6">Add items to your cart before checking out.</p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 bg-boutiq-black text-white text-xs font-semibold uppercase tracking-widest px-6 h-10 hover:bg-boutiq-hover transition-colors"
          >
            Shop Now
          </Link>
        </div>
      </div>
    )
  }

  // ── Checkout form ──────────────────────────────────────────────
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        {/* Page title */}
        <h1 className="text-2xl font-semibold text-boutiq-black tracking-tight mb-8">Checkout</h1>

        <form onSubmit={handleSubmit} noValidate>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-10 lg:gap-12">

            {/* ── Left: form ──────────────────────────────── */}
            <div className="space-y-8">

              {/* Global error */}
              {error && (
                <div role="alert" aria-live="polite" className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 rounded-sm">
                  {error}
                </div>
              )}

              {/* 1. Contact info */}
              <section>
                <h2 className="text-xs font-semibold uppercase tracking-widest text-boutiq-black mb-4 pb-3 border-b border-boutiq-gray8">
                  Contact Information
                </h2>
                <div className="space-y-4">
                  <div>
                    <label htmlFor="fullName" className="block text-xs font-medium uppercase tracking-widest text-boutiq-gray60 mb-1.5">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input id="fullName" type="text" autoComplete="name"
                      value={contact.fullName} onChange={setC('fullName')}
                      placeholder="Jane Doe" className={inputClass('fullName')}/>
                    {fieldErrors.fullName && <p className="mt-1 text-xs text-red-600">{fieldErrors.fullName}</p>}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="email" className="block text-xs font-medium uppercase tracking-widest text-boutiq-gray60 mb-1.5">
                        Email <span className="text-red-500">*</span>
                      </label>
                      <input id="email" type="email" autoComplete="email"
                        value={contact.email} onChange={setC('email')}
                        placeholder="you@example.com" className={inputClass('email')}/>
                      {fieldErrors.email && <p className="mt-1 text-xs text-red-600">{fieldErrors.email}</p>}
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-xs font-medium uppercase tracking-widest text-boutiq-gray60 mb-1.5">
                        Phone <span className="text-red-500">*</span>
                      </label>
                      <input id="phone" type="tel" autoComplete="tel"
                        value={contact.phone} onChange={setC('phone')}
                        placeholder="+20 100 000 0000" className={inputClass('phone')}/>
                      {fieldErrors.phone && <p className="mt-1 text-xs text-red-600">{fieldErrors.phone}</p>}
                    </div>
                  </div>
                </div>
              </section>

              {/* 2. Shipping address */}
              <section>
                <h2 className="text-xs font-semibold uppercase tracking-widest text-boutiq-black mb-4 pb-3 border-b border-boutiq-gray8">
                  Shipping Address
                </h2>
                <div className="space-y-4">
                  <div>
                    <label htmlFor="street" className="block text-xs font-medium uppercase tracking-widest text-boutiq-gray60 mb-1.5">
                      Street Address <span className="text-red-500">*</span>
                    </label>
                    <input id="street" type="text" autoComplete="street-address"
                      value={shipping.street} onChange={setS('street')}
                      placeholder="123 El Nile St, Apt 4" className={inputClass('street')}/>
                    {fieldErrors.street && <p className="mt-1 text-xs text-red-600">{fieldErrors.street}</p>}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="city" className="block text-xs font-medium uppercase tracking-widest text-boutiq-gray60 mb-1.5">
                        City <span className="text-red-500">*</span>
                      </label>
                      <input id="city" type="text" autoComplete="address-level2"
                        value={shipping.city} onChange={setS('city')}
                        placeholder="Cairo" className={inputClass('city')}/>
                      {fieldErrors.city && <p className="mt-1 text-xs text-red-600">{fieldErrors.city}</p>}
                    </div>
                    <div>
                      <label htmlFor="state" className="block text-xs font-medium uppercase tracking-widest text-boutiq-gray60 mb-1.5">
                        State / Governorate
                      </label>
                      <input id="state" type="text" autoComplete="address-level1"
                        value={shipping.state} onChange={setS('state')}
                        placeholder="Cairo Governorate" className={inputClass('state')}/>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="country" className="block text-xs font-medium uppercase tracking-widest text-boutiq-gray60 mb-1.5">
                      Country <span className="text-red-500">*</span>
                    </label>
                    <input id="country" type="text" autoComplete="country-name"
                      value={shipping.country} onChange={setS('country')}
                      className={inputClass('country')}/>
                    {fieldErrors.country && <p className="mt-1 text-xs text-red-600">{fieldErrors.country}</p>}
                  </div>
                </div>
              </section>

              {/* 3. Payment method */}
              <section>
                <h2 className="text-xs font-semibold uppercase tracking-widest text-boutiq-black mb-4 pb-3 border-b border-boutiq-gray8">
                  Payment Method
                </h2>
                <div className="space-y-3">
                  {/* COD */}
                  <label className={`flex items-start gap-3 p-4 border cursor-pointer transition-colors ${
                    paymentMethod === 'COD' ? 'border-boutiq-black bg-boutiq-gray5' : 'border-boutiq-gray15 hover:border-boutiq-gray30'
                  }`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="COD"
                      checked={paymentMethod === 'COD'}
                      onChange={() => setPaymentMethod('COD')}
                      className="mt-0.5 h-4 w-4 accent-boutiq-black"
                    />
                    <div>
                      <p className="text-sm font-semibold text-boutiq-black">Cash on Delivery</p>
                      <p className="text-xs text-boutiq-gray60 mt-0.5">
                        Pay in cash when your order arrives at your door.
                      </p>
                    </div>
                  </label>

                  {/* Instapay */}
                  <label className={`flex items-start gap-3 p-4 border cursor-pointer transition-colors ${
                    paymentMethod === 'INSTAPAY' ? 'border-boutiq-black bg-boutiq-gray5' : 'border-boutiq-gray15 hover:border-boutiq-gray30'
                  }`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="INSTAPAY"
                      checked={paymentMethod === 'INSTAPAY'}
                      onChange={() => setPaymentMethod('INSTAPAY')}
                      className="mt-0.5 h-4 w-4 accent-boutiq-black"
                    />
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-boutiq-black">Instapay</p>
                      <p className="text-xs text-boutiq-gray60 mt-0.5">
                        Transfer the exact amount to our Instapay number:
                      </p>
                      <p className="text-sm font-semibold text-boutiq-black mt-1 tabular-nums">
                        01000000000
                      </p>
                      <p className="text-xs text-boutiq-gray60 mt-1">
                        After transferring, enter the transaction reference number below.
                      </p>
                      {paymentMethod === 'INSTAPAY' && (
                        <div className="mt-3">
                          <label htmlFor="instapayRef" className="block text-xs font-medium uppercase tracking-widest text-boutiq-gray60 mb-1.5">
                            Transaction Reference <span className="text-red-500">*</span>
                          </label>
                          <input
                            id="instapayRef"
                            type="text"
                            value={instapayRef}
                            onChange={(e) => { setInstapayRef(e.target.value); if (fieldErrors.instapayRef) setFieldErrors((p) => ({...p, instapayRef: ''})) }}
                            placeholder="e.g. 1234567890"
                            className={inputClass('instapayRef')}
                          />
                          {fieldErrors.instapayRef && (
                            <p className="mt-1 text-xs text-red-600">{fieldErrors.instapayRef}</p>
                          )}
                        </div>
                      )}
                    </div>
                  </label>
                </div>
              </section>

              {/* 4. Notes */}
              <section>
                <h2 className="text-xs font-semibold uppercase tracking-widest text-boutiq-black mb-4 pb-3 border-b border-boutiq-gray8">
                  Order Notes{' '}
                  <span className="text-boutiq-gray30 font-normal normal-case tracking-normal">(optional)</span>
                </h2>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                  placeholder="Any special instructions for your order?"
                  className="w-full rounded-none border border-boutiq-gray15 bg-white px-3.5 py-3 text-sm text-boutiq-black placeholder:text-boutiq-gray30 focus:border-boutiq-black focus:outline-none transition-colors resize-none"
                />
              </section>

              {/* Submit (mobile: shown here; desktop: in sidebar) */}
              <div className="lg:hidden">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full h-12 bg-boutiq-black text-white text-sm font-semibold uppercase tracking-widest hover:bg-boutiq-hover transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {submitting && (
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                    </svg>
                  )}
                  {submitting ? 'Placing Order…' : `Place Order — ${orderTotal.toLocaleString('en-EG')} EGP`}
                </button>
              </div>
            </div>

            {/* ── Right: order summary ─────────────────────── */}
            <aside className="lg:sticky lg:top-6 h-fit">
              <div className="border border-boutiq-gray8">
                <div className="px-4 py-4 border-b border-boutiq-gray8 bg-boutiq-gray5">
                  <h2 className="text-xs font-semibold uppercase tracking-widest text-boutiq-black">
                    Order Summary
                  </h2>
                </div>

                {/* Items */}
                <div className="divide-y divide-boutiq-gray8 max-h-72 overflow-y-auto">
                  {items.map((item) => {
                    const price = item.product.isSale && item.product.salePrice
                      ? item.product.salePrice
                      : item.product.price
                    return (
                      <div key={item.product.id} className="flex items-center gap-3 px-4 py-3">
                        <div className="w-12 h-12 bg-boutiq-gray5 shrink-0 relative overflow-hidden">
                          {item.product.images?.[0] ? (
                            <Image
                              src={item.product.images[0]}
                              alt={item.product.name}
                              width={48}
                              height={48}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-boutiq-gray30">
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <rect x="3" y="3" width="18" height="18" rx="2"/>
                              </svg>
                            </div>
                          )}
                          <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-boutiq-black text-white text-[9px] flex items-center justify-center tabular-nums">
                            {item.quantity}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-medium text-boutiq-black truncate">{item.product.name}</p>
                        </div>
                        <p className="text-xs font-semibold text-boutiq-black tabular-nums shrink-0">
                          {(price * item.quantity).toLocaleString('en-EG')} EGP
                        </p>
                      </div>
                    )
                  })}
                </div>

                {/* Totals */}
                <div className="px-4 py-4 border-t border-boutiq-gray8 space-y-2">
                  <div className="flex justify-between text-sm text-boutiq-gray60">
                    <span>Subtotal</span>
                    <span className="tabular-nums">{cartTotal.toLocaleString('en-EG')} EGP</span>
                  </div>
                  <div className="flex justify-between text-sm text-boutiq-gray60">
                    <span>Shipping</span>
                    {shippingCost === 0 ? (
                      <span className="text-green-600 font-medium text-sm">FREE</span>
                    ) : (
                      <span className="tabular-nums">{shippingCost} EGP</span>
                    )}
                  </div>
                  {shippingCost > 0 && (
                    <p className="text-xs text-boutiq-gray30">
                      Free shipping on orders over {FREE_SHIPPING_THRESHOLD} EGP
                    </p>
                  )}
                  <div className="flex justify-between text-sm font-semibold text-boutiq-black pt-2 border-t border-boutiq-gray8">
                    <span>Total</span>
                    <span className="tabular-nums">{orderTotal.toLocaleString('en-EG')} EGP</span>
                  </div>
                </div>

                {/* Submit (desktop) */}
                <div className="px-4 pb-4">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="hidden lg:flex w-full h-12 bg-boutiq-black text-white text-sm font-semibold uppercase tracking-widest hover:bg-boutiq-hover transition-colors disabled:opacity-50 items-center justify-center gap-2"
                  >
                    {submitting && (
                      <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                      </svg>
                    )}
                    {submitting ? 'Placing Order…' : 'Place Order'}
                  </button>
                </div>
              </div>
            </aside>
          </div>
        </form>
      </div>
    </div>
  )
}
