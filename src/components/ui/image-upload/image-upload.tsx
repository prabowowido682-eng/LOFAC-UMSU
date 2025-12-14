'use client'

import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Upload, X, Camera, Image as ImageIcon, AlertCircle, CheckCircle } from 'lucide-react'

interface ImageUploadProps {
  value?: string
  onChange: (url: string) => void
  onRemove?: () => void
  disabled?: boolean
  className?: string
}

export function ImageUpload({ 
  value, 
  onChange, 
  onRemove, 
  disabled = false,
  className = "" 
}: ImageUploadProps) {
  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [error, setError] = useState<string | null>(null)

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    if (acceptedFiles.length === 0) return
    
    const file = acceptedFiles[0]
    
    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp']
    if (!allowedTypes.includes(file.type)) {
      setError('Hanya file JPEG, PNG, GIF, dan WebP yang diperbolehkan')
      return
    }
    
    // Validate file size (10MB)
    if (file.size > 10 * 1024 * 1024) {
      setError('Ukuran file maksimal 10MB')
      return
    }

    setError(null)
    setUploading(true)
    setUploadProgress(0)

    try {
      const formData = new FormData()
      formData.append('file', file)

      // Simulate progress
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval)
            return 90
          }
          return prev + 10
        })
      }, 100)

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      })

      clearInterval(progressInterval)
      setUploadProgress(100)

      const result = await response.json()

      if (result.success) {
        onChange(result.data.url)
        setTimeout(() => {
          setUploading(false)
          setUploadProgress(0)
        }, 500)
      } else {
        setError(result.error || 'Gagal mengupload foto')
        setUploading(false)
        setUploadProgress(0)
      }
    } catch (error) {
      setError('Gagal mengupload foto. Silakan coba lagi.')
      setUploading(false)
      setUploadProgress(0)
    }
  }, [onChange])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.webp']
    },
    multiple: false,
    disabled: disabled || uploading
  })

  const handleRemove = () => {
    onChange('')
    onRemove?.()
    setError(null)
  }

  return (
    <div className={`space-y-4 ${className}`}>
      {value ? (
        <div className="relative group">
          <div className="aspect-video w-full overflow-hidden rounded-lg border border-gray-200 bg-gray-50">
            <img
              src={value}
              alt="Uploaded image"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
            <Button
              type="button"
              variant="destructive"
              size="sm"
              onClick={handleRemove}
              disabled={disabled}
              className="m-2"
            >
              <X className="h-4 w-4 mr-2" />
              Hapus Foto
            </Button>
          </div>
        </div>
      ) : (
        <div
          {...getRootProps()}
          className={`
            border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors
            ${isDragActive 
              ? 'border-blue-400 bg-blue-50' 
              : 'border-gray-300 hover:border-gray-400 hover:bg-gray-50'
            }
            ${disabled || uploading ? 'cursor-not-allowed opacity-50' : ''}
          `}
        >
          <input {...getInputProps()} />
          
          {uploading ? (
            <div className="space-y-4">
              <div className="mx-auto w-12 h-12 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
              <div className="space-y-2">
                <p className="text-sm font-medium">Mengupload foto...</p>
                <Progress value={uploadProgress} className="w-full" />
                <p className="text-xs text-gray-500">{uploadProgress}%</p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {isDragActive ? (
                <>
                  <Upload className="mx-auto h-12 w-12 text-blue-600" />
                  <div>
                    <p className="text-lg font-medium text-blue-600">
                      Lepaskan file di sini
                    </p>
                    <p className="text-sm text-gray-500">
                      Foto akan segera diupload
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <div className="mx-auto w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                    {isDragActive ? (
                      <Upload className="h-6 w-6 text-blue-600" />
                    ) : (
                      <Camera className="h-6 w-6 text-gray-400" />
                    )}
                  </div>
                  <div>
                    <p className="text-lg font-medium text-gray-900">
                      Upload Foto Barang
                    </p>
                    <p className="text-sm text-gray-500 mb-4">
                      Drag & drop atau klik untuk memilih file
                    </p>
                    <Button type="button" variant="outline" disabled={disabled}>
                      <ImageIcon className="h-4 w-4 mr-2" />
                      Pilih Foto
                    </Button>
                  </div>
                  <div className="text-xs text-gray-400">
                    <p>Mendukung: JPEG, PNG, GIF, WebP</p>
                    <p>Maksimal: 10MB</p>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      )}

      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {value && !error && (
        <Alert className="border-green-200 bg-green-50">
          <CheckCircle className="h-4 w-4 text-green-600" />
          <AlertDescription className="text-green-800">
            Foto berhasil diupload!
          </AlertDescription>
        </Alert>
      )}
    </div>
  )
}