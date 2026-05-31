import { SignJWT, jwtVerify } from 'jose'
import { cookies } from 'next/headers'
import { NextRequest } from 'next/server'

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET ?? 'boutiq-secret-change-me'
)

export const CUSTOMER_COOKIE = 'boutiq_session'
export const ADMIN_COOKIE = 'boutiq_admin_session'

export interface SessionPayload {
  userId: string
  email: string
  name: string | null
  role: 'ADMIN' | 'CUSTOMER'
}

export async function createToken(payload: SessionPayload): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(JWT_SECRET)
}

export async function verifyToken(token: string): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET)
    return payload as unknown as SessionPayload
  } catch {
    return null
  }
}

// Next.js 15/16: cookies() is now async — must be awaited
export async function getSession(): Promise<SessionPayload | null> {
  const cookieStore = await cookies()
  const adminToken = cookieStore.get(ADMIN_COOKIE)?.value
  if (adminToken) {
    const session = await verifyToken(adminToken)
    if (session?.role === 'ADMIN') return session
  }
  const customerToken = cookieStore.get(CUSTOMER_COOKIE)?.value
  if (customerToken) return verifyToken(customerToken)
  return null
}

export async function getAdminSession(): Promise<SessionPayload | null> {
  const cookieStore = await cookies()
  const token = cookieStore.get(ADMIN_COOKIE)?.value
  if (!token) return null
  const session = await verifyToken(token)
  if (session?.role !== 'ADMIN') return null
  return session
}

// Middleware uses req.cookies directly — no next/headers needed
export async function getSessionFromRequest(req: NextRequest): Promise<SessionPayload | null> {
  const adminToken = req.cookies.get(ADMIN_COOKIE)?.value
  if (adminToken) {
    const session = await verifyToken(adminToken)
    if (session?.role === 'ADMIN') return session
  }
  const customerToken = req.cookies.get(CUSTOMER_COOKIE)?.value
  if (customerToken) return verifyToken(customerToken)
  return null
}
