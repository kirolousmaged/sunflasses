'use client'

import { useState, useEffect, FormEvent } from 'react'

interface Address {
  id: string
  label: string
  fullName: string
  phone: string
  street: string
  city: string
  state: string
  country: string
  isDefault: boolean
}

const EMPTY_FORM = {
  label: 'Home',
  fullName: '',
  phone: '',
  street: '',
  city: '',
  state: '',
  country: 'Egypt',
  isDefault: false,
}

export default function AddressesPage() {
  const [addresses, setAddresses] = useState<Address[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  // Form state
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState({ ...EMPTY_FORM })
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const [saving, setSaving] = useState(false)
  const [deletingId, setDeletingId] = useState<string | null>(null)

  async function loadAddresses() {
    try {
      const res = await fetch('/api/account/addresses')
      if (res.ok) {
        const data = await res.json()
        setAddresses(data.addresses ?? [])
      }
    } catch {
      setError('Failed to load addresses.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadAddresses() }, [])

  function set(field: keyof typeof EMPTY_FORM) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const value = e.target.type === 'checkbox'
        ? (e.target as HTMLInputElement).checked
        : e.target.value
      setForm((prev) => ({ ...prev, [field]: value }))
      if (fieldErrors[field]) setFieldErrors((prev) => ({ ...prev, [field]: '' }))
    }
  }

  function validate(): boolean {
    const errors: Record<string, string> = {}
    if (!form.fullName.trim()) errors.fullName = 'Full name is required.'
    if (!form.phone.trim()) errors.phone = 'Phone number is required.'
    if (!form.street.trim()) errors.street = 'Street address is required.'
    if (!form.city.trim()) errors.city = 'City is required.'
    setFieldErrors(errors)
    return Object.keys(errors).length === 0
  }

  function openAdd() {
    setEditingId(null)
    setForm({ ...EMPTY_FORM })
    setFieldErrors({})
    setSuccess('')
    setError('')
    setShowForm(true)
  }

  function openEdit(addr: Address) {
    setEditingId(addr.id)
    setForm({
      label: addr.label,
      fullName: addr.fullName,
      phone: addr.phone,
      street: addr.street,
      city: addr.city,
      state: addr.state,
      country: addr.country,
      isDefault: addr.isDefault,
    })
    setFieldErrors({})
    setSuccess('')
    setError('')
    setShowForm(true)
  }

  function closeForm() {
    setShowForm(false)
    setEditingId(null)
    setForm({ ...EMPTY_FORM })
    setFieldErrors({})
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setSuccess('')
    setError('')
    if (!validate()) return
    setSaving(true)

    try {
      const url = editingId
        ? `/api/account/addresses/${editingId}`
        : '/api/account/addresses'
      const method = editingId ? 'PATCH' : 'POST'

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()

      if (!res.ok) {
        setError(data.error ?? 'Failed to save address.')
        return
      }

      setSuccess(editingId ? 'Address updated.' : 'Address added.')
      closeForm()
      await loadAddresses()
    } catch {
      setError('Something went wrong.')
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this address?')) return
    setDeletingId(id)
    try {
      const res = await fetch(`/api/account/addresses/${id}`, { method: 'DELETE' })
      if (res.ok) {
        setAddresses((prev) => prev.filter((a) => a.id !== id))
        setSuccess('Address deleted.')
      } else {
        setError('Failed to delete address.')
      }
    } catch {
      setError('Something went wrong.')
    } finally {
      setDeletingId(null)
    }
  }

  async function handleSetDefault(id: string) {
    try {
      const res = await fetch(`/api/account/addresses/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isDefault: true }),
      })
      if (res.ok) {
        await loadAddresses()
        setSuccess('Default address updated.')
      }
    } catch {
      setError('Failed to update default address.')
    }
  }

  const inputClass = (field: string) =>
    `w-full h-11 rounded-none border bg-white px-3.5 text-sm text-boutiq-black placeholder:text-boutiq-gray30 focus:outline-none transition-colors ${
      fieldErrors[field]
        ? 'border-red-400 focus:border-red-500'
        : 'border-boutiq-gray15 focus:border-boutiq-black'
    }`

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-boutiq-black tracking-tight">Addresses</h1>
          <p className="text-sm text-boutiq-gray60 mt-1">Manage your delivery addresses</p>
        </div>
        {!showForm && (
          <button
            onClick={openAdd}
            className="flex items-center gap-1.5 bg-boutiq-black text-white text-xs font-semibold uppercase tracking-widest px-4 h-9 hover:bg-boutiq-hover transition-colors"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            Add Address
          </button>
        )}
      </div>

      {success && (
        <div role="status" aria-live="polite" className="mb-4 border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700 rounded-sm">
          {success}
        </div>
      )}
      {error && (
        <div role="alert" aria-live="polite" className="mb-4 border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 rounded-sm">
          {error}
        </div>
      )}

      {/* Address form (inline) */}
      {showForm && (
        <div className="border border-boutiq-gray15 p-5 mb-6">
          <h2 className="text-sm font-semibold text-boutiq-black mb-4">
            {editingId ? 'Edit Address' : 'New Address'}
          </h2>
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {/* Label */}
              <div className="col-span-2 sm:col-span-1">
                <label htmlFor="addr-label" className="block text-xs font-medium uppercase tracking-widest text-boutiq-gray60 mb-1.5">Label</label>
                <select id="addr-label" value={form.label} onChange={set('label')}
                  className="w-full h-11 rounded-none border border-boutiq-gray15 bg-white px-3.5 text-sm text-boutiq-black focus:border-boutiq-black focus:outline-none transition-colors">
                  <option>Home</option>
                  <option>Work</option>
                  <option>Other</option>
                </select>
              </div>

              {/* Full name */}
              <div className="col-span-2 sm:col-span-1">
                <label htmlFor="addr-fullName" className="block text-xs font-medium uppercase tracking-widest text-boutiq-gray60 mb-1.5">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input id="addr-fullName" type="text" value={form.fullName}
                  onChange={set('fullName')} autoComplete="name"
                  className={inputClass('fullName')} placeholder="Jane Doe"/>
                {fieldErrors.fullName && <p className="mt-1 text-xs text-red-600">{fieldErrors.fullName}</p>}
              </div>

              {/* Phone */}
              <div className="col-span-2 sm:col-span-1">
                <label htmlFor="addr-phone" className="block text-xs font-medium uppercase tracking-widest text-boutiq-gray60 mb-1.5">
                  Phone <span className="text-red-500">*</span>
                </label>
                <input id="addr-phone" type="tel" value={form.phone}
                  onChange={set('phone')} autoComplete="tel"
                  className={inputClass('phone')} placeholder="+20 100 000 0000"/>
                {fieldErrors.phone && <p className="mt-1 text-xs text-red-600">{fieldErrors.phone}</p>}
              </div>

              {/* Street */}
              <div className="col-span-2">
                <label htmlFor="addr-street" className="block text-xs font-medium uppercase tracking-widest text-boutiq-gray60 mb-1.5">
                  Street Address <span className="text-red-500">*</span>
                </label>
                <input id="addr-street" type="text" value={form.street}
                  onChange={set('street')} autoComplete="street-address"
                  className={inputClass('street')} placeholder="123 El Nile Street, Apt 4"/>
                {fieldErrors.street && <p className="mt-1 text-xs text-red-600">{fieldErrors.street}</p>}
              </div>

              {/* City */}
              <div>
                <label htmlFor="addr-city" className="block text-xs font-medium uppercase tracking-widest text-boutiq-gray60 mb-1.5">
                  City <span className="text-red-500">*</span>
                </label>
                <input id="addr-city" type="text" value={form.city}
                  onChange={set('city')} autoComplete="address-level2"
                  className={inputClass('city')} placeholder="Cairo"/>
                {fieldErrors.city && <p className="mt-1 text-xs text-red-600">{fieldErrors.city}</p>}
              </div>

              {/* State */}
              <div>
                <label htmlFor="addr-state" className="block text-xs font-medium uppercase tracking-widest text-boutiq-gray60 mb-1.5">
                  State / Governorate
                </label>
                <input id="addr-state" type="text" value={form.state}
                  onChange={set('state')} autoComplete="address-level1"
                  className={inputClass('state')} placeholder="Cairo Governorate"/>
              </div>

              {/* Country */}
              <div>
                <label htmlFor="addr-country" className="block text-xs font-medium uppercase tracking-widest text-boutiq-gray60 mb-1.5">Country</label>
                <input id="addr-country" type="text" value={form.country}
                  onChange={set('country')} autoComplete="country-name"
                  className={inputClass('country')}/>
              </div>
            </div>

            {/* Default */}
            <label className="flex items-center gap-2.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={form.isDefault}
                onChange={set('isDefault')}
                className="w-4 h-4 rounded-none border-boutiq-gray15 text-boutiq-black focus:ring-0 focus:ring-offset-0"
              />
              <span className="text-sm text-boutiq-gray60">Set as default address</span>
            </label>

            <div className="flex items-center gap-3 pt-1">
              <button
                type="submit"
                disabled={saving}
                className="h-10 bg-boutiq-black text-white text-xs font-semibold uppercase tracking-widest px-5 hover:bg-boutiq-hover transition-colors disabled:opacity-50 flex items-center gap-2"
              >
                {saving && (
                  <svg className="animate-spin h-3.5 w-3.5" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                  </svg>
                )}
                {saving ? 'Saving…' : editingId ? 'Update' : 'Add Address'}
              </button>
              <button
                type="button"
                onClick={closeForm}
                className="h-10 border border-boutiq-gray15 text-xs font-medium text-boutiq-gray60 px-4 hover:border-boutiq-gray30 hover:text-boutiq-black transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Address list */}
      {loading ? (
        <div className="space-y-3">
          {[0,1].map((i) => (
            <div key={i} className="h-28 bg-boutiq-gray8 animate-pulse rounded-sm"/>
          ))}
        </div>
      ) : addresses.length === 0 && !showForm ? (
        <div className="border border-boutiq-gray8 py-12 px-4 text-center">
          <div className="w-12 h-12 rounded-full bg-boutiq-gray5 flex items-center justify-center mx-auto mb-4">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#AFB4B6" strokeWidth="1.5">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
            </svg>
          </div>
          <p className="text-sm font-semibold text-boutiq-black mb-1">No saved addresses</p>
          <p className="text-xs text-boutiq-gray60 mb-4">Add an address to speed up checkout.</p>
          <button
            onClick={openAdd}
            className="inline-flex items-center gap-1.5 bg-boutiq-black text-white text-xs font-semibold uppercase tracking-widest px-5 h-9 hover:bg-boutiq-hover transition-colors"
          >
            Add Address
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {addresses.map((addr) => (
            <div
              key={addr.id}
              className={`border p-4 relative ${addr.isDefault ? 'border-boutiq-black' : 'border-boutiq-gray8'}`}
            >
              {addr.isDefault && (
                <span className="absolute top-3 right-3 text-xs font-semibold bg-boutiq-black text-white px-2 py-0.5">
                  Default
                </span>
              )}
              <p className="text-xs font-semibold uppercase tracking-widest text-boutiq-gray60 mb-2">
                {addr.label}
              </p>
              <div className="text-sm text-boutiq-black space-y-0.5">
                <p className="font-medium">{addr.fullName}</p>
                <p className="text-boutiq-gray60">{addr.street}</p>
                <p className="text-boutiq-gray60">
                  {addr.city}{addr.state ? `, ${addr.state}` : ''}
                </p>
                <p className="text-boutiq-gray60">{addr.country}</p>
                <p className="text-boutiq-gray60 pt-0.5">{addr.phone}</p>
              </div>
              <div className="flex items-center gap-3 mt-4 pt-4 border-t border-boutiq-gray8">
                <button
                  onClick={() => openEdit(addr)}
                  className="text-xs text-boutiq-gray60 hover:text-boutiq-black underline underline-offset-2 transition-colors"
                >
                  Edit
                </button>
                {!addr.isDefault && (
                  <button
                    onClick={() => handleSetDefault(addr.id)}
                    className="text-xs text-boutiq-gray60 hover:text-boutiq-black underline underline-offset-2 transition-colors"
                  >
                    Set default
                  </button>
                )}
                <button
                  onClick={() => handleDelete(addr.id)}
                  disabled={deletingId === addr.id}
                  className="text-xs text-red-500 hover:text-red-700 underline underline-offset-2 transition-colors ml-auto disabled:opacity-50"
                >
                  {deletingId === addr.id ? 'Deleting…' : 'Delete'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
