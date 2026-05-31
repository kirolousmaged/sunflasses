'use client'

import { useState, useEffect, FormEvent } from 'react'

interface MeUser {
  id: string
  name: string | null
  email: string
  phone: string | null
}

export default function ProfilePage() {
  const [user, setUser] = useState<MeUser | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')

  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showNew, setShowNew] = useState(false)
  const [showCurrent, setShowCurrent] = useState(false)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch('/api/auth/me')
        if (res.ok) {
          const data = await res.json()
          setUser(data.user)
          setName(data.user.name ?? '')
          setPhone(data.user.phone ?? '')
        }
      } catch {
        setError('Failed to load profile.')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  function validate(): boolean {
    const errors: Record<string, string> = {}
    if (!name.trim() || name.trim().length < 2) {
      errors.name = 'Name must be at least 2 characters.'
    }
    if (newPassword) {
      if (!currentPassword) {
        errors.currentPassword = 'Enter your current password to set a new one.'
      }
      if (newPassword.length < 8) {
        errors.newPassword = 'New password must be at least 8 characters.'
      }
      if (newPassword !== confirmPassword) {
        errors.confirmPassword = 'Passwords do not match.'
      }
    }
    setFieldErrors(errors)
    return Object.keys(errors).length === 0
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setSuccess('')
    setError('')
    if (!validate()) return
    setSaving(true)

    try {
      const body: Record<string, string> = {
        name: name.trim(),
        phone: phone.trim(),
      }
      if (newPassword && currentPassword) {
        body.currentPassword = currentPassword
        body.newPassword = newPassword
      }

      const res = await fetch('/api/account/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      const data = await res.json()
      if (!res.ok) {
        if (data.error?.toLowerCase().includes('current password')) {
          setFieldErrors((prev) => ({ ...prev, currentPassword: data.error }))
        } else {
          setError(data.error ?? 'Failed to save changes.')
        }
        return
      }
      setSuccess('Profile updated successfully.')
      setCurrentPassword('')
      setNewPassword('')
      setConfirmPassword('')
      setUser(data.user)
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  const inputClass = (field: string) =>
    `w-full h-11 rounded-none border bg-white px-3.5 text-sm text-boutiq-black placeholder:text-boutiq-gray30 focus:outline-none transition-colors ${
      fieldErrors[field]
        ? 'border-red-400 focus:border-red-500'
        : 'border-boutiq-gray15 focus:border-boutiq-black'
    }`

  if (loading) {
    return (
      <div className="space-y-4 max-w-lg">
        {[0,1,2].map((i) => (
          <div key={i} className="h-12 bg-boutiq-gray8 animate-pulse rounded-sm"/>
        ))}
      </div>
    )
  }

  return (
    <div className="max-w-lg">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-boutiq-black tracking-tight">Profile</h1>
        <p className="text-sm text-boutiq-gray60 mt-1">
          {user?.email}
        </p>
      </div>

      {success && (
        <div
          role="status"
          aria-live="polite"
          className="mb-5 border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700 rounded-sm"
        >
          {success}
        </div>
      )}
      {error && (
        <div
          role="alert"
          aria-live="polite"
          className="mb-5 border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 rounded-sm"
        >
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {/* Personal info */}
        <div className="border border-boutiq-gray8 p-5 space-y-4">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-boutiq-black">
            Personal Info
          </h2>

          <div>
            <label htmlFor="name" className="block text-xs font-medium uppercase tracking-widest text-boutiq-gray60 mb-1.5">
              Full Name <span className="text-red-500" aria-hidden="true">*</span>
            </label>
            <input
              id="name"
              type="text"
              autoComplete="name"
              value={name}
              onChange={(e) => { setName(e.target.value); if (fieldErrors.name) setFieldErrors((p) => ({...p, name: ''})) }}
              className={inputClass('name')}
            />
            {fieldErrors.name && <p className="mt-1 text-xs text-red-600" role="alert">{fieldErrors.name}</p>}
          </div>

          <div>
            <label htmlFor="phone" className="block text-xs font-medium uppercase tracking-widest text-boutiq-gray60 mb-1.5">
              Phone <span className="text-boutiq-gray30 font-normal normal-case tracking-normal">(optional)</span>
            </label>
            <input
              id="phone"
              type="tel"
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+20 100 000 0000"
              className={inputClass('phone')}
            />
          </div>
        </div>

        {/* Change password */}
        <div className="border border-boutiq-gray8 p-5 space-y-4">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-boutiq-black">
            Change Password
          </h2>
          <p className="text-xs text-boutiq-gray60">Leave blank if you don&apos;t want to change your password.</p>

          <div>
            <label htmlFor="currentPassword" className="block text-xs font-medium uppercase tracking-widest text-boutiq-gray60 mb-1.5">
              Current Password
            </label>
            <div className="relative">
              <input
                id="currentPassword"
                type={showCurrent ? 'text' : 'password'}
                autoComplete="current-password"
                value={currentPassword}
                onChange={(e) => { setCurrentPassword(e.target.value); if (fieldErrors.currentPassword) setFieldErrors((p) => ({...p, currentPassword: ''})) }}
                placeholder="Your current password"
                className={`${inputClass('currentPassword')} pr-11`}
              />
              <button type="button" onClick={() => setShowCurrent(!showCurrent)}
                aria-label={showCurrent ? 'Hide' : 'Show'}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-boutiq-gray30 hover:text-boutiq-gray60 transition-colors">
                {showCurrent ? (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                ) : (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                )}
              </button>
            </div>
            {fieldErrors.currentPassword && <p className="mt-1 text-xs text-red-600" role="alert">{fieldErrors.currentPassword}</p>}
          </div>

          <div>
            <label htmlFor="newPassword" className="block text-xs font-medium uppercase tracking-widest text-boutiq-gray60 mb-1.5">
              New Password
            </label>
            <div className="relative">
              <input
                id="newPassword"
                type={showNew ? 'text' : 'password'}
                autoComplete="new-password"
                value={newPassword}
                onChange={(e) => { setNewPassword(e.target.value); if (fieldErrors.newPassword) setFieldErrors((p) => ({...p, newPassword: ''})) }}
                placeholder="Min. 8 characters"
                className={`${inputClass('newPassword')} pr-11`}
              />
              <button type="button" onClick={() => setShowNew(!showNew)}
                aria-label={showNew ? 'Hide' : 'Show'}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-boutiq-gray30 hover:text-boutiq-gray60 transition-colors">
                {showNew ? (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                ) : (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                )}
              </button>
            </div>
            {fieldErrors.newPassword && <p className="mt-1 text-xs text-red-600" role="alert">{fieldErrors.newPassword}</p>}
          </div>

          <div>
            <label htmlFor="confirmPassword" className="block text-xs font-medium uppercase tracking-widest text-boutiq-gray60 mb-1.5">
              Confirm New Password
            </label>
            <input
              id="confirmPassword"
              type="password"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => { setConfirmPassword(e.target.value); if (fieldErrors.confirmPassword) setFieldErrors((p) => ({...p, confirmPassword: ''})) }}
              placeholder="Repeat new password"
              className={inputClass('confirmPassword')}
            />
            {fieldErrors.confirmPassword && <p className="mt-1 text-xs text-red-600" role="alert">{fieldErrors.confirmPassword}</p>}
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="w-full h-11 bg-boutiq-black text-white text-sm font-semibold uppercase tracking-widest hover:bg-boutiq-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {saving && (
            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
            </svg>
          )}
          {saving ? 'Saving…' : 'Save Changes'}
        </button>
      </form>
    </div>
  )
}
