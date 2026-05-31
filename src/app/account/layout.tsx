'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'

interface MeUser {
  id: string
  name: string | null
  email: string
}

const NAV_LINKS = [
  {
    href: '/account',
    label: 'Overview',
    exact: true,
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
        <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
      </svg>
    ),
  },
  {
    href: '/account/orders',
    label: 'My Orders',
    exact: false,
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
        <line x1="3" y1="6" x2="21" y2="6"/>
        <path d="M16 10a4 4 0 0 1-8 0"/>
      </svg>
    ),
  },
  {
    href: '/account/profile',
    label: 'Profile',
    exact: false,
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
        <circle cx="12" cy="7" r="4"/>
      </svg>
    ),
  },
  {
    href: '/account/addresses',
    label: 'Addresses',
    exact: false,
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
        <circle cx="12" cy="10" r="3"/>
      </svg>
    ),
  },
]

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const [user, setUser] = useState<MeUser | null>(null)
  const [loading, setLoading] = useState(true)
  const [loggingOut, setLoggingOut] = useState(false)

  const fetchMe = useCallback(async () => {
    try {
      const res = await fetch('/api/auth/me')
      if (res.status === 401) {
        router.push(`/login?redirect=${encodeURIComponent(pathname)}`)
        return
      }
      if (res.ok) {
        const data = await res.json()
        setUser(data.user)
      }
    } catch {
      router.push('/login')
    } finally {
      setLoading(false)
    }
  }, [router, pathname])

  useEffect(() => {
    fetchMe()
  }, [fetchMe])

  async function handleLogout() {
    setLoggingOut(true)
    try {
      await fetch('/api/auth/logout', { method: 'POST' })
      router.push('/')
    } catch {
      setLoggingOut(false)
    }
  }

  function isActive(link: (typeof NAV_LINKS)[0]) {
    if (link.exact) return pathname === link.href
    return pathname.startsWith(link.href)
  }

  if (loading) {
    return (
      <div className="min-h-[calc(100dvh-140px)] flex items-center justify-center">
        <svg className="animate-spin h-6 w-6 text-boutiq-gray30" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
        </svg>
      </div>
    )
  }

  return (
    <div className="min-h-[calc(100dvh-140px)] bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">

          {/* ── Sidebar (desktop) ─────────────────────────── */}
          <aside className="hidden lg:flex flex-col w-56 shrink-0">
            {/* User info */}
            <div className="mb-6 pb-6 border-b border-boutiq-gray8">
              <div className="w-10 h-10 rounded-full bg-boutiq-gray8 flex items-center justify-center mb-3">
                <span className="text-sm font-semibold text-boutiq-black">
                  {(user?.name ?? user?.email ?? '?')[0].toUpperCase()}
                </span>
              </div>
              <p className="text-sm font-semibold text-boutiq-black truncate">
                {user?.name ?? 'My Account'}
              </p>
              <p className="text-xs text-boutiq-gray60 truncate mt-0.5">{user?.email}</p>
            </div>

            {/* Nav */}
            <nav className="flex flex-col gap-0.5" aria-label="Account navigation">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-2.5 px-3 py-2.5 text-sm transition-colors rounded-none ${
                    isActive(link)
                      ? 'bg-boutiq-gray5 text-boutiq-black font-medium'
                      : 'text-boutiq-gray60 hover:text-boutiq-black hover:bg-boutiq-gray5'
                  }`}
                  aria-current={isActive(link) ? 'page' : undefined}
                >
                  {link.icon}
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Logout */}
            <div className="mt-auto pt-6 border-t border-boutiq-gray8">
              <button
                onClick={handleLogout}
                disabled={loggingOut}
                className="flex items-center gap-2.5 px-3 py-2.5 text-sm text-boutiq-gray60 hover:text-boutiq-black transition-colors w-full disabled:opacity-50"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                  <polyline points="16 17 21 12 16 7"/>
                  <line x1="21" y1="12" x2="9" y2="12"/>
                </svg>
                {loggingOut ? 'Signing out…' : 'Sign out'}
              </button>
            </div>
          </aside>

          {/* ── Mobile tab-bar ─────────────────────────────── */}
          <nav
            className="lg:hidden flex items-center gap-1 overflow-x-auto pb-4 border-b border-boutiq-gray8 no-scrollbar"
            aria-label="Account navigation"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-1.5 px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors border-b-2 -mb-[17px] ${
                  isActive(link)
                    ? 'border-boutiq-black text-boutiq-black'
                    : 'border-transparent text-boutiq-gray60 hover:text-boutiq-black'
                }`}
                aria-current={isActive(link) ? 'page' : undefined}
              >
                {link.icon}
                {link.label}
              </Link>
            ))}
            <button
              onClick={handleLogout}
              disabled={loggingOut}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium whitespace-nowrap text-boutiq-gray60 hover:text-boutiq-black transition-colors border-b-2 border-transparent -mb-[17px] ml-2 disabled:opacity-50"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                <polyline points="16 17 21 12 16 7"/>
                <line x1="21" y1="12" x2="9" y2="12"/>
              </svg>
              Sign out
            </button>
          </nav>

          {/* ── Main content ──────────────────────────────── */}
          <main className="flex-1 min-w-0">
            {children}
          </main>
        </div>
      </div>
    </div>
  )
}
