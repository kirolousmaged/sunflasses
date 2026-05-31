'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

type TabId = 'store' | 'shipping' | 'payments'

interface StoreSettings {
  name: string
  email: string
  phone: string
  address: string
  currency: string
}

interface ShippingSettings {
  freeShippingThreshold: string
  standardRate: string
  expressRate: string
  internationalRate: string
}

interface InstapaySettings {
  enabled: boolean
  phoneNumber: string
  accountName: string
  instructions: string
}

interface PaymentSettings {
  codEnabled: boolean
  instapay: InstapaySettings
}

interface ToastMessage {
  id: number
  message: string
  type: 'success' | 'error'
}

const CURRENCIES = ['USD', 'EGP', 'EUR', 'GBP', 'AED', 'SAR']

const TABS: { id: TabId; label: string; icon: React.ReactNode }[] = [
  {
    id: 'store',
    label: 'Store Info',
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 .75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349M3.75 21V9.349m0 0a3.001 3.001 0 0 0 3.75-.615A2.993 2.993 0 0 0 9.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 0 0 2.25 1.016c.896 0 1.7-.393 2.25-1.015a3.001 3.001 0 0 0 3.75.614m-16.5 0a3.004 3.004 0 0 1-.621-4.72l1.189-1.19A1.5 1.5 0 0 1 5.378 3h13.243a1.5 1.5 0 0 1 1.06.44l1.19 1.189a3 3 0 0 1-.621 4.72M6.75 18h3.75a.75.75 0 0 0 .75-.75V13.5a.75.75 0 0 0-.75-.75H6.75a.75.75 0 0 0-.75.75v3.75c0 .414.336.75.75.75Z" />
      </svg>
    ),
  },
  {
    id: 'shipping',
    label: 'Shipping',
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 0 0-3.213-9.193 2.056 2.056 0 0 0-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 0 0-10.026 0 1.106 1.106 0 0 0-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
      </svg>
    ),
  },
  {
    id: 'payments',
    label: 'Payments',
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z" />
      </svg>
    ),
  },
]

function Toggle({ checked, onChange, label, description }: {
  checked: boolean; onChange: (v: boolean) => void; label: string; description?: string
}) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-boutiq-black">{label}</p>
        {description && <p className="text-xs text-boutiq-gray60 mt-0.5">{description}</p>}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          'relative inline-flex w-10 h-6 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-boutiq-black/20 flex-shrink-0 ml-4',
          checked ? 'bg-boutiq-black' : 'bg-boutiq-gray15'
        )}
      >
        <span className={cn('inline-block w-4 h-4 bg-white rounded-full shadow-sm transform transition-transform mt-1', checked ? 'translate-x-5' : 'translate-x-1')} />
      </button>
    </div>
  )
}

export default function AdminSettingsPage() {
  const [activeTab, setActiveTab] = useState<TabId>('store')
  const [loading, setLoading] = useState(true)
  const [toasts, setToasts] = useState<ToastMessage[]>([])

  const [store, setStore] = useState<StoreSettings>({ name: '', email: '', phone: '', address: '', currency: 'USD' })
  const [shipping, setShipping] = useState<ShippingSettings>({ freeShippingThreshold: '', standardRate: '', expressRate: '', internationalRate: '' })
  const [payments, setPayments] = useState<PaymentSettings>({ codEnabled: false, instapay: { enabled: false, phoneNumber: '', accountName: '', instructions: '' } })

  const [savingStore, setSavingStore] = useState(false)
  const [savingShipping, setSavingShipping] = useState(false)
  const [savingPayments, setSavingPayments] = useState(false)

  function addToast(message: string, type: 'success' | 'error') {
    const id = Date.now()
    setToasts(prev => [...prev, { id, message, type }])
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 4000)
  }

  useEffect(() => {
    async function fetchSettings() {
      setLoading(true)
      try {
        const res = await fetch('/api/settings')
        if (!res.ok) return
        const data = await res.json()
        const s = data.settings ?? data

        if (s.store) {
          setStore({
            name: s.store.name ?? '',
            email: s.store.email ?? '',
            phone: s.store.phone ?? '',
            address: s.store.address ?? '',
            currency: s.store.currency ?? 'USD',
          })
        }
        if (s.shipping) {
          setShipping({
            freeShippingThreshold: String(s.shipping.freeShippingThreshold ?? ''),
            standardRate: String(s.shipping.standardRate ?? ''),
            expressRate: String(s.shipping.expressRate ?? ''),
            internationalRate: String(s.shipping.internationalRate ?? ''),
          })
        }
        if (s.payments) {
          setPayments({
            codEnabled: s.payments.codEnabled ?? false,
            instapay: {
              enabled: s.payments.instapay?.enabled ?? false,
              phoneNumber: s.payments.instapay?.phoneNumber ?? '',
              accountName: s.payments.instapay?.accountName ?? '',
              instructions: s.payments.instapay?.instructions ?? '',
            },
          })
        }
      } finally {
        setLoading(false)
      }
    }
    fetchSettings()
  }, [])

  async function handleSaveStore(e: React.FormEvent) {
    e.preventDefault()
    setSavingStore(true)
    try {
      const res = await fetch('/api/settings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ store }),
      })
      addToast(res.ok ? 'Store info saved.' : 'Failed to save store info.', res.ok ? 'success' : 'error')
    } catch {
      addToast('Network error. Please try again.', 'error')
    } finally {
      setSavingStore(false)
    }
  }

  async function handleSaveShipping(e: React.FormEvent) {
    e.preventDefault()
    setSavingShipping(true)
    try {
      const res = await fetch('/api/settings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          shipping: {
            freeShippingThreshold: Number(shipping.freeShippingThreshold) || 0,
            standardRate: Number(shipping.standardRate) || 0,
            expressRate: Number(shipping.expressRate) || 0,
            internationalRate: Number(shipping.internationalRate) || 0,
          },
        }),
      })
      addToast(res.ok ? 'Shipping settings saved.' : 'Failed to save shipping settings.', res.ok ? 'success' : 'error')
    } catch {
      addToast('Network error. Please try again.', 'error')
    } finally {
      setSavingShipping(false)
    }
  }

  async function handleSavePayments(e: React.FormEvent) {
    e.preventDefault()
    setSavingPayments(true)
    try {
      const res = await fetch('/api/settings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ payments }),
      })
      addToast(res.ok ? 'Payment settings saved.' : 'Failed to save payment settings.', res.ok ? 'success' : 'error')
    } catch {
      addToast('Network error. Please try again.', 'error')
    } finally {
      setSavingPayments(false)
    }
  }

  const inputClass = 'w-full px-3 py-2.5 text-sm border border-boutiq-gray15 rounded-lg bg-white text-boutiq-black placeholder:text-boutiq-gray30 focus:outline-none focus:ring-2 focus:ring-boutiq-black/10 focus:border-boutiq-gray30 transition'
  const labelClass = 'block text-xs font-semibold text-boutiq-gray60 uppercase tracking-wider mb-1.5'

  if (loading) {
    return (
      <div className="p-6 lg:p-8 max-w-3xl font-urbanist">
        <div className="h-8 w-40 bg-boutiq-gray8 rounded animate-pulse mb-8" />
        <div className="flex gap-2 mb-6">
          {[80, 80, 100].map((w, i) => (
            <div key={i} className="h-9 bg-boutiq-gray8 rounded-lg animate-pulse" style={{ width: w }} />
          ))}
        </div>
        <div className="space-y-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-12 bg-boutiq-gray8 rounded-lg animate-pulse" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 lg:p-8 font-urbanist max-w-3xl">
      {/* Toast Notifications */}
      <div className="fixed top-4 right-4 z-50 space-y-2 pointer-events-none" aria-live="polite">
        {toasts.map(toast => (
          <div
            key={toast.id}
            className={cn(
              'px-4 py-3 rounded-lg shadow-lg text-sm font-medium pointer-events-auto transition-all',
              toast.type === 'success'
                ? 'bg-green-50 border border-green-200 text-green-700'
                : 'bg-red-50 border border-red-200 text-red-700'
            )}
          >
            {toast.message}
          </div>
        ))}
      </div>

      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-boutiq-black tracking-tight">Settings</h1>
        <p className="text-sm text-boutiq-gray60 mt-0.5">Manage your store configuration</p>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 mb-6 border-b border-boutiq-gray8">
        {TABS.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              'flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 transition-colors -mb-px',
              activeTab === tab.id
                ? 'border-boutiq-black text-boutiq-black'
                : 'border-transparent text-boutiq-gray60 hover:text-boutiq-black'
            )}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Store Info Tab */}
      {activeTab === 'store' && (
        <form onSubmit={handleSaveStore} noValidate>
          <div className="bg-white border border-boutiq-gray8 rounded-xl p-6">
            <h2 className="text-base font-semibold text-boutiq-black mb-5">Store Information</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className={labelClass} htmlFor="storeName">Store Name</label>
                <input
                  id="storeName"
                  type="text"
                  value={store.name}
                  onChange={e => setStore(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="BOUTIQ"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass} htmlFor="storeEmail">Email Address</label>
                <input
                  id="storeEmail"
                  type="email"
                  value={store.email}
                  onChange={e => setStore(prev => ({ ...prev, email: e.target.value }))}
                  placeholder="hello@boutiq.com"
                  className={inputClass}
                  autoComplete="email"
                />
              </div>
              <div>
                <label className={labelClass} htmlFor="storePhone">Phone Number</label>
                <input
                  id="storePhone"
                  type="tel"
                  value={store.phone}
                  onChange={e => setStore(prev => ({ ...prev, phone: e.target.value }))}
                  placeholder="+1 (555) 000-0000"
                  className={inputClass}
                  autoComplete="tel"
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass} htmlFor="storeAddress">Store Address</label>
                <textarea
                  id="storeAddress"
                  value={store.address}
                  onChange={e => setStore(prev => ({ ...prev, address: e.target.value }))}
                  rows={3}
                  placeholder="123 Main Street, City, Country"
                  className={cn(inputClass, 'resize-none')}
                />
              </div>
              <div>
                <label className={labelClass} htmlFor="storeCurrency">Currency</label>
                <select
                  id="storeCurrency"
                  value={store.currency}
                  onChange={e => setStore(prev => ({ ...prev, currency: e.target.value }))}
                  className={inputClass}
                >
                  {CURRENCIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>
          </div>
          <div className="flex justify-end mt-4">
            <button
              type="submit"
              disabled={savingStore}
              className="inline-flex items-center gap-2 bg-boutiq-black text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-boutiq-hover transition-colors disabled:opacity-60"
            >
              {savingStore && <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
              {savingStore ? 'Saving…' : 'Save Store Info'}
            </button>
          </div>
        </form>
      )}

      {/* Shipping Tab */}
      {activeTab === 'shipping' && (
        <form onSubmit={handleSaveShipping} noValidate>
          <div className="bg-white border border-boutiq-gray8 rounded-xl p-6">
            <h2 className="text-base font-semibold text-boutiq-black mb-5">Shipping Rates</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className={labelClass} htmlFor="freeShipping">Free Shipping Threshold</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-boutiq-gray60">$</span>
                  <input
                    id="freeShipping"
                    type="number"
                    min="0"
                    step="0.01"
                    value={shipping.freeShippingThreshold}
                    onChange={e => setShipping(prev => ({ ...prev, freeShippingThreshold: e.target.value }))}
                    placeholder="0.00"
                    className={cn(inputClass, 'pl-7')}
                  />
                </div>
                <p className="text-xs text-boutiq-gray60 mt-1">Orders above this amount qualify for free shipping. Set to 0 to disable.</p>
              </div>
              {([
                { id: 'standardRate', label: 'Standard Shipping Rate', key: 'standardRate' as const, help: 'Default shipping rate for standard delivery' },
                { id: 'expressRate', label: 'Express Shipping Rate', key: 'expressRate' as const, help: 'Rate for express/priority delivery' },
                { id: 'internationalRate', label: 'International Shipping Rate', key: 'internationalRate' as const, help: 'Rate for international orders' },
              ]).map(field => (
                <div key={field.id}>
                  <label className={labelClass} htmlFor={field.id}>{field.label}</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-boutiq-gray60">$</span>
                    <input
                      id={field.id}
                      type="number"
                      min="0"
                      step="0.01"
                      value={shipping[field.key]}
                      onChange={e => setShipping(prev => ({ ...prev, [field.key]: e.target.value }))}
                      placeholder="0.00"
                      className={cn(inputClass, 'pl-7')}
                    />
                  </div>
                  <p className="text-xs text-boutiq-gray60 mt-1">{field.help}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-end mt-4">
            <button
              type="submit"
              disabled={savingShipping}
              className="inline-flex items-center gap-2 bg-boutiq-black text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-boutiq-hover transition-colors disabled:opacity-60"
            >
              {savingShipping && <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
              {savingShipping ? 'Saving…' : 'Save Shipping Settings'}
            </button>
          </div>
        </form>
      )}

      {/* Payments Tab */}
      {activeTab === 'payments' && (
        <form onSubmit={handleSavePayments} noValidate>
          <div className="space-y-4">
            {/* COD */}
            <div className="bg-white border border-boutiq-gray8 rounded-xl p-6">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <h2 className="text-base font-semibold text-boutiq-black">Cash on Delivery</h2>
                  <p className="text-xs text-boutiq-gray60 mt-0.5">Allow customers to pay when their order is delivered</p>
                </div>
                <Toggle
                  checked={payments.codEnabled}
                  onChange={v => setPayments(prev => ({ ...prev, codEnabled: v }))}
                  label=""
                />
              </div>
              <div className={cn('rounded-lg px-4 py-3 text-sm', payments.codEnabled ? 'bg-green-50 border border-green-200 text-green-700' : 'bg-boutiq-gray5 border border-boutiq-gray8 text-boutiq-gray60')}>
                Cash on Delivery is currently {payments.codEnabled ? 'enabled' : 'disabled'}.
              </div>
            </div>

            {/* Instapay */}
            <div className="bg-white border border-boutiq-gray8 rounded-xl p-6">
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <h2 className="text-base font-semibold text-boutiq-black">Instapay</h2>
                  <p className="text-xs text-boutiq-gray60 mt-0.5">Accept payments via Instapay mobile transfer</p>
                </div>
                <Toggle
                  checked={payments.instapay.enabled}
                  onChange={v => setPayments(prev => ({ ...prev, instapay: { ...prev.instapay, enabled: v } }))}
                  label=""
                />
              </div>
              <div className={cn('space-y-4 transition-opacity', !payments.instapay.enabled && 'opacity-40 pointer-events-none')}>
                <div>
                  <label className={labelClass} htmlFor="instapayPhone">Instapay Phone Number</label>
                  <input
                    id="instapayPhone"
                    type="tel"
                    value={payments.instapay.phoneNumber}
                    onChange={e => setPayments(prev => ({ ...prev, instapay: { ...prev.instapay, phoneNumber: e.target.value } }))}
                    placeholder="+20 100 000 0000"
                    className={inputClass}
                    autoComplete="tel"
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="instapayName">Account Name</label>
                  <input
                    id="instapayName"
                    type="text"
                    value={payments.instapay.accountName}
                    onChange={e => setPayments(prev => ({ ...prev, instapay: { ...prev.instapay, accountName: e.target.value } }))}
                    placeholder="BOUTIQ Store"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="instapayInstructions">Payment Instructions</label>
                  <textarea
                    id="instapayInstructions"
                    value={payments.instapay.instructions}
                    onChange={e => setPayments(prev => ({ ...prev, instapay: { ...prev.instapay, instructions: e.target.value } }))}
                    rows={4}
                    placeholder="e.g. Transfer the total amount to the number above and include your order number in the payment note."
                    className={cn(inputClass, 'resize-none')}
                  />
                  <p className="text-xs text-boutiq-gray60 mt-1">This message will be shown to customers when they select Instapay at checkout.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end mt-4">
            <button
              type="submit"
              disabled={savingPayments}
              className="inline-flex items-center gap-2 bg-boutiq-black text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-boutiq-hover transition-colors disabled:opacity-60"
            >
              {savingPayments && <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
              {savingPayments ? 'Saving…' : 'Save Payment Settings'}
            </button>
          </div>
        </form>
      )}
    </div>
  )
}
