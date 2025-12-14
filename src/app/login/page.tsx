'use client'

import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { useAuth } from '@/contexts/auth-context'
import {
  Lock,
  Eye,
  EyeOff,
  Users,
  ArrowLeft,
  CheckCircle,
  Info
} from 'lucide-react'

export default function LoginPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    nim: '',
    password: ''
  })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')
    setSuccess('')

    try {
      const result = await login(formData.nim, formData.password)
      
      if (result.success) {
        setSuccess('Login berhasil! Mengalihkan...')
        setTimeout(() => {
          const redirectTo = searchParams.get('redirect') || '/'
          router.push(redirectTo)
          router.refresh()
        }, 1000)
      } else {
        setError(result.error || 'Login gagal. Silakan coba lagi.')
      }
    } catch (err) {
      setError('Terjadi kesalahan. Silakan coba lagi.')
    } finally {
      setIsLoading(false)
    }
  }

  const { login } = useAuth()

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900 mb-4">
            <ArrowLeft className="w-4 h-4 mr-1" />
            Kembali ke Beranda
          </Link>
          <div className="flex justify-center items-center gap-3 mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center shadow-lg">
              <Users className="w-8 h-8 text-white" />
            </div>
            <div className="text-left">
              <h1 className="text-2xl font-bold text-gray-900">LOFAC UMSU</h1>
              <p className="text-sm text-gray-600">Lost and Found Campus</p>
            </div>
          </div>
          <p className="text-gray-600">Masuk ke akun Anda</p>
        </div>

        {/* Login Card */}
        <Card className="shadow-xl border-0">
          <CardHeader>
            <CardTitle className="text-xl text-center">Login Mahasiswa</CardTitle>
            <CardDescription className="text-center">
              Gunakan NIM mahasiswa untuk masuk
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="nim">Nomor Induk Mahasiswa (NIM)</Label>
                <Input
                  id="nim"
                  type="text"
                  placeholder="Masukkan NIM Anda"
                  value={formData.nim}
                  onChange={(e) => handleInputChange('nim', e.target.value)}
                  required
                  disabled={isLoading}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Masukkan password Anda"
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

              <Button 
                type="submit" 
                className="w-full" 
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Masuk...
                  </>
                ) : (
                  <>
                    <Lock className="h-4 w-4 mr-2" />
                    Masuk
                  </>
                )}
              </Button>
            </form>

            {/* Demo Account */}
            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-start gap-2">
                <Info className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-blue-800">
                  <p className="font-medium mb-1">Akun Demo:</p>
                  <p>NIM: <span className="font-mono bg-white px-1 rounded">2021001</span></p>
                  <p>Password: <span className="font-mono bg-white px-1 rounded">password</span></p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center mt-6 text-sm text-gray-600">
          <p>Belum punya akun?{' '}
            <Link href="/register" className="text-blue-600 hover:text-blue-800 font-medium">
              Daftar sekarang
            </Link>
          </p>
        </div>

        {/* Features */}
        <div className="mt-8 grid grid-cols-3 gap-4 text-center">
          <div className="bg-white rounded-lg p-3 shadow-sm border">
            <div className="text-blue-600 mb-1">
              <Users className="w-6 h-6 mx-auto" />
            </div>
            <p className="text-xs text-gray-600">Verifikasi NIM</p>
          </div>
          <div className="bg-white rounded-lg p-3 shadow-sm border">
            <div className="text-green-600 mb-1">
              <CheckCircle className="w-6 h-6 mx-auto" />
            </div>
            <p className="text-xs text-gray-600">Aman Terpercaya</p>
          </div>
          <div className="bg-white rounded-lg p-3 shadow-sm border">
            <div className="text-purple-600 mb-1">
              <Lock className="w-6 h-6 mx-auto" />
            </div>
            <p className="text-xs text-gray-600">Data Terlindungi</p>
          </div>
        </div>
      </div>
    </div>
  )
}