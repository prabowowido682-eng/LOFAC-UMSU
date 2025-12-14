'use client'

import { useState } from 'react'
import { useAuth } from '@/contexts/auth-context'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  BookOpen,
  Award,
  Settings,
  Shield,
  Bell,
  HelpCircle,
  LogOut,
  Camera,
  Edit2,
  Save,
  X
} from 'lucide-react'

export default function ProfilePage() {
  const { user, logout } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [editFormData, setEditFormData] = useState({
    fullName: user?.fullName || user?.name || '',
    phoneNumber: user?.phone || '',
    faculty: user?.faculty || '',
    department: user?.department || ''
  })

  const handleEditToggle = () => {
    if (isEditing) {
      // Reset form data
      setEditFormData({
        fullName: user?.fullName || user?.name || '',
        phoneNumber: user?.phone || '',
        faculty: user?.faculty || '',
        department: user?.department || ''
      })
    }
    setIsEditing(!isEditing)
  }

  const handleSave = () => {
    // In production, this would save to backend
    setIsEditing(false)
    // Show success message
    alert('Profil berhasil diperbarui!')
  }

  const getBadgeColor = (badge?: string) => {
    switch (badge) {
      case 'expert': return 'bg-purple-100 text-purple-800'
      case 'helper': return 'bg-blue-100 text-blue-800'
      case 'verified': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getRoleLabel = (role?: string) => {
    switch (role) {
      case 'STUDENT': return 'Mahasiswa'
      case 'LECTURER': return 'Dosen'
      case 'STAFF': return 'Staff'
      default: return role
    }
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center">
        <Card className="w-96">
          <CardContent className="p-6 text-center">
            <p className="text-gray-600 mb-4">Anda harus login untuk melihat profil</p>
            <Button asChild>
              <a href="/login">Login</a>
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Profil Saya</h1>
          <p className="text-gray-600 mt-2">Kelola informasi profil dan pengaturan akun Anda</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile Card */}
          <div className="lg:col-span-1">
            <Card className="shadow-lg">
              <CardHeader className="text-center">
                <div className="relative mx-auto">
                  <Avatar className="w-24 h-24 mx-auto">
                    <AvatarImage src={user.avatar} alt={user.fullName || user.name} />
                    <AvatarFallback className="text-2xl">
                      {(user.fullName || user.name).split(' ').map(n => n[0]).join('').toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <Button
                    size="sm"
                    variant="outline"
                    className="absolute bottom-0 right-0 rounded-full w-8 h-8 p-0"
                  >
                    <Camera className="w-4 h-4" />
                  </Button>
                </div>
                <CardTitle className="text-xl">{user.fullName || user.name}</CardTitle>
                <CardDescription>{user.nim}</CardDescription>
                <div className="flex justify-center gap-2 mt-2">
                  <Badge variant="secondary" className="text-xs">
                    {getRoleLabel(user.role)}
                  </Badge>
                  {user.badge && (
                    <Badge className={`text-xs ${getBadgeColor(user.badge)}`}>
                      {user.badge}
                    </Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-sm">
                    <Award className="w-4 h-4 text-yellow-600" />
                    <span className="font-medium">{user.reputation} poin reputasi</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <BookOpen className="w-4 h-4 text-blue-600" />
                    <span>{user.faculty}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <MapPin className="w-4 h-4 text-green-600" />
                    <span>{user.department}</span>
                  </div>
                </div>
                <Separator className="my-4" />
                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-start" size="sm">
                    <Settings className="w-4 h-4 mr-2" />
                    Pengaturan Akun
                  </Button>
                  <Button variant="outline" className="w-full justify-start" size="sm">
                    <Bell className="w-4 h-4 mr-2" />
                    Notifikasi
                  </Button>
                  <Button variant="outline" className="w-full justify-start" size="sm">
                    <HelpCircle className="w-4 h-4 mr-2" />
                    Bantuan
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full justify-start text-red-600 hover:text-red-700" 
                    size="sm"
                    onClick={logout}
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Keluar
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="profile" className="space-y-6">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="profile">Profil</TabsTrigger>
                <TabsTrigger value="activity">Aktivitas</TabsTrigger>
                <TabsTrigger value="achievements">Pencapaian</TabsTrigger>
              </TabsList>

              {/* Profile Tab */}
              <TabsContent value="profile">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                      <CardTitle>Informasi Pribadi</CardTitle>
                      <CardDescription>Perbarui informasi profil Anda</CardDescription>
                    </div>
                    <Button
                      variant={isEditing ? "default" : "outline"}
                      size="sm"
                      onClick={isEditing ? handleSave : handleEditToggle}
                    >
                      {isEditing ? (
                        <>
                          <Save className="w-4 h-4 mr-2" />
                          Simpan
                        </>
                      ) : (
                        <>
                          <Edit2 className="w-4 h-4 mr-2" />
                          Edit
                        </>
                      )}
                    </Button>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="nim">Nomor Induk Mahasiswa</Label>
                          <Input
                            id="nim"
                            value={user.nim}
                            disabled
                            className="bg-gray-50"
                          />
                        </div>
                        <div>
                          <Label htmlFor="fullName">Nama Lengkap</Label>
                          <Input
                            id="fullName"
                            value={isEditing ? editFormData.fullName : (user.fullName || user.name)}
                            onChange={(e) => setEditFormData(prev => ({ ...prev, fullName: e.target.value }))}
                            disabled={!isEditing}
                          />
                        </div>
                        <div>
                          <Label htmlFor="email">Email</Label>
                          <Input
                            id="email"
                            value={user.email || `${user.nim}@umsu.ac.id`}
                            disabled
                            className="bg-gray-50"
                          />
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="phoneNumber">Nomor Telepon</Label>
                          <Input
                            id="phoneNumber"
                            value={isEditing ? editFormData.phoneNumber : (user.phone || '')}
                            onChange={(e) => setEditFormData(prev => ({ ...prev, phoneNumber: e.target.value }))}
                            disabled={!isEditing}
                          />
                        </div>
                        <div>
                          <Label htmlFor="faculty">Fakultas</Label>
                          <Input
                            id="faculty"
                            value={isEditing ? editFormData.faculty : (user.faculty || '')}
                            onChange={(e) => setEditFormData(prev => ({ ...prev, faculty: e.target.value }))}
                            disabled={!isEditing}
                          />
                        </div>
                        <div>
                          <Label htmlFor="department">Program Studi</Label>
                          <Input
                            id="department"
                            value={isEditing ? editFormData.department : (user.department || '')}
                            onChange={(e) => setEditFormData(prev => ({ ...prev, department: e.target.value }))}
                            disabled={!isEditing}
                          />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Activity Tab */}
              <TabsContent value="activity">
                <Card>
                  <CardHeader>
                    <CardTitle>Aktivitas Terbaru</CardTitle>
                    <CardDescription>Riwayat aktivitas Anda di LOFAC UMSU</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {/* Sample activity items */}
                      <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                        <div className="flex-1">
                          <p className="font-medium">Melaporkan barang hilang</p>
                          <p className="text-sm text-gray-600">Dompet - Fakultas Ilmu Komputer</p>
                          <p className="text-xs text-gray-500">2 jam yang lalu</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                        <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
                        <div className="flex-1">
                          <p className="font-medium">Menemukan barang</p>
                          <p className="text-sm text-gray-600">Flashdisk - Perpustakaan Pusat</p>
                          <p className="text-xs text-gray-500">1 hari yang lalu</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                        <div className="w-2 h-2 bg-purple-600 rounded-full mt-2"></div>
                        <div className="flex-1">
                          <p className="font-medium">Mengklaim barang</p>
                          <p className="text-sm text-gray-600">Kunci - Gedung Rektorat</p>
                          <p className="text-xs text-gray-500">3 hari yang lalu</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Achievements Tab */}
              <TabsContent value="achievements">
                <Card>
                  <CardHeader>
                    <CardTitle>Pencapaian & Badge</CardTitle>
                    <CardDescription>Badge dan pencapaian yang telah Anda raih</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {/* Current Badge */}
                      <div>
                        <h3 className="font-medium mb-3">Badge Saat Ini</h3>
                        <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-lg border border-blue-200">
                          <Shield className="w-8 h-8 text-blue-600" />
                          <div>
                            <p className="font-medium">{user.badge || 'Belum ada badge'}</p>
                            <p className="text-sm text-gray-600">Badge ini menunjukkan kontribusi Anda</p>
                          </div>
                        </div>
                      </div>

                      {/* Stats */}
                      <div>
                        <h3 className="font-medium mb-3">Statistik</h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          <div className="text-center p-4 bg-gray-50 rounded-lg">
                            <p className="text-2xl font-bold text-blue-600">5</p>
                            <p className="text-sm text-gray-600">Barang Dilaporkan</p>
                          </div>
                          <div className="text-center p-4 bg-gray-50 rounded-lg">
                            <p className="text-2xl font-bold text-green-600">3</p>
                            <p className="text-sm text-gray-600">Barang Ditemukan</p>
                          </div>
                          <div className="text-center p-4 bg-gray-50 rounded-lg">
                            <p className="text-2xl font-bold text-purple-600">2</p>
                            <p className="text-sm text-gray-600">Barang Diklaim</p>
                          </div>
                          <div className="text-center p-4 bg-gray-50 rounded-lg">
                            <p className="text-2xl font-bold text-yellow-600">{user.reputation}</p>
                            <p className="text-sm text-gray-600">Poin Reputasi</p>
                          </div>
                        </div>
                      </div>

                      {/* Available Badges */}
                      <div>
                        <h3 className="font-medium mb-3">Badge Tersedia</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="p-4 border rounded-lg opacity-50">
                            <div className="flex items-center gap-2 mb-2">
                              <Award className="w-5 h-5 text-gray-400" />
                              <span className="font-medium">Helper</span>
                            </div>
                            <p className="text-sm text-gray-600">Bantu 10 orang menemukan barang</p>
                          </div>
                          <div className="p-4 border rounded-lg opacity-50">
                            <div className="flex items-center gap-2 mb-2">
                              <Award className="w-5 h-5 text-gray-400" />
                              <span className="font-medium">Expert</span>
                            </div>
                            <p className="text-sm text-gray-600">Dapatkan 500 poin reputasi</p>
                          </div>
                          <div className="p-4 border rounded-lg opacity-50">
                            <div className="flex items-center gap-2 mb-2">
                              <Award className="w-5 h-5 text-gray-400" />
                              <span className="font-medium">Verified</span>
                            </div>
                            <p className="text-sm text-gray-600">Akun terverifikasi oleh admin</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}