'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Layout } from '@/components/layout/layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { 
  MapPin, 
  Clock, 
  Calendar,
  User,
  Share2,
  MessageCircle,
  Eye,
  ArrowLeft,
  Smartphone,
  FileText,
  Key,
  Wallet,
  Shirt,
  BookOpen,
  MoreHorizontal
} from 'lucide-react'

interface ItemDetail {
  id: string
  title: string
  description: string
  category: string
  location: string
  building?: string
  room?: string
  lostDate?: string
  lostTime?: string
  foundDate?: string
  foundTime?: string
  image?: string
  status: string
  condition?: string
  storageLocation?: string
  type: 'lost' | 'found'
  user: {
    name: string
    email: string
    avatar?: string
    faculty?: string
    department?: string
  }
  createdAt: string
  _count: {
    claims: number
    matches?: number
  }
}

export default function ItemDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [item, setItem] = useState<ItemDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  useEffect(() => {
    const fetchItem = async () => {
      try {
        // Mock API call - in real app, fetch from API
        const mockItem: ItemDetail = {
          id: params.id as string,
          title: 'iPhone 13 Pro Max',
          description: 'iPhone 13 Pro Max warna Sierra Blue dengan case transparan. Hilang di Fakultas Kedokteran dekat Lab Komputer. Smartphone dalam kondisi baik dengan baterai 85% dan layar tanpa goresan. Terakhir kali digunakan untuk menelepon orang tua jam 14:30.',
          category: 'ELECTRONIC',
          location: 'Fakultas Kedokteran',
          building: 'Gedung A',
          room: 'Lab Komputer',
          lostDate: '2024-01-15',
          lostTime: '14:30',
          image: '/uploads/iphone_sample.jpg',
          status: 'LOST',
          type: 'lost',
          user: {
            name: 'Ahmad Rizki',
            email: 'ahmad.rizki@umsu.ac.id',
            faculty: 'Fakultas Kedokteran',
            department: 'Pendidikan Dokter'
          },
          createdAt: '2024-01-15T15:00:00Z',
          _count: {
            claims: 0,
            matches: 2
          }
        }
        
        setTimeout(() => {
          setItem(mockItem)
          setLoading(false)
        }, 500)
      } catch (error) {
        console.error('Error fetching item:', error)
        setLoading(false)
      }
    }

    if (params.id) {
      fetchItem()
    }
  }, [params.id])

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'ELECTRONIC':
        return <Smartphone className="h-5 w-5" />
      case 'DOCUMENT':
        return <FileText className="h-5 w-5" />
      case 'KEY':
        return <Key className="h-5 w-5" />
      case 'WALLET':
        return <Wallet className="h-5 w-5" />
      case 'CLOTHING':
        return <Shirt className="h-5 w-5" />
      case 'BOOK':
        return <BookOpen className="h-5 w-5" />
      default:
        return <MoreHorizontal className="h-5 w-5" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'LOST':
        return 'bg-red-100 text-red-800'
      case 'ON_PROCESS':
        return 'bg-yellow-100 text-yellow-800'
      case 'FOUND':
        return 'bg-green-100 text-green-800'
      case 'CLAIMED':
        return 'bg-blue-100 text-blue-800'
      case 'RETURNED':
        return 'bg-purple-100 text-purple-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'LOST':
        return 'Hilang'
      case 'ON_PROCESS':
        return 'Dalam Proses'
      case 'FOUND':
        return 'Ditemukan'
      case 'CLAIMED':
        return 'Diklaim'
      case 'RETURNED':
        return 'Dikembalikan'
      default:
        return status
    }
  }

  if (loading) {
    return (
      <Layout>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
            <p className="text-gray-500 mt-2">Memuat detail barang...</p>
          </div>
        </div>
      </Layout>
    )
  }

  if (!item) {
    return (
      <Layout>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Barang tidak ditemukan</h2>
            <p className="text-gray-500 mb-4">Maaf, barang yang Anda cari tidak ditemukan.</p>
            <Button onClick={() => router.back()}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Kembali
            </Button>
          </div>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Button 
          variant="ghost" 
          onClick={() => router.back()}
          className="mb-6"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Kembali
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <Card>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="aspect-square w-full bg-gray-100 rounded-lg overflow-hidden">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover cursor-pointer hover:scale-105 transition-transform"
                        onClick={() => setSelectedImage(item.image)}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400">
                        {getCategoryIcon(item.category)}
                      </div>
                    )}
                  </div>
                  
                  {/* Image Actions */}
                  <div className="flex justify-between items-center">
                    <div className="text-sm text-gray-500">
                      Klik gambar untuk memperbesar
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Share2 className="h-4 w-4 mr-2" />
                        Bagikan
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Item Details */}
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <CardTitle className="text-2xl">{item.title}</CardTitle>
                    <div className="flex items-center gap-2">
                      {getCategoryIcon(item.category)}
                      <Badge variant="outline" className="text-sm">
                        {item.category}
                      </Badge>
                      <Badge className={getStatusColor(item.status)}>
                        {getStatusText(item.status)}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Description */}
                <div>
                  <h3 className="font-semibold mb-2">Deskripsi</h3>
                  <p className="text-gray-700 leading-relaxed">{item.description}</p>
                </div>

                {/* Location & Time */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <h4 className="font-semibold flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      Lokasi
                    </h4>
                    <div className="text-sm text-gray-600">
                      <p>{item.location}</p>
                      {item.building && <p>Gedung: {item.building}</p>}
                      {item.room && <p>Ruangan: {item.room}</p>}
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="font-semibold flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      Waktu
                    </h4>
                    <div className="text-sm text-gray-600">
                      <p>{item.lostDate || item.foundDate}</p>
                      {item.lostTime || item.foundTime && (
                        <p>Pukul {item.lostTime || item.foundTime}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Additional Info */}
                {item.condition && (
                  <div>
                    <h4 className="font-semibold mb-2">Kondisi Barang</h4>
                    <p className="text-sm text-gray-600">{item.condition}</p>
                  </div>
                )}

                {item.storageLocation && (
                  <div>
                    <h4 className="font-semibold mb-2">Lokasi Penyimpanan</h4>
                    <p className="text-sm text-blue-600">{item.storageLocation}</p>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4 border-t">
                  <Button className="flex-1">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Hubungi Pelapor
                  </Button>
                  {item.type === 'found' && (
                    <Button variant="outline" className="flex-1">
                      Klaim Barang Ini
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* User Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Informasi Pelapor</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={item.user.avatar} />
                    <AvatarFallback>
                      {item.user.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-semibold">{item.user.name}</h4>
                    <p className="text-sm text-gray-500">{item.user.email}</p>
                  </div>
                </div>
                
                {item.user.faculty && (
                  <div className="text-sm text-gray-600">
                    <p><strong>Fakultas:</strong> {item.user.faculty}</p>
                    {item.user.department && (
                      <p><strong>Jurusan:</strong> {item.user.department}</p>
                    )}
                  </div>
                )}

                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Chat
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1">
                    <Eye className="h-4 w-4 mr-2" />
                    Profil
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Statistik</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Diposting</span>
                  <span className="text-sm font-medium">
                    {new Date(item.createdAt).toLocaleDateString('id-ID')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Dilihat</span>
                  <span className="text-sm font-medium">127 kali</span>
                </div>
                {item._count.claims > 0 && (
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Klaim</span>
                    <span className="text-sm font-medium">{item._count.claims}</span>
                  </div>
                )}
                {item._count.matches && item._count.matches > 0 && (
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Kemungkinan Cocok</span>
                    <span className="text-sm font-medium">{item._count.matches}</span>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Safety Tips */}
            <Card className="bg-blue-50 border-blue-200">
              <CardHeader>
                <CardTitle className="text-lg text-blue-900">💡 Tips Keamanan</CardTitle>
              </CardHeader>
              <CardContent className="text-blue-800 text-sm space-y-2">
                {item.type === 'lost' ? (
                  <>
                    <p>• Pastikan barang benar-benar milik Anda sebelum mengklaim</p>
                    <p>• Siapkan bukti kepemilikan yang valid</p>
                    <p>• Bertemu di tempat umum yang aman</p>
                    <p>• Jangan transfer uang sebelum menerima barang</p>
                  </>
                ) : (
                  <>
                    <p>• Verifikasi identitas pemilik dengan teliti</p>
                    <p>• Dokumentasikan proses penyerahan barang</p>
                    <p>• Gunakan tempat umum untuk bertemu</p>
                    <p>• Jangan meminta imbalan yang berlebihan</p>
                  </>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Image Modal */}
        {selectedImage && (
          <div 
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <div className="relative max-w-4xl max-h-full">
              <img
                src={selectedImage}
                alt="Enlarged view"
                className="max-w-full max-h-full object-contain rounded-lg"
              />
              <Button
                variant="ghost"
                className="absolute top-2 right-2 text-white hover:bg-white/20"
                onClick={() => setSelectedImage(null)}
              >
                ✕
              </Button>
            </div>
          </div>
        )}
      </div>
    </Layout>
  )
}