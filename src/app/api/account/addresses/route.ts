import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth'

const addressSchema = z.object({
  label: z.string().default('Home'),
  fullName: z.string().min(1, 'Full name is required'),
  phone: z.string().min(1, 'Phone is required'),
  street: z.string().min(1, 'Street address is required'),
  city: z.string().min(1, 'City is required'),
  state: z.string().optional().default(''),
  country: z.string().default('Egypt'),
  isDefault: z.boolean().optional().default(false),
})

export async function GET() {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const addresses = await prisma.address.findMany({
      where: { userId: session.userId },
      orderBy: [{ isDefault: 'desc' }, { id: 'asc' }],
    })

    return NextResponse.json({ addresses })
  } catch (error) {
    console.error('[ADDRESSES_GET]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await req.json()
    const parsed = addressSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors[0]?.message ?? 'Validation failed' },
        { status: 400 }
      )
    }

    const data = parsed.data

    // If this is set as default, unset all others
    if (data.isDefault) {
      await prisma.address.updateMany({
        where: { userId: session.userId },
        data: { isDefault: false },
      })
    }

    // If it's the first address, make it default automatically
    const count = await prisma.address.count({ where: { userId: session.userId } })
    const isDefault = data.isDefault || count === 0

    const address = await prisma.address.create({
      data: {
        userId: session.userId,
        label: data.label,
        fullName: data.fullName,
        phone: data.phone,
        street: data.street,
        city: data.city,
        state: data.state ?? '',
        country: data.country,
        isDefault,
      },
    })

    return NextResponse.json({ address }, { status: 201 })
  } catch (error) {
    console.error('[ADDRESSES_POST]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
