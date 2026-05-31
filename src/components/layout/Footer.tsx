'use client'

import { useState } from 'react'
import Link from 'next/link'

interface NavLink {
  label: string
  href: string
  external?: boolean
}

interface NavColumn {
  title: string
  links: NavLink[]
}

const NAV_COLUMNS: NavColumn[] = [
  {
    title: 'Navigate',
    links: [
      { label: 'Shop', href: '/shop/category/all' },
      { label: 'Collections', href: '/collections' },
      { label: 'About', href: '/about' },
    ],
  },
  {
    title: 'Info',
    links: [
      { label: 'Journal', href: '/journal/category/style-guide' },
      { label: 'Contact', href: '/contact' },
      { label: 'Support', href: '/support' },
    ],
  },
  {
    title: 'Social',
    links: [
      { label: 'Twitter / X', href: 'https://x.com/SlavaBurian', external: true },
      { label: 'Instagram', href: 'https://www.instagram.com/slava.burian/', external: true },
    ],
  },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setSubmitted(true)
    setEmail('')
  }

  return (
    <footer className="w-full bg-white min-h-[496px] px-8 py-0">
      <div className="w-full h-full flex flex-col justify-between pt-[139px] pb-8">
        {/* Top: Logo + Nav columns */}
        <div className="flex flex-col md:flex-row items-start justify-between gap-12">
          {/* Brand */}
          <div className="flex-shrink-0">
            <Link
              href="/"
              className="font-urbanist font-extrabold text-sm uppercase tracking-[0.2em] text-boutiq-black"
            >
              BOUTIQ
            </Link>
          </div>

          {/* Nav columns */}
          <div className="flex flex-wrap gap-16 md:gap-0 md:justify-between md:w-1/2">
            {NAV_COLUMNS.map((col) => (
              <div key={col.title} className="flex flex-col gap-2">
                <span className="font-urbanist font-medium text-[12px] uppercase tracking-wider text-boutiq-gray30">
                  {col.title}
                </span>
                <div className="flex flex-col gap-2 mt-4">
                  {col.links.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      target={link.external ? '_blank' : undefined}
                      rel={link.external ? 'noopener noreferrer' : undefined}
                      className="font-urbanist font-medium text-base text-boutiq-black hover:text-boutiq-gray60 transition-colors"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom: Newsletter + Copyright/Links */}
        <div className="flex flex-col md:flex-row items-end justify-between gap-8 mt-16">
          {/* Newsletter + Copyright */}
          <div className="flex flex-col gap-12">
            {/* Newsletter */}
            <div className="flex flex-col gap-2 w-[364px] max-w-full">
              <span className="font-urbanist font-medium text-base text-boutiq-black">
                Get 20% off your order.
              </span>
              <div className="relative border border-boutiq-gray8 overflow-hidden">
                {submitted ? (
                  <div className="flex items-center gap-3 p-4 bg-white">
                    <div className="w-10 h-10 bg-boutiq-gray5 rounded-full flex items-center justify-center flex-shrink-0">
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path d="M4 10l4 4 8-8" stroke="#131415" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-urbanist text-base text-boutiq-black">Welcome Aboard!</p>
                      <p className="font-urbanist text-[14px] text-boutiq-gray60">Your journey with us begins soon.</p>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Your email address"
                      className="flex-1 px-4 py-3 font-urbanist text-base text-boutiq-black placeholder:text-boutiq-gray30 bg-transparent border-none outline-none"
                      required
                    />
                    <button
                      type="submit"
                      className="w-24 bg-boutiq-black text-white font-urbanist font-medium text-base hover:bg-boutiq-hover transition-colors flex-shrink-0"
                    >
                      Sign Up
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Copyright */}
            <p className="font-urbanist font-normal text-[14px] text-boutiq-gray60 leading-[1.6em]">
              ©2025 Boutiq. All Rights Reserved.
            </p>
          </div>

          {/* Legal links */}
          <div className="flex items-center gap-3">
            <Link
              href="/terms-of-use"
              className="font-urbanist font-normal text-[14px] text-boutiq-gray60 hover:text-boutiq-black transition-colors"
            >
              Terms
            </Link>
            <span className="w-0.5 h-0.5 rounded-full bg-boutiq-gray30" />
            <Link
              href="/privacy-policy"
              className="font-urbanist font-normal text-[14px] text-boutiq-gray60 hover:text-boutiq-black transition-colors"
            >
              Privacy
            </Link>
            <span className="w-0.5 h-0.5 rounded-full bg-boutiq-gray30" />
            <Link
              href="https://www.framer.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-urbanist font-normal text-[14px] text-boutiq-gray60 hover:text-boutiq-black transition-colors"
            >
              Powered by Framer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
