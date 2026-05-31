import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth'

interface Props {
  params: Promise<{ id: string }>
}

const patchSchema = z.object({
  label: z.string().optional(),
  fullName: z.string().min(1).optional(),
  phone: z.string().min(1).optional(),
  street: z.string().min(1).optional(),
  city: z.string().min(1).optional(),
  state: z.string().optional(),
  country: z.string().optional(),
  isDefault: z.boolean().optional(),
})

export async function PATCH(req: NextRequest, { params }: Props) {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id } = await params
    // Verify ownership
    const existing = await prisma.address.findUnique({ where: { id } })
    if (!existing) {
      return NextResponse.json({ error: 'Address not found' }, { status: 404 })
    }
    if (existing.userId !== session.userId) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const body = await req.json()
    const parsed = patchSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors[0]?.message ?? 'Validation failed' },
        { status: 400 }
      )
    }

    const data = parsed.data

    // If setting as default, unset all others first
    if (data.isDefault) {
      await prisma.address.updateMany({
        where: { userId: session.userId, id: { not: id } },
        data: { isDefault: false },
      })
    }

    const updated = await prisma.address.update({
      where: { id },
      data: {
        ...(data.label !== undefined && { label: data.label }),
        ...(data.fullName !== undefined && { fullName: data.fullName }),
        ...(data.phone !== undefined && { phone: data.phone }),
        ...(data.street !== undefined && { street: data.street }),
        ...(data.city !== undefined && { city: data.city }),
        ...(data.state !== undefined && { state: data.state }),
        ...(data.country !== undefined && { country: data.country }),
        ...(data.isDefault !== undefined && { isDefault: data.isDefault }),
      },
    })

    return NextResponse.json({ address: updated })
  } catch (error) {
    console.error('[ADDRESS_PATCH]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function DELETE(_req: NextRequest, { params }: Props) {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id } = await params
    // Verify ownership
    const existing = await prisma.address.findUnique({ where: { id } })
    if (!existing) {
      return NextResponse.json({ error: 'Address not found' }, { status: 404 })
    }
    if (existing.userId !== session.userId) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    await prisma.address.delete({ where: { id } })

    // If deleted address was the default, promote the next one
    if (existing.isDefault) {
      const next = await prisma.address.findFirst({
        where: { userId: session.userId },
        orderBy: { id: 'asc' },
      })
      if (next) {
        await prisma.address.update({ where: { id: next.id }, data: { isDefault: true } })
      }
    }

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('[ADDRESS_DELETE]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
