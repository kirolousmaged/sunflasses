import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getAdminSession } from '@/lib/auth'

export async function GET() {
  const session = await getAdminSession()
  if (!session) return NextResponse.json({ error: 'Forbidden' }, { status: 403 })

  const settings = await prisma.setting.findMany()
  const result: Record<string, unknown> = {}
  settings.forEach((s) => { result[s.key] = s.value })
  return NextResponse.json(result)
}

export async function PATCH(req: NextRequest) {
  const session = await getAdminSession()
  if (!session) return NextResponse.json({ error: 'Forbidden' }, { status: 403 })

  const body = await req.json()
  const { key, value } = body

  if (!key || value === undefined) {
    return NextResponse.json({ error: 'key and value required' }, { status: 400 })
  }

  const setting = await prisma.setting.upsert({
    where: { key },
    create: { key, value },
    update: { value },
  })

  return NextResponse.json({ setting })
}
