'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Checkbox } from '@/components/ui/checkbox'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useAuth } from '@/contexts/auth-context'
import {
  ArrowLeft,
  UserPlus,
  Eye,
  EyeOff,
  CheckCircle,
  Info,
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Building,
  BookOpen,
  Users
} from 'lucide-react'

export default function RegisterPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [agreedToTerms, setAgreedToTerms] = useState(false)
  
  const [formData, setFormData] = useState({
    nim: '',
    password: '',
    confirmPassword: '',
    fullName: '',
    phoneNumber: '',
    faculty: '',
    department: '',
    year: ''
  })

  const faculties = [
    'Fakultas Kedokteran',
    'Fakultas Ilmu Komputer',
    'Fakultas Teknik',
    'Fakultas Ekonomi dan Bisnis',
    'Fakultas Hukum',
    'Fakultas Ilmu Sosial dan Ilmu Politik',
    'Fakultas Keguruan dan Ilmu Pendidikan',
    'Fakultas Pertanian',
    'Fakultas Psikologi'
  ]

  const departments = {
    'Fakultas Kedokteran': ['Pendidikan Dokter', 'Profesi Dokter'],
    'Fakultas Ilmu Komputer': ['Teknik Informatika', 'Sistem Informasi'],
    'Fakultas Teknik': ['Teknik Sipil', 'Teknik Elektro', 'Teknik Mesin', 'Teknik Arsitektur'],
    'Fakultas Ekonomi dan Bisnis': ['Manajemen', 'Akuntansi', 'Ekonomi Pembangunan'],
    'Fakultas Hukum': ['Ilmu Hukum'],
    'Fakultas Ilmu Sosial dan Ilmu Politik': ['Ilmu Administrasi Negara', 'Ilmu Komunikasi'],
    'Fakultas Keguruan dan Ilmu Pendidikan': ['Pendidikan Bahasa Indonesia', 'Pendidikan Matematika'],
    'Fakultas Pertanian': ['Agroteknologi', 'Agribisnis'],
    'Fakultas Psikologi': ['Psikologi']
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')
    setSuccess('')

    // Validasi semua field required
    if (!formData.nim || !formData.password || !formData.confirmPassword || 
        !formData.fullName || !formData.faculty || !formData.department || !formData.year) {
      setError('Harap lengkapi semua field yang wajib diisi')
      setIsLoading(false)
      return
    }

    // Validasi
    if (formData.password !== formData.confirmPassword) {
      setError('Password dan konfirmasi password tidak cocok')
      setIsLoading(false)
      return
    }

    if (formData.password.length < 8) {
      setError('Password minimal 8 karakter')
      setIsLoading(false)
      return
    }

    if (!agreedToTerms) {
      setError('Anda harus menyetujui syarat dan ketentuan')
      setIsLoading(false)
      return
    }

    try {
      const result = await register({
        nim: formData.nim,
        password: formData.password,
        fullName: formData.fullName,
        phoneNumber: formData.phoneNumber,
        faculty: formData.faculty,
        department: formData.department,
        year: formData.year
      })
      
      if (result.success) {
        setSuccess('Registrasi berhasil! Mengalihkan ke halaman login...')
        setTimeout(() => {
          router.push('/login')
        }, 2000)
      } else {
        setError(result.error || 'Registrasi gagal. Silakan coba lagi.')
      }
    } catch (err) {
      setError('Terjadi kesalahan. Silakan coba lagi.')
    } finally {
      setIsLoading(false)
    }
  }

  const { register } = useAuth()

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900 mb-4">
            <ArrowLeft className="w-4 h-4 mr-1" />
            Kembali ke Beranda
          </Link>
          <div className="flex justify-center items-center gap-3 mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-green-600 to-green-700 rounded-2xl flex items-center justify-center shadow-lg">
              <UserPlus className="w-8 h-8 text-white" />
            </div>
            <div className="text-left">
              <h1 className="text-2xl font-bold text-gray-900">LOFAC UMSU</h1>
              <p className="text-sm text-gray-600">Lost and Found Campus</p>
            </div>
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Daftar Akun Baru</h2>
          <p className="text-gray-600 mt-2">Bergabung dengan sistem Lost and Found UMSU</p>
        </div>

        <Card className="shadow-xl border-0">
          <CardHeader>
            <CardTitle className="text-xl">Formulir Registrasi</CardTitle>
            <CardDescription>
              Lengkapi data diri Anda untuk membuat akun baru
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Data Akun */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <User className="w-5 h-5" />
                  Data Akun
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="nim">Nomor Induk Mahasiswa (NIM) *</Label>
                    <Input
                      id="nim"
                      type="text"
                      placeholder="2021001"
                      value={formData.nim}
                      onChange={(e) => handleInputChange('nim', e.target.value)}
                      required
                      disabled={isLoading}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="fullName">Nama Lengkap *</Label>
                    <Input
                      id="fullName"
                      type="text"
                      placeholder="Ahmad Rizki"
                      value={formData.fullName}
                      onChange={(e) => handleInputChange('fullName', e.target.value)}
                      required
                      disabled={isLoading}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="password">Password *</Label>
                    <div className="relative">
                      <Input
                        id="password"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Minimal 8 karakter"
                        value={formData.password}
                        onChange={(e) => handleInputChange('password', e.target.value)}
                        required
                        disabled={isLoading}
                        className="pr-10"
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                        onClick={() => setShowPassword(!showPassword)}
                        disabled={isLoading}
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">Konfirmasi Password *</Label>
                    <div className="relative">
                      <Input
                        id="confirmPassword"
                        type={showConfirmPassword ? 'text' : 'password'}
                        placeholder="Masukkan ulang password"
                        value={formData.confirmPassword}
                        onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                        required
                        disabled={isLoading}
                        className="pr-10"
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        disabled={isLoading}
                      >
                        {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phoneNumber">Nomor Telepon</Label>
                  <Input
                    id="phoneNumber"
                    type="tel"
                    placeholder="08123456789"
                    value={formData.phoneNumber}
                    onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
                    disabled={isLoading}
                  />
                </div>
              </div>

              {/* Data Akademik */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <BookOpen className="w-5 h-5" />
                  Data Akademik
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="faculty">Fakultas *</Label>
                    <Select
                      value={formData.faculty}
                      onValueChange={(value) => handleInputChange('faculty', value)}
                      disabled={isLoading}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih fakultas" />
                      </SelectTrigger>
                      <SelectContent>
                        {faculties.map((faculty) => (
                          <SelectItem key={faculty} value={faculty}>
                            {faculty}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="department">Program Studi *</Label>
                    <Select
                      value={formData.department}
                      onValueChange={(value) => handleInputChange('department', value)}
                      disabled={isLoading || !formData.faculty}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih program studi" />
                      </SelectTrigger>
                      <SelectContent>
                        {formData.faculty && departments[formData.faculty as keyof typeof departments]?.map((dept) => (
                          <SelectItem key={dept} value={dept}>
                            {dept}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="year">Angkatan *</Label>
                  <Select
                    value={formData.year}
                    onValueChange={(value) => handleInputChange('year', value)}
                    disabled={isLoading}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih angkatan" />
                    </SelectTrigger>
                    <SelectContent>
                      {Array.from({ length: 10 }, (_, i) => {
                        const year = new Date().getFullYear() - i
                        return (
                          <SelectItem key={year} value={year.toString()}>
                            {year}
                          </SelectItem>
                        )
                      })}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Error and Success Messages */}
              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {success && (
                <Alert className="border-green-200 bg-green-50 text-green-800">
                  <CheckCircle className="h-4 w-4" />
                  <AlertDescription>{success}</AlertDescription>
                </Alert>
              )}

              {/* Terms and Conditions */}
              <div className="flex items-start space-x-2">
                <Checkbox
                  id="terms"
                  checked={agreedToTerms}
                  onCheckedChange={(checked) => setAgreedToTerms(checked as boolean)}
                  disabled={isLoading}
                />
                <Label htmlFor="terms" className="text-sm text-gray-600 leading-relaxed">
                  Saya menyetujui{' '}
                  <Link href="/terms" className="text-blue-600 hover:text-blue-800 underline">
                    Syarat dan Ketentuan
                  </Link>
                  {' '}dan{' '}
                  <Link href="/privacy" className="text-blue-600 hover:text-blue-800 underline">
                    Kebijakan Privasi
                  </Link>
                  {' '}yang berlaku di platform LOFAC UMSU.
                </Label>
              </div>

              {/* Submit Button */}
              <Button 
                type="submit" 
                className="w-full" 
                size="lg"
                disabled={isLoading || !agreedToTerms}
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Mendaftar...
                  </>
                ) : (
                  <>
                    <UserPlus className="h-4 w-4 mr-2" />
                    Daftar Sekarang
                  </>
                )}
              </Button>
            </form>

            {/* Login Link */}
            <div className="text-center mt-6 text-sm text-gray-600">
              <p>Sudah punya akun?{' '}
                <Link href="/login" className="text-blue-600 hover:text-blue-800 font-medium">
                  Masuk di sini
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Features */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-lg p-4 shadow-sm border text-center">
            <User className="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <h3 className="font-medium text-gray-900">NIM Unik</h3>
            <p className="text-sm text-gray-600">Identitas mahasiswa yang valid</p>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-sm border text-center">
            <BookOpen className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <h3 className="font-medium text-gray-900">Data Lengkap</h3>
            <p className="text-sm text-gray-600">Fakultas dan program studi</p>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-sm border text-center">
            <CheckCircle className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <h3 className="font-medium text-gray-900">Verifikasi</h3>
            <p className="text-sm text-gray-600">Keamanan terjamin</p>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-sm border text-center">
            <Users className="w-8 h-8 text-orange-600 mx-auto mb-2" />
            <h3 className="font-medium text-gray-900">Komunitas</h3>
            <p className="text-sm text-gray-600">Bergabung dengan civitas akademika</p>
          </div>
        </div>
      </div>
    </div>
  )
}