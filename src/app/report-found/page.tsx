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
import { Upload, Camera, MapPin, Clock, AlertCircle, CheckCircle, Package } from 'lucide-react'
import { ImageUpload } from '@/components/ui/image-upload'
import { useRouter } from 'next/navigation'

export default function ReportFoundPage() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    location: '',
    building: '',
    room: '',
    foundDate: '',
    foundTime: '',
    condition: '',
    storageLocation: '',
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

  const storageOptions = [
    { value: 'pos-satpam-fk', label: 'Pos Satpam Fakultas Kedokteran' },
    { value: 'pos-satpam-ft', label: 'Pos Satpam Fakultas Teknik' },
    { value: 'pos-satpam-fisip', label: 'Pos Satpam FISIP' },
    { value: 'pos-satpam-fh', label: 'Pos Satpam Fakultas Hukum' },
    { value: 'pos-satpam-fe', label: 'Pos Satpam Fakultas Ekonomi' },
    { value: 'pos-satpam-pusat', label: 'Pos Satpam Gedung Pusat' },
    { value: 'perpustakaan', label: 'Perpustakaan Pusat' },
    { value: 'kantin', label: 'Kantin' },
    { value: 'bersama-saya', label: 'Bersama Saya (akan diserahkan ke pemilik)' },
    { value: 'lainnya', label: 'Lainnya' }
  ]

  const conditions = [
    { value: 'baik', label: 'Baik' },
    { value: 'cukup-baik', label: 'Cukup Baik' },
    { value: 'rusak-ringan', label: 'Rusak Ringan' },
    { value: 'rusak-berat', label: 'Rusak Berat' }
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

    try {
      // Mock user ID - in real app, get from auth
      const userId = 'mock-user-id'

      const response = await fetch('/api/found-items', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId,
          title: formData.title,
          description: formData.description,
          category: formData.category,
          location: formData.location,
          building: formData.building || null,
          room: formData.room || null,
          foundDate: formData.foundDate,
          foundTime: formData.foundTime || null,
          image: formData.image || null,
          condition: formData.condition || null,
          storageLocation: formData.storageLocation || null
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
          foundDate: '',
          foundTime: '',
          condition: '',
          storageLocation: '',
          image: ''
        })
        
        // Redirect after 2 seconds
        setTimeout(() => {
          router.push('/')
        }, 2000)
      } else {
        setSubmitStatus('error')
      }
    } catch (error) {
      console.error('Error submitting report:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Laporkan Barang Ditemukan
          </h1>
          <p className="text-gray-600">
            Terima kasih telah menemukan barang! Laporkan barang yang Anda temukan untuk membantu pemiliknya menemukannya kembali.
          </p>
        </div>

        {submitStatus === 'success' && (
          <Alert className="mb-6 border-green-200 bg-green-50">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <AlertDescription className="text-green-800">
              Laporan barang ditemukan berhasil dibuat! Anda akan dialihkan ke halaman utama.
            </AlertDescription>
          </Alert>
        )}

        {submitStatus === 'error' && (
          <Alert className="mb-6 border-red-200 bg-red-50">
            <AlertCircle className="h-4 w-4 text-red-600" />
            <AlertDescription className="text-red-800">
              Terjadi kesalahan saat membuat laporan. Silakan coba lagi.
            </AlertDescription>
          </Alert>
        )}

        <Card>
          <CardHeader>
            <CardTitle>Detail Barang Ditemukan</CardTitle>
            <CardDescription>
              Berikan informasi yang lengkap untuk memudahkan pemilik mengenali barangnya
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
                    placeholder="Contoh: Laptop ASUS ROG"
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

              {/* Lokasi Penemuan */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="h-4 w-4 text-gray-500" />
                  <Label className="text-base font-medium">Lokasi Penemuan</Label>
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

              {/* Waktu Penemuan */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="h-4 w-4 text-gray-500" />
                  <Label className="text-base font-medium">Waktu Penemuan</Label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="foundDate">Tanggal Ditemukan *</Label>
                    <Input
                      id="foundDate"
                      type="date"
                      value={formData.foundDate}
                      onChange={(e) => handleInputChange('foundDate', e.target.value)}
                      max={new Date().toISOString().split('T')[0]}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="foundTime">Waktu Ditemukan</Label>
                    <Input
                      id="foundTime"
                      type="time"
                      value={formData.foundTime}
                      onChange={(e) => handleInputChange('foundTime', e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Kondisi Barang */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="condition">Kondisi Barang</Label>
                  <Select value={formData.condition} onValueChange={(value) => handleInputChange('condition', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih kondisi" />
                    </SelectTrigger>
                    <SelectContent>
                      {conditions.map((condition) => (
                        <SelectItem key={condition.value} value={condition.value}>
                          {condition.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="storageLocation">Lokasi Penyimpanan</Label>
                  <Select value={formData.storageLocation} onValueChange={(value) => handleInputChange('storageLocation', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih lokasi penyimpanan" />
                    </SelectTrigger>
                    <SelectContent>
                      {storageOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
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
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <h4 className="font-medium text-green-900 mb-2">🎉 Terima Kasih!</h4>
                <ul className="text-sm text-green-800 space-y-1">
                  <li>• Anda telah membantu seseorang menemukan barangnya</li>
                  <li>• Pastikan barang disimpan di tempat yang aman</li>
                  <li>• Sertakan foto yang jelas untuk memudahkan identifikasi</li>
                  <li>• Anda akan mendapat poin reputasi jika barang berhasil dikembalikan</li>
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
                  className="bg-green-600 hover:bg-green-700"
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