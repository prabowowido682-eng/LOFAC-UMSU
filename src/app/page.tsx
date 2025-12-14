'use client'

import { useState, useEffect } from 'react'
import { Layout } from '@/components/layout/layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  Search, 
  Plus, 
  MapPin, 
  Clock, 
  Eye, 
  MessageCircle, 
  TrendingUp,
  Users,
  CheckCircle,
  AlertCircle,
  Camera,
  Smartphone,
  FileText,
  Key,
  Wallet,
  Shirt,
  BookOpen,
  MoreHorizontal,
  Package
} from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/auth-context'

interface Item {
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
    avatar: string
  }
  _count: {
    claims: number
    matches?: number
  }
}

interface Stats {
  totalLost: number
  totalFound: number
  totalActiveUsers: number
}

export default function Home() {
  const router = useRouter()
  const { user } = useAuth()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedLocation, setSelectedLocation] = useState('all')
  const [activeTab, setActiveTab] = useState('all')
  const [items, setItems] = useState<Item[]>([])
  const [stats, setStats] = useState<Stats>({
    totalLost: 0,
    totalFound: 0,
    totalActiveUsers: 0
  })
  const [loading, setLoading] = useState(true)

  // Fetch data from API
  const fetchData = async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams({
        type: activeTab === 'lost' ? 'lost' : activeTab === 'found' ? 'found' : 'all',
        ...(selectedCategory !== 'all' && { category: selectedCategory }),
        ...(searchQuery && { search: searchQuery })
      })

      const response = await fetch(`/api/items?${params}`)
      const result = await response.json()

      if (result.success) {
        setItems(result.data.items)
        setStats(result.data.stats)
      }
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [activeTab, selectedCategory, searchQuery])

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'ELECTRONIC':
        return <Smartphone className="h-4 w-4" />
      case 'DOCUMENT':
        return <FileText className="h-4 w-4" />
      case 'KEY':
        return <Key className="h-4 w-4" />
      case 'WALLET':
        return <Wallet className="h-4 w-4" />
      case 'CLOTHING':
        return <Shirt className="h-4 w-4" />
      case 'BOOK':
        return <BookOpen className="h-4 w-4" />
      default:
        return <MoreHorizontal className="h-4 w-4" />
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

  const filteredItems = items.filter(item => {
    if (activeTab === 'all') return true
    return item.type === activeTab
  })

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 mb-8 text-white">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold mb-4">
              Temukan Kembali Barang Hilang Anda di Kampus UMSU
            </h1>
            <p className="text-xl mb-6 text-blue-100">
              Sistem terpadu untuk melaporkan dan menemukan barang hilang atau ditemukan di lingkungan Universitas Muhammadiyah Sumatera Utara.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-white text-blue-600 hover:bg-blue-50"
                onClick={() => user ? router.push('/report-lost') : router.push('/login')}
              >
                <Plus className="h-4 w-4 mr-2" />
                Laporkan Barang Hilang
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-white text-white hover:bg-white hover:text-blue-600"
                onClick={() => user ? router.push('/report-found') : router.push('/login')}
              >
                <Camera className="h-4 w-4 mr-2" />
                Laporkan Barang Ditemukan
              </Button>
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Barang Hilang</CardTitle>
              <AlertCircle className="h-4 w-4 text-red-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalLost}</div>
              <p className="text-xs text-muted-foreground">
                Aktif saat ini
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Barang Ditemukan</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalFound}</div>
              <p className="text-xs text-muted-foreground">
                Menunggu pemilik
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Tingkat Pengembalian</CardTitle>
              <TrendingUp className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {stats.totalFound > 0 ? Math.round((stats.totalFound / (stats.totalLost + stats.totalFound)) * 100) : 0}%
              </div>
              <p className="text-xs text-muted-foreground">
                Estimasi keberhasilan
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pengguna Aktif</CardTitle>
              <Users className="h-4 w-4 text-purple-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalActiveUsers}</div>
              <p className="text-xs text-muted-foreground">
                Civitas akademika UMSU
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filter */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Cari Barang</CardTitle>
            <CardDescription>
              Temukan barang hilang atau ditemukan dengan cepat
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Cari berdasarkan nama barang..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Kategori" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Kategori</SelectItem>
                  <SelectItem value="ELECTRONIC">Elektronik</SelectItem>
                  <SelectItem value="DOCUMENT">Dokumen</SelectItem>
                  <SelectItem value="WALLET">Dompet</SelectItem>
                  <SelectItem value="KEY">Kunci</SelectItem>
                  <SelectItem value="CLOTHING">Pakaian</SelectItem>
                  <SelectItem value="BOOK">Buku</SelectItem>
                  <SelectItem value="OTHER">Lainnya</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Timeline/Feed */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="all">Semua</TabsTrigger>
            <TabsTrigger value="lost">Barang Hilang</TabsTrigger>
            <TabsTrigger value="found">Barang Ditemukan</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="space-y-6">
            {loading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                <p className="text-gray-500 mt-2">Memuat data...</p>
              </div>
            ) : filteredItems.length === 0 ? (
              <Card>
                <CardContent className="p-8 text-center">
                  <div className="text-gray-400 mb-2">
                    <Search className="h-12 w-12 mx-auto" />
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Tidak ada barang ditemukan
                  </h3>
                  <p className="text-gray-500">
                    Coba ubah filter atau kata kunci pencarian Anda
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-6">
                {filteredItems.map((item) => (
                  <Card key={item.id} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row gap-6">
                        {/* Image */}
                        <div className="w-full md:w-48 h-32 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                          {item.image ? (
                            <img
                              src={item.image}
                              alt={item.title}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-gray-400">
                              <Package className="h-8 w-8" />
                            </div>
                          )}
                        </div>

                        {/* Content */}
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h3 className="text-lg font-semibold mb-1">{item.title}</h3>
                              <div className="flex items-center gap-2 mb-2">
                                {getCategoryIcon(item.category)}
                                <Badge variant="outline" className="text-xs">
                                  {item.category}
                                </Badge>
                                <Badge className={getStatusColor(item.status)}>
                                  {getStatusText(item.status)}
                                </Badge>
                                {item.condition && (
                                  <Badge variant="secondary" className="text-xs">
                                    Kondisi: {item.condition}
                                  </Badge>
                                )}
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <MessageCircle className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>

                          <p className="text-gray-600 mb-3">{item.description}</p>

                          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                            <div className="flex items-center gap-1">
                              <MapPin className="h-4 w-4" />
                              <span>{item.location}</span>
                              {item.building && <span> - {item.building}</span>}
                              {item.room && <span> - {item.room}</span>}
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              <span>
                                {item.lostDate || item.foundDate} {item.lostTime || item.foundTime}
                              </span>
                            </div>
                          </div>

                          {item.storageLocation && (
                            <div className="mt-2 text-sm text-blue-600">
                              <strong>Disimpan di:</strong> {item.storageLocation}
                            </div>
                          )}

                          <div className="flex items-center justify-between mt-4 pt-4 border-t">
                            <div className="flex items-center gap-2">
                              <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                                <span className="text-xs font-medium">
                                  {item.user.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                                </span>
                              </div>
                              <span className="text-sm font-medium">{item.user.name}</span>
                            </div>
                            <div className="flex items-center gap-4 text-sm text-gray-500">
                              {item._count.claims > 0 && (
                                <span>{item._count.claims} klaim</span>
                              )}
                              {item._count.matches && item._count.matches > 0 && (
                                <span>{item._count.matches} kemungkinan cocok</span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  )
}