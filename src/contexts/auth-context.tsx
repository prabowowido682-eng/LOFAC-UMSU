'use client'

import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { useRouter } from 'next/navigation'

// Mock user database - In production, this would be real API calls
const mockUsers = [
  {
    id: '1',
    email: '2021001@umsu.ac.id',
    nim: '2021001',
    name: 'Ahmad Rizki',
    fullName: 'Ahmad Rizki',
    phoneNumber: '08123456789',
    faculty: 'Fakultas Ilmu Komputer',
    department: 'Teknik Informatika',
    year: '2021',
    role: 'STUDENT',
    reputation: 150,
    badge: 'helper',
    avatar: '/avatars/default.jpg',
    isActive: true,
    password: 'password' // In production, this would be hashed
  },
  {
    id: '2',
    email: '2021002@umsu.ac.id',
    nim: '2021002',
    name: 'Siti Nurhaliza',
    fullName: 'Siti Nurhaliza',
    phoneNumber: '08234567890',
    faculty: 'Fakultas Ekonomi dan Bisnis',
    department: 'Manajemen',
    year: '2021',
    role: 'STUDENT',
    reputation: 89,
    avatar: '/avatars/default.jpg',
    isActive: true,
    password: 'password'
  },
  {
    id: '3',
    email: 'budi.santoso@umsu.ac.id',
    nim: '2020001',
    name: 'Dr. Budi Santoso, S.Kom., M.Kom.',
    fullName: 'Dr. Budi Santoso, S.Kom., M.Kom.',
    phoneNumber: '08345678901',
    faculty: 'Fakultas Ilmu Komputer',
    department: 'Teknik Informatika',
    year: '2015',
    role: 'LECTURER',
    reputation: 500,
    badge: 'expert',
    avatar: '/avatars/default.jpg',
    isActive: true,
    password: 'password'
  },
  {
    id: '4',
    email: 'rina.wijaya@umsu.ac.id',
    nim: '2019001',
    name: 'Rina Wijaya',
    fullName: 'Rina Wijaya',
    phoneNumber: '08456789012',
    faculty: 'Fakultas Teknik',
    department: 'Teknik Sipil',
    year: '2019',
    role: 'STAFF',
    reputation: 200,
    badge: 'verified',
    avatar: '/avatars/default.jpg',
    isActive: true,
    password: 'password'
  }
]

interface User {
  id: string
  email?: string
  nim: string
  name?: string
  fullName?: string
  phone?: string
  faculty?: string
  department?: string
  role: string
  reputation: number
  badge?: string
  avatar?: string
  isActive: boolean
}

interface AuthContextType {
  user: User | null
  login: (nim: string, password: string) => Promise<{ success: boolean; error?: string }>
  register: (userData: {
    nim: string
    password: string
    fullName: string
    phoneNumber?: string
    faculty: string
    department: string
    year: string
  }) => Promise<{ success: boolean; error?: string }>
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

interface AuthProviderProps {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // Check for existing session on mount
    const storedUser = localStorage.getItem('lof_user')
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser)
        setUser(parsedUser)
      } catch (error) {
        console.error('Error parsing stored user:', error)
        localStorage.removeItem('lof_user')
      }
    }
    setIsLoading(false)
  }, [])

  const login = async (nim: string, password: string): Promise<{ success: boolean; error?: string }> => {
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000))

      // Find user by NIM
      const foundUser = mockUsers.find(u => u.nim === nim && u.password === password)

      if (!foundUser) {
        return { success: false, error: 'NIM atau password salah' }
      }

      if (!foundUser.isActive) {
        return { success: false, error: 'Akun Anda tidak aktif' }
      }

      // Set user session
      const userSession = {
        id: foundUser.id,
        email: foundUser.email,
        nim: foundUser.nim,
        name: foundUser.name,
        fullName: foundUser.fullName,
        phone: foundUser.phoneNumber,
        faculty: foundUser.faculty,
        department: foundUser.department,
        role: foundUser.role,
        reputation: foundUser.reputation,
        badge: foundUser.badge,
        avatar: foundUser.avatar,
        isActive: foundUser.isActive
      }

      setUser(userSession)
      localStorage.setItem('lof_user', JSON.stringify(userSession))

      return { success: true }
    } catch (error) {
      console.error('Login error:', error)
      return { success: false, error: 'Terjadi kesalahan saat login' }
    }
  }

  const register = async (userData: {
    nim: string
    password: string
    fullName: string
    phoneNumber?: string
    faculty: string
    department: string
    year: string
  }): Promise<{ success: boolean; error?: string }> => {
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000))

      // Check if NIM already exists
      const existingUser = mockUsers.find(u => u.nim === userData.nim)
      if (existingUser) {
        return { success: false, error: 'NIM sudah terdaftar' }
      }

      // Create new user
      const newUser = {
        id: (mockUsers.length + 1).toString(),
        email: `${userData.nim}@umsu.ac.id`,
        nim: userData.nim,
        name: userData.fullName,
        fullName: userData.fullName,
        phoneNumber: userData.phoneNumber,
        faculty: userData.faculty,
        department: userData.department,
        year: userData.year,
        role: 'STUDENT',
        reputation: 0,
        avatar: '/avatars/default.jpg',
        isActive: true,
        password: userData.password // In production, this would be hashed
      }

      // Add to mock database
      mockUsers.push(newUser)

      // Auto-login after registration
      const userSession = {
        id: newUser.id,
        email: newUser.email,
        nim: newUser.nim,
        name: newUser.name,
        fullName: newUser.fullName,
        phone: newUser.phoneNumber,
        faculty: newUser.faculty,
        department: newUser.department,
        role: newUser.role,
        reputation: newUser.reputation,
        avatar: newUser.avatar,
        isActive: newUser.isActive
      }

      setUser(userSession)
      localStorage.setItem('lof_user', JSON.stringify(userSession))

      return { success: true }
    } catch (error) {
      console.error('Registration error:', error)
      return { success: false, error: 'Terjadi kesalahan saat registrasi' }
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('lof_user')
    router.push('/')
  }

  const value = {
    user,
    login,
    register,
    logout,
    isLoading
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}