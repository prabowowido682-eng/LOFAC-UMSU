'use client'

import Link from 'next/link'
import { Layout } from '@/components/layout/layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  Search, 
  Plus, 
  Camera, 
  ArrowRight,
  AlertTriangle,
  CheckCircle,
  Package
} from 'lucide-react'

export default function ReportPage() {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Laporkan Barang
          </h1>
          <p className="text-lg text-gray-600 mb-2">
            Pilih jenis laporan yang ingin Anda buat
          </p>
          <p className="text-sm text-gray-500">
            Bantu civitas akademika UMSU menemukan kembali barang mereka
          </p>
        </div>

        {/* Report Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Report Lost Item */}
          <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
            <Link href="/report-lost">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-red-200 transition-colors">
                  <Search className="h-8 w-8 text-red-600" />
                </div>
                <CardTitle className="text-xl mb-2 group-hover:text-red-600 transition-colors">
                  Barang Hilang
                </CardTitle>
                <CardDescription className="text-gray-600">
                  Laporkan barang yang hilang di lingkungan kampus UMSU
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center pt-0">
                <div className="space-y-3">
                  <div className="flex items-center justify-center text-sm text-gray-500">
                    <AlertTriangle className="h-4 w-4 mr-2 text-red-500" />
                    Saya kehilangan barang
                  </div>
                  <Button className="w-full group-hover:bg-red-600 transition-colors">
                    <Plus className="h-4 w-4 mr-2" />
                    Laporkan Barang Hilang
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Link>
          </Card>

          {/* Report Found Item */}
          <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
            <Link href="/report-found">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-green-200 transition-colors">
                  <Package className="h-8 w-8 text-green-600" />
                </div>
                <CardTitle className="text-xl mb-2 group-hover:text-green-600 transition-colors">
                  Barang Ditemukan
                </CardTitle>
                <CardDescription className="text-gray-600">
                  Laporkan barang yang Anda temukan di lingkungan kampus
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center pt-0">
                <div className="space-y-3">
                  <div className="flex items-center justify-center text-sm text-gray-500">
                    <CheckCircle className="h-4 w-4 mr-2 text-green-500" />
                    Saya menemukan barang
                  </div>
                  <Button variant="outline" className="w-full border-green-600 text-green-600 hover:bg-green-600 hover:text-white transition-colors">
                    <Camera className="h-4 w-4 mr-2" />
                    Laporkan Barang Ditemukan
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Link>
          </Card>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="text-center">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-red-600 mb-2">156</div>
              <p className="text-sm text-gray-600">Barang Hilang Aktif</p>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-green-600 mb-2">89</div>
              <p className="text-sm text-gray-600">Barang Ditemukan</p>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-blue-600 mb-2">67</div>
              <p className="text-sm text-gray-600">Barang Dikembalikan</p>
            </CardContent>
          </Card>
        </div>

        {/* Help Section */}
        <Card className="bg-blue-50 border-blue-200">
          <CardHeader>
            <CardTitle className="text-blue-900">💡 Bantuan Pelaporan</CardTitle>
          </CardHeader>
          <CardContent className="text-blue-800">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3 text-blue-900">🔍 Tips untuk Barang Hilang:</h4>
                <ul className="space-y-2 text-sm">
                  <li>• Berikan deskripsi yang detail dan spesifik</li>
                  <li>• Sertakan foto yang jelas dan berkualitas baik</li>
                  <li>• Sebutkan ciri khas yang membedakan barang Anda</li>
                  <li>• Informasikan lokasi dan waktu kehilangan yang akurat</li>
                  <li>• Periksa kembali informasi sebelum mengirim</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3 text-blue-900">🎁 Tips untuk Barang Ditemukan:</h4>
                <ul className="space-y-2 text-sm">
                  <li>• Ambil foto dari berbagai sudut pandang</li>
                  <li>• Jangan memindahkan barang dari lokasi ditemukan</li>
                  <li>• Catat kondisi barang secara jujur</li>
                  <li>• Segera laporkan ke sistem</li>
                  <li>• Simpan di tempat aman jika mungkin</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact Support */}
        <Card>
          <CardHeader>
            <CardTitle>Butuh Bantuan?</CardTitle>
            <CardDescription>
              Tim kami siap membantu Anda dalam proses pelaporan
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="outline" className="flex-1">
                📧 Hubungi Support
              </Button>
              <Button variant="outline" className="flex-1">
                📖 Panduan Lengkap
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}