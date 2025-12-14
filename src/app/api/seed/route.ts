import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { ItemCategory, ItemStatus, UserRole } from '@prisma/client'

export async function POST(request: NextRequest) {
  try {
    // Create sample users
    const users = await Promise.all([
      db.user.create({
        data: {
          email: 'ahmad.rizki@umsu.ac.id',
          nim: '2021001001',
          name: 'Ahmad Rizki',
          phone: '+62812345678',
          faculty: 'Fakultas Kedokteran',
          department: 'Pendidikan Dokter',
          role: UserRole.STUDENT,
          reputation: 150,
          badge: 'Helper'
        }
      }),
      db.user.create({
        data: {
          email: 'siti.nurhaliza@umsu.ac.id',
          nim: '2021002001',
          name: 'Siti Nurhaliza',
          phone: '+62823456789',
          faculty: 'Fakultas Ekonomi',
          department: 'Manajemen',
          role: UserRole.STUDENT,
          reputation: 75
        }
      }),
      db.user.create({
        data: {
          email: 'budi.santoso@umsu.ac.id',
          nim: '2021003001',
          name: 'Budi Santoso',
          phone: '+62834567890',
          faculty: 'Fakultas Teknik',
          department: 'Teknik Informatika',
          role: UserRole.STUDENT,
          reputation: 200,
          badge: 'Trusted Finder'
        }
      }),
      db.user.create({
        data: {
          email: 'rina.wijaya@umsu.ac.id',
          nim: '2021004001',
          name: 'Rina Wijaya',
          phone: '+62845678901',
          faculty: 'Fakultas Teknik',
          department: 'Teknik Elektro',
          role: UserRole.STUDENT,
          reputation: 50
        }
      }),
      db.user.create({
        data: {
          email: 'doni.prasetyo@umsu.ac.id',
          nim: '2021005001',
          name: 'Doni Prasetyo',
          phone: '+62856789012',
          faculty: 'Fakultas Sains dan Teknologi',
          department: 'Matematika',
          role: UserRole.STUDENT,
          reputation: 25
        }
      })
    ])

    // Create sample lost items
    const lostItems = await Promise.all([
      db.lostItem.create({
        data: {
          userId: users[0].id,
          title: 'iPhone 13 Pro Max',
          description: 'iPhone 13 Pro Max warna Sierra Blue dengan case transparan. Hilang di Fakultas Kedokteran dekat Lab Komputer',
          category: ItemCategory.ELECTRONIC,
          location: 'Fakultas Kedokteran',
          building: 'Gedung A',
          room: 'Lab Komputer',
          lostDate: new Date('2024-01-15'),
          lostTime: '14:30',
          image: '/uploads/iphone_sample.jpg',
          status: ItemStatus.LOST,
          isVerified: false
        }
      }),
      db.lostItem.create({
        data: {
          userId: users[1].id,
          title: 'Dompet Kulit Coklat',
          description: 'Dompet kulit coklat merek Polo dengan berbagai kartu identitas dan uang tunai sekitar Rp 500.000',
          category: ItemCategory.WALLET,
          location: 'Perpustakaan Pusat',
          building: 'Gedung B',
          room: 'Lantai 2',
          lostDate: new Date('2024-01-14'),
          lostTime: '10:15',
          image: '/uploads/wallet_sample.jpg',
          status: ItemStatus.ON_PROCESS,
          isVerified: true
        }
      }),
      db.lostItem.create({
        data: {
          userId: users[2].id,
          title: 'Kunci Kamar Kos',
          description: 'Gantungan kunci dengan 3 kunci kamar kos dan 1 kunci motor Honda Beat',
          category: ItemCategory.KEY,
          location: 'Area Parkir',
          building: 'Gedung C',
          lostDate: new Date('2024-01-13'),
          lostTime: '16:45',
          image: '/uploads/keys_sample.jpg',
          status: ItemStatus.LOST,
          isVerified: false
        }
      })
    ])

    // Create sample found items
    const foundItems = await Promise.all([
      db.foundItem.create({
        data: {
          userId: users[3].id,
          title: 'Laptop ASUS ROG',
          description: 'Laptop gaming ASUS ROG dengan stiker anime di bagian belakang, warna hitam',
          category: ItemCategory.ELECTRONIC,
          location: 'Fakultas Teknik',
          building: 'Gedung D',
          room: 'Ruang 301',
          foundDate: new Date('2024-01-15'),
          foundTime: '09:00',
          image: '/uploads/laptop_sample.jpg',
          condition: 'Baik',
          storageLocation: 'Pos Satpam Fakultas Teknik',
          status: ItemStatus.FOUND,
          isVerified: true
        }
      }),
      db.foundItem.create({
        data: {
          userId: users[4].id,
          title: 'Buku Kuliah Matematika',
          description: 'Buku Matematika Teknik edisi ke-3 dengan nama pemilik "Ahmad Rizki" di halaman pertama',
          category: ItemCategory.BOOK,
          location: 'Ruang Kelas',
          building: 'Gedung E',
          room: 'Ruang 205',
          foundDate: new Date('2024-01-14'),
          foundTime: '13:30',
          image: '/uploads/book_sample.jpg',
          condition: 'Baik',
          storageLocation: 'Fakultas Sains dan Teknologi',
          status: ItemStatus.FOUND,
          isVerified: true
        }
      })
    ])

    // Create some matches
    await Promise.all([
      db.foundItemMatch.create({
        data: {
          lostItemId: lostItems[0].id,
          foundItemId: foundItems[0].id,
          confidence: 0.8,
          isAutoMatch: true
        }
      }),
      db.foundItemMatch.create({
        data: {
          lostItemId: lostItems[1].id,
          foundItemId: foundItems[1].id,
          confidence: 0.6,
          isAutoMatch: true
        }
      })
    ])

    // Create some notifications
    await Promise.all([
      db.notification.create({
        data: {
          userId: users[0].id,
          title: 'Potensi Kecocokan Barang Ditemukan',
          message: 'Barang hilang "iPhone 13 Pro Max" mungkin cocok dengan barang yang ditemukan "Laptop ASUS ROG"',
          type: 'MATCH_FOUND',
          relatedId: foundItems[0].id
        }
      }),
      db.notification.create({
        data: {
          userId: users[3].id,
          title: 'Potensi Kecocokan Barang Hilang',
          message: 'Barang yang Anda temukan "Laptop ASUS ROG" mungkin cocok dengan barang hilang "iPhone 13 Pro Max"',
          type: 'MATCH_FOUND',
          relatedId: lostItems[0].id
        }
      })
    ])

    return NextResponse.json({
      success: true,
      message: 'Sample data created successfully',
      data: {
        users: users.length,
        lostItems: lostItems.length,
        foundItems: foundItems.length
      }
    })

  } catch (error) {
    console.error('Error creating sample data:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create sample data' },
      { status: 500 }
    )
  }
}