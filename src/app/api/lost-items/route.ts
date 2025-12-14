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
      lostDate,
      lostTime,
      image,
      userName,
      userEmail,
      userNim,
      userFaculty,
      userRole
    } = body

    // Validation
    if (!userId || !title || !description || !category || !location || !lostDate) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Check if user exists, if not create a user with provided data
    let user = await db.user.findUnique({
      where: { id: userId }
    })

    if (!user) {
      // Create a user with data from auth context
      user = await db.user.create({
        data: {
          id: userId,
          email: userEmail || `${userId}@demo.local`,
          name: userName || 'Demo User',
          nim: userNim || null,
          faculty: userFaculty || null,
          role: userRole || 'STUDENT',
          reputation: 0,
          isActive: true
        }
      })
    }

    // Create lost item
    const lostItem = await db.lostItem.create({
      data: {
        userId,
        title,
        description,
        category: category as ItemCategory,
        location,
        building: building || null,
        room: room || null,
        lostDate: new Date(lostDate),
        lostTime: lostTime || null,
        image: image || null,
        status: ItemStatus.LOST,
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
            claims: true,
            matches: true
          }
        }
      }
    })

    return NextResponse.json({
      success: true,
      data: {
        ...lostItem,
        lostDate: lostItem.lostDate.toISOString().split('T')[0],
        type: 'lost',
        foundDate: null,
        foundTime: null,
        condition: null,
        storageLocation: null,
        potentialMatches: 0
      }
    })

  } catch (error) {
    console.error('Error creating lost item:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create lost item' },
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

    const [lostItems, total] = await Promise.all([
      db.lostItem.findMany({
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
              claims: true,
              matches: true
            }
          }
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit
      }),
      db.lostItem.count({ where })
    ])

    return NextResponse.json({
      success: true,
      data: {
        items: lostItems.map(item => ({
          ...item,
          lostDate: item.lostDate.toISOString().split('T')[0],
          type: 'lost',
          foundDate: null,
          foundTime: null,
          condition: null,
          storageLocation: null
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
    console.error('Error fetching lost items:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch lost items' },
      { status: 500 }
    )
  }
}