import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { ItemCategory, ItemStatus } from '@prisma/client'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type') || 'all'
    const category = searchParams.get('category')
    const location = searchParams.get('location')
    const search = searchParams.get('search')
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const skip = (page - 1) * limit

    // Build where clause
    const where: any = {}

    if (type === 'lost') {
      where.status = { in: [ItemStatus.LOST, ItemStatus.ON_PROCESS] }
    } else if (type === 'found') {
      where.status = { in: [ItemStatus.FOUND, ItemStatus.CLAIMED] }
    }

    if (category && category !== 'all') {
      where.category = category as ItemCategory
    }

    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
        { location: { contains: search, mode: 'insensitive' } }
      ]
    }

    // Get both lost and found items
    const [lostItems, foundItems, totalLost, totalFound] = await Promise.all([
      // Lost items
      db.lostItem.findMany({
        where: {
          ...where,
          status: { in: [ItemStatus.LOST, ItemStatus.ON_PROCESS] }
        },
        include: {
          user: {
            select: {
              id: true,
              name: true,
              nim: true,
              email: true,
              avatar: true
            }
          },
          _count: {
            select: {
              claims: true,
              matches: true
            }
          }
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit
      }),
      // Found items
      db.foundItem.findMany({
        where: {
          ...where,
          status: { in: [ItemStatus.FOUND, ItemStatus.CLAIMED] }
        },
        include: {
          user: {
            select: {
              id: true,
              name: true,
              nim: true,
              email: true,
              avatar: true
            }
          },
          _count: {
            select: {
              claims: true
            }
          }
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit
      }),
      // Count lost items
      db.lostItem.count({
        where: {
          ...where,
          status: { in: [ItemStatus.LOST, ItemStatus.ON_PROCESS] }
        }
      }),
      // Count found items
      db.foundItem.count({
        where: {
          ...where,
          status: { in: [ItemStatus.FOUND, ItemStatus.CLAIMED] }
        }
      })
    ])

    // Combine and format items
    const allItems = [
      ...lostItems.map(item => ({
        ...item,
        type: 'lost',
        lostDate: item.lostDate.toISOString().split('T')[0],
        lostTime: item.lostTime,
        foundDate: null,
        foundTime: null,
        condition: null,
        storageLocation: null
      })),
      ...foundItems.map(item => ({
        ...item,
        type: 'found',
        lostDate: null,
        lostTime: null,
        foundDate: item.foundDate.toISOString().split('T')[0],
        foundTime: item.foundTime,
        condition: item.condition,
        storageLocation: item.storageLocation
      }))
    ].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

    const total = type === 'lost' ? totalLost : type === 'found' ? totalFound : totalLost + totalFound

    return NextResponse.json({
      success: true,
      data: {
        items: allItems,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit)
        },
        stats: {
          totalLost,
          totalFound,
          totalActiveUsers: await db.user.count({ where: { isActive: true } })
        }
      }
    })

  } catch (error) {
    console.error('Error fetching items:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch items' },
      { status: 500 }
    )
  }
}