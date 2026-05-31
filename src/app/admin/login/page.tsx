'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function AdminLoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, isAdmin: true }),
      })

      if (!res.ok) {
        const data = await res.json()
        setError(data.error ?? 'Invalid credentials')
        return
      }

      router.push('/admin')
      router.refresh()
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-boutiq-gray5 flex items-center justify-center px-4">
      <div className="w-full max-w-sm bg-white p-10">
        {/* Logo */}
        <div className="mb-10 text-center">
          <h1 className="font-urbanist font-extrabold text-sm uppercase tracking-[0.2em] text-boutiq-black">
            BOUTIQ
          </h1>
          <p className="font-urbanist text-boutiq-gray60 text-sm mt-2">Admin Panel</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label className="font-urbanist font-medium text-xs uppercase tracking-widest text-boutiq-gray60">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="admin@boutiq.com"
              className="border border-boutiq-gray15 px-4 py-3 font-urbanist text-base text-boutiq-black placeholder:text-boutiq-gray30 outline-none focus:border-boutiq-black transition-colors"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="font-urbanist font-medium text-xs uppercase tracking-widest text-boutiq-gray60">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="••••••••"
              className="border border-boutiq-gray15 px-4 py-3 font-urbanist text-base text-boutiq-black placeholder:text-boutiq-gray30 outline-none focus:border-boutiq-black transition-colors"
            />
          </div>

          {error && (
            <p className="font-urbanist text-sm text-red-500 bg-red-50 px-3 py-2">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full h-12 bg-boutiq-black text-white font-urbanist font-medium text-base hover:bg-boutiq-hover transition-colors disabled:opacity-50 mt-2"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  )
}
