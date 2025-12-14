import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { ItemCategory, ItemStatus } from '@prisma/client'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      userId,
      title,
      description,
      category,
      location,
      building,
      room,
      foundDate,
      foundTime,
      image,
      condition,
      storageLocation
    } = body

    // Validation
    if (!userId || !title || !description || !category || !location || !foundDate) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Create found item
    const foundItem = await db.foundItem.create({
      data: {
        userId,
        title,
        description,
        category: category as ItemCategory,
        location,
        building: building || null,
        room: room || null,
        foundDate: new Date(foundDate),
        foundTime: foundTime || null,
        image: image || null,
        condition: condition || null,
        storageLocation: storageLocation || null,
        status: ItemStatus.FOUND,
        isVerified: false
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            avatar: true
          }
        },
        _count: {
          select: {
            claims: true
          }
        }
      }
    })

    // Create activity log
    await db.activityLog.create({
      data: {
        userId,
        action: 'CREATE_FOUND_ITEM',
        details: `Created found item: ${title}`,
        ipAddress: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown',
        userAgent: request.headers.get('user-agent') || 'unknown'
      }
    })

    // Try to find potential matches with lost items
    const potentialMatches = await db.lostItem.findMany({
      where: {
        category: category as ItemCategory,
        location: { contains: location, mode: 'insensitive' },
        status: { in: [ItemStatus.LOST, ItemStatus.ON_PROCESS] }
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true
          }
        }
      }
    })

    // Create matches for potential lost items
    if (potentialMatches.length > 0) {
      await Promise.all(
        potentialMatches.map(lostItem =>
          db.foundItemMatch.create({
            data: {
              lostItemId: lostItem.id,
              foundItemId: foundItem.id,
              confidence: 0.7, // Base confidence score
              isAutoMatch: true
            }
          })
        )
      )

      // Create notifications for lost item owners
      await Promise.all(
        potentialMatches.map(lostItem =>
          db.notification.create({
            data: {
              userId: lostItem.userId,
              title: 'Potensi Kecocokan Barang Ditemukan',
              message: `Barang hilang "${lostItem.title}" mungkin cocok dengan barang yang ditemukan "${title}"`,
              type: 'MATCH_FOUND',
              relatedId: foundItem.id
            }
          })
        )
      )
    }

    return NextResponse.json({
      success: true,
      data: {
        ...foundItem,
        foundDate: foundItem.foundDate.toISOString().split('T')[0],
        type: 'found',
        lostDate: null,
        lostTime: null
      }
    })

  } catch (error) {
    console.error('Error creating found item:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create found item' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const skip = (page - 1) * limit

    const where = userId ? { userId } : {}

    const [foundItems, total] = await Promise.all([
      db.foundItem.findMany({
        where,
        include: {
          user: {
            select: {
              id: true,
              name: true,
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
      db.foundItem.count({ where })
    ])

    return NextResponse.json({
      success: true,
      data: {
        items: foundItems.map(item => ({
          ...item,
          foundDate: item.foundDate.toISOString().split('T')[0],
          type: 'found',
          lostDate: null,
          lostTime: null
        })),
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit)
        }
      }
    })

  } catch (error) {
    console.error('Error fetching found items:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch found items' },
      { status: 500 }
    )
  }
}