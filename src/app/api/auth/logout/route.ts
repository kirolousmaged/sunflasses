import { NextResponse } from 'next/server'
import { ADMIN_COOKIE, CUSTOMER_COOKIE } from '@/lib/auth'

export async function POST() {
  const response = NextResponse.json({ ok: true })

  response.cookies.delete(ADMIN_COOKIE)
  response.cookies.delete(CUSTOMER_COOKIE)

  return response
}
