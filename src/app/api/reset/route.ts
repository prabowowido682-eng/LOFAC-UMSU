import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    // Delete all data in order (due to foreign key constraints)
    await Promise.all([
      db.notification.deleteMany(),
      db.activityLog.deleteMany(),
      db.foundItemMatch.deleteMany(),
      db.claim.deleteMany(),
      db.foundItem.deleteMany(),
      db.lostItem.deleteMany(),
      db.user.deleteMany()
    ])

    return NextResponse.json({
      success: true,
      message: 'Database reset successfully'
    })

  } catch (error) {
    console.error('Error resetting database:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to reset database' },
      { status: 500 }
    )
  }
}