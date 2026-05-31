import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getAdminSession } from '@/lib/auth'

interface Props { params: Promise<{ id: string }> }

export async function GET(_req: NextRequest, { params }: Props) {
  const session = await getAdminSession()
  if (!session) return NextResponse.json({ error: 'Forbidden' }, { status: 403 })

  const { id } = await params
  const orders = await prisma.order.findMany({
    where: { userId: id },
    include: { items: { take: 1 } },
    orderBy: { createdAt: 'desc' },
    take: 10,
  })

  const totalSpent = orders.reduce((sum, o) => sum + o.total, 0)
  return NextResponse.json({ orders, totalSpent })
}
