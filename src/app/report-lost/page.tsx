'use client'

import { useState } from 'react'
import { Layout } from '@/components/layout/layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Upload, Camera, MapPin, Clock, AlertCircle, CheckCircle } from 'lucide-react'
import { ImageUpload } from '@/components/ui/image-upload'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/auth-context'

export default function ReportLostPage() {
  const router = useRouter()
  const { user } = useAuth()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    location: '',
    building: '',
    room: '',
    lostDate: '',
    lostTime: '',
    image: ''
  })

  const categories = [
    { value: 'ELECTRONIC', label: 'Elektronik', icon: '📱' },
    { value: 'DOCUMENT', label: 'Dokumen', icon: '📄' },
    { value: 'WALLET', label: 'Dompet', icon: '👛' },
    { value: 'KEY', label: 'Kunci', icon: '🔑' },
    { value: 'CLOTHING', label: 'Pakaian', icon: '👕' },
    { value: 'BOOK', label: 'Buku', icon: '📚' },
    { value: 'ACCESSORY', label: 'Aksesoris', icon: '⌚' },
    { value: 'OTHER', label: 'Lainnya', icon: '📦' }
  ]

  const locations = [
    { value: 'fk', label: 'Fakultas Kedokteran' },
    { value: 'ft', label: 'Fakultas Teknik' },
    { value: 'fisip', label: 'Fakultas Ilmu Sosial dan Ilmu Politik' },
    { value: 'fh', label: 'Fakultas Hukum' },
    { value: 'fe', label: 'Fakultas Ekonomi' },
    { value: 'fkg', label: 'Fakultas Kedokteran Gigi' },
    { value: 'fpsik', label: 'Fakultas Psikologi' },
    { value: 'perpustakaan', label: 'Perpustakaan Pusat' },
    { value: 'gedung-pusat', label: 'Gedung Pusat' },
    { value: 'area-parkir', label: 'Area Parkir' },
    { value: 'kantin', label: 'Kantin' },
    { value: 'masjid', label: 'Masjid Kampus' },
    { value: 'lainnya', label: 'Lainnya' }
  ]

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleImageUpload = (url: string) => {
    setFormData(prev => ({ ...prev, image: url }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('idle')

    // Check if user is logged in
    if (!user) {
      setSubmitStatus('error')
      setError('Anda harus login untuk mengirim laporan. Silakan login terlebih dahulu.')
      setIsSubmitting(false)
      return
    }

    try {
      const response = await fetch('/api/lost-items', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId: user.id,
          title: formData.title,
          description: formData.description,
          category: formData.category,
          location: formData.location,
          building: formData.building || null,
          room: formData.room || null,
          lostDate: formData.lostDate,
          lostTime: formData.lostTime || null,
          image: formData.image || null,
          userName: user.name || user.fullName,
          userEmail: user.email,
          userNim: user.nim,
          userFaculty: user.faculty,
          userRole: user.role
        })
      })

      const result = await response.json()

      if (result.success) {
        setSubmitStatus('success')
        // Reset form
        setFormData({
          title: '',
          description: '',
          category: '',
          location: '',
          building: '',
          room: '',
          lostDate: '',
          lostTime: '',
          image: ''
        })
        
        // Redirect after 2 seconds
        setTimeout(() => {
          router.push('/')
        }, 2000)
      } else {
        setSubmitStatus('error')
        setError(result.error || 'Gagal mengirim laporan. Silakan coba lagi.')
      }
    } catch (error) {
      console.error('Error submitting report:', error)
      setSubmitStatus('error')
      setError('Terjadi kesalahan saat mengirim laporan. Silakan coba lagi.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Laporkan Barang Hilang
          </h1>
          <p className="text-gray-600">
            Isi form di bawah ini untuk melaporkan barang yang hilang di lingkungan kampus UMSU
          </p>
        </div>

        {submitStatus === 'success' && (
          <Alert className="mb-6 border-green-200 bg-green-50">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <AlertDescription className="text-green-800">
              Laporan barang hilang berhasil dibuat! Anda akan dialihkan ke halaman utama.
            </AlertDescription>
          </Alert>
        )}

        {submitStatus === 'error' && (
          <Alert className="mb-6 border-red-200 bg-red-50">
            <AlertCircle className="h-4 w-4 text-red-600" />
            <AlertDescription className="text-red-800">
              {error}
            </AlertDescription>
          </Alert>
        )}

        <Card>
          <CardHeader>
            <CardTitle>Detail Barang Hilang</CardTitle>
            <CardDescription>
              Berikan informasi yang lengkap dan akurat untuk mempercepat proses pencarian
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Informasi Dasar */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="title">Nama Barang *</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => handleInputChange('title', e.target.value)}
                    placeholder="Contoh: iPhone 13 Pro Max"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category">Kategori Barang *</Label>
                  <Select value={formData.category} onValueChange={(value) => handleInputChange('category', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih kategori" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category.value} value={category.value}>
                          <div className="flex items-center gap-2">
                            <span>{category.icon}</span>
                            <span>{category.label}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Deskripsi */}
              <div className="space-y-2">
                <Label htmlFor="description">Deskripsi Barang *</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder="Deskripsikan barang secara detail (warna, merek, ciri khas, dll)"
                  rows={4}
                  required
                />
              </div>

              {/* Lokasi */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="h-4 w-4 text-gray-500" />
                  <Label className="text-base font-medium">Lokasi Kehilangan</Label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="location">Lokasi Umum *</Label>
                    <Select value={formData.location} onValueChange={(value) => handleInputChange('location', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih lokasi" />
                      </SelectTrigger>
                      <SelectContent>
                        {locations.map((location) => (
                          <SelectItem key={location.value} value={location.value}>
                            {location.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="building">Gedung</Label>
                    <Input
                      id="building"
                      value={formData.building}
                      onChange={(e) => handleInputChange('building', e.target.value)}
                      placeholder="Contoh: Gedung A"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="room">Ruangan</Label>
                    <Input
                      id="room"
                      value={formData.room}
                      onChange={(e) => handleInputChange('room', e.target.value)}
                      placeholder="Contoh: Lab Komputer"
                    />
                  </div>
                </div>
              </div>

              {/* Waktu */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="h-4 w-4 text-gray-500" />
                  <Label className="text-base font-medium">Waktu Kehilangan</Label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="lostDate">Tanggal Kehilangan *</Label>
                    <Input
                      id="lostDate"
                      type="date"
                      value={formData.lostDate}
                      onChange={(e) => handleInputChange('lostDate', e.target.value)}
                      max={new Date().toISOString().split('T')[0]}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="lostTime">Perkiraan Waktu</Label>
                    <Input
                      id="lostTime"
                      type="time"
                      value={formData.lostTime}
                      onChange={(e) => handleInputChange('lostTime', e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Upload Foto */}
              <div className="space-y-2">
                <Label htmlFor="image">Foto Barang</Label>
                <ImageUpload
                  value={formData.image}
                  onChange={handleImageUpload}
                  disabled={isSubmitting}
                />
              </div>

              {/* Tips */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-medium text-blue-900 mb-2">💡 Tips Pelaporan:</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Berikan deskripsi yang detail dan spesifik</li>
                  <li>• Sertakan foto yang jelas dan berkualitas baik</li>
                  <li>• Sebutkan ciri khas yang membedakan barang Anda</li>
                  <li>• Periksa kembali informasi sebelum mengirim</li>
                </ul>
              </div>

              {/* Submit Button */}
              <div className="flex justify-end gap-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.back()}
                >
                  Batal
                </Button>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  {isSubmitting ? 'Mengirim...' : 'Kirim Laporan'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}