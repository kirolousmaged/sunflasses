import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getAdminSession } from '@/lib/auth'

export const dynamic = 'force-dynamic'

export async function GET() {
  const session = await getAdminSession()
  if (!session) return NextResponse.json({ error: 'Forbidden' }, { status: 403 })

  const now = new Date()
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1)
  const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1)
  const endOfLastMonth = new Date(now.getFullYear(), now.getMonth(), 0)
  const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)

  const [
    totalRevenue,
    monthRevenue,
    lastMonthRevenue,
    totalOrders,
    monthOrders,
    pendingOrders,
    totalCustomers,
    newCustomers,
    lowStockProducts,
    recentOrders,
    topProducts,
    ordersByDay,
  ] = await Promise.all([
    // Total revenue (delivered + paid)
    prisma.order.aggregate({
      where: { status: { in: ['DELIVERED', 'SHIPPED', 'CONFIRMED', 'PROCESSING'] } },
      _sum: { total: true },
    }),
    // This month revenue
    prisma.order.aggregate({
      where: {
        createdAt: { gte: startOfMonth },
        status: { in: ['DELIVERED', 'SHIPPED', 'CONFIRMED', 'PROCESSING'] },
      },
      _sum: { total: true },
    }),
    // Last month revenue
    prisma.order.aggregate({
      where: {
        createdAt: { gte: startOfLastMonth, lte: endOfLastMonth },
        status: { in: ['DELIVERED', 'SHIPPED', 'CONFIRMED', 'PROCESSING'] },
      },
      _sum: { total: true },
    }),
    // Total orders
    prisma.order.count(),
    // This month orders
    prisma.order.count({ where: { createdAt: { gte: startOfMonth } } }),
    // Pending orders
    prisma.order.count({ where: { status: 'PENDING' } }),
    // Total customers
    prisma.user.count({ where: { role: 'CUSTOMER' } }),
    // New customers this month
    prisma.user.count({ where: { role: 'CUSTOMER', createdAt: { gte: startOfMonth } } }),
    // Low stock (< 10)
    prisma.product.findMany({
      where: { isActive: true, stock: { lt: 10 } },
      select: { id: true, name: true, stock: true, images: { take: 1, orderBy: { position: 'asc' } } },
      orderBy: { stock: 'asc' },
      take: 5,
    }),
    // Recent orders
    prisma.order.findMany({
      take: 8,
      orderBy: { createdAt: 'desc' },
      include: {
        user: { select: { name: true, email: true } },
        items: { take: 1 },
      },
    }),
    // Top selling products (by order item quantity)
    prisma.orderItem.groupBy({
      by: ['productId', 'name'],
      _sum: { quantity: true },
      orderBy: { _sum: { quantity: 'desc' } },
      take: 5,
    }),
    // Orders by day (last 30 days)
    prisma.$queryRaw<{ date: Date; count: bigint; revenue: number }[]>`
      SELECT
        DATE_TRUNC('day', "createdAt") as date,
        COUNT(*) as count,
        COALESCE(SUM(total), 0) as revenue
      FROM "Order"
      WHERE "createdAt" >= ${thirtyDaysAgo}
      GROUP BY DATE_TRUNC('day', "createdAt")
      ORDER BY date ASC
    `,
  ])

  const revenueGrowth =
    lastMonthRevenue._sum.total && lastMonthRevenue._sum.total > 0
      ? (((monthRevenue._sum.total ?? 0) - lastMonthRevenue._sum.total) /
          lastMonthRevenue._sum.total) *
        100
      : 0

  return NextResponse.json({
    revenue: {
      total: totalRevenue._sum.total ?? 0,
      thisMonth: monthRevenue._sum.total ?? 0,
      lastMonth: lastMonthRevenue._sum.total ?? 0,
      growth: revenueGrowth,
    },
    orders: {
      total: totalOrders,
      thisMonth: monthOrders,
      pending: pendingOrders,
    },
    customers: {
      total: totalCustomers,
      newThisMonth: newCustomers,
    },
    lowStockProducts,
    recentOrders,
    topProducts,
    ordersByDay: ordersByDay.map((d) => ({
      date: d.date,
      count: Number(d.count),
      revenue: Number(d.revenue),
    })),
  })
}
