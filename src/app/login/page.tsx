'use client'

import { Suspense } from 'react'
import { useState, FormEvent } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'

function LoginForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, isAdmin: false }),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error ?? 'Login failed. Please try again.')
        return
      }
      const redirect = searchParams.get('redirect') ?? '/account'
      router.push(redirect)
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full max-w-sm">
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-semibold tracking-tight text-boutiq-black">Welcome back</h1>
        <p className="mt-1.5 text-sm text-boutiq-gray60">Sign in to your BOUTIQ account</p>
      </div>

      {error && (
        <div role="alert" className="mb-5 border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-medium uppercase tracking-widest text-boutiq-gray60 mb-1.5">Email</label>
          <input type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com"
            className="w-full h-11 border border-boutiq-gray15 bg-white px-3.5 text-sm text-boutiq-black placeholder:text-boutiq-gray30 focus:border-boutiq-black focus:outline-none transition-colors" />
        </div>

        <div>
          <label className="block text-xs font-medium uppercase tracking-widest text-boutiq-gray60 mb-1.5">Password</label>
          <div className="relative">
            <input type={showPassword ? 'text' : 'password'} autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••"
              className="w-full h-11 border border-boutiq-gray15 bg-white px-3.5 pr-11 text-sm text-boutiq-black placeholder:text-boutiq-gray30 focus:border-boutiq-black focus:outline-none transition-colors" />
            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-boutiq-gray30 hover:text-boutiq-gray60 transition-colors">
              {showPassword ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
              )}
            </button>
          </div>
        </div>

        <button type="submit" disabled={loading}
          className="mt-2 w-full h-11 bg-boutiq-black text-white text-sm font-semibold uppercase tracking-widest hover:bg-boutiq-hover transition-colors disabled:opacity-50 flex items-center justify-center gap-2">
          {loading && <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>}
          {loading ? 'Signing in…' : 'Sign in'}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-boutiq-gray60">
        Don&apos;t have an account?{' '}
        <Link href="/register" className="font-medium text-boutiq-black underline underline-offset-2 hover:text-boutiq-hover transition-colors">Create one</Link>
      </p>
    </div>
  )
}

export default function LoginPage() {
  return (
    <div className="min-h-[calc(100dvh-140px)] flex items-center justify-center px-4 py-16 bg-white">
      <Suspense fallback={<div className="w-full max-w-sm h-64 bg-boutiq-gray5 animate-pulse" />}>
        <LoginForm />
      </Suspense>
    </div>
  )
}
