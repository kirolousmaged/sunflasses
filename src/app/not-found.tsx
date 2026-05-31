import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: '404 — Page Not Found | BOUTIQ',
}

export default function NotFound() {
  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-center px-9 text-center">
      <span
        className="font-urbanist font-extrabold text-boutiq-gray8 select-none"
        style={{ fontSize: 'clamp(80px, 15vw, 160px)', lineHeight: 1 }}
      >
        404
      </span>

      <h1
        className="font-urbanist font-medium text-boutiq-black mt-4"
        style={{ fontSize: 40, lineHeight: '1.2em' }}
      >
        Page Not Found
      </h1>

      <p
        className="font-urbanist font-normal text-boutiq-gray60 mt-4 max-w-md"
        style={{ fontSize: 20, lineHeight: '30px' }}
      >
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>

      <Link
        href="/"
        className="mt-10 inline-flex items-center justify-center h-12 px-8 bg-boutiq-black text-white font-urbanist font-medium text-base hover:bg-boutiq-hover transition-colors"
      >
        Back to Home
      </Link>
    </div>
  )
}
