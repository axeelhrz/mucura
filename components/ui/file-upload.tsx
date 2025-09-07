'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { uploadImpresionFile, uploadProductoImage, BUCKET_NAMES } from '@/utils/supabase/storage'
import { Loader2, Upload, X } from 'lucide-react'

interface FileUploadProps {
  type: 'impresion' | 'producto'
  onFileSelect: (file: File) => void
  onRemove?: () => void
  className?: string
  selectedFile?: File | null
}

export function FileUpload({ type, onFileSelect, onRemove, className, selectedFile }: FileUploadProps) {
  const [isUploading, setIsUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    setError(null)

    // Validaciones básicas
    const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase()
    const allowedTypes = type === 'impresion' 
      ? ['.pdf', '.doc', '.docx', '.jpg', '.jpeg', '.png', '.tiff', '.eps', '.ai']
      : ['.jpg', '.jpeg']
    
    if (!allowedTypes.includes(fileExtension)) {
      setError(`Tipo de archivo no permitido. Tipos permitidos: ${allowedTypes.join(', ')}`)
      return
    }

    const maxSize = type === 'impresion' ? 50 * 1024 * 1024 : 5 * 1024 * 1024
    if (file.size > maxSize) {
      setError(`Archivo demasiado grande. Tamaño máximo: ${maxSize / (1024 * 1024)}MB`)
      return
    }

    // Solo pasar el archivo al componente padre, no subir a Supabase
    onFileSelect(file)
  }

  const handleRemove = () => {
    setError(null)
    onRemove?.()
  }

  const title = type === 'impresion' ? 'Archivo de Impresión' : 'Imagen de Producto'

  return (
    <div className={`space-y-4 ${className}`}>
      <div>
        <Label htmlFor={`file-upload-${type}`}>{title}</Label>
        {error && (
          <p className="text-sm text-red-500 mt-1">{error}</p>
        )}
      </div>

      {!selectedFile ? (
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
          <Input
            id={`file-upload-${type}`}
            type="file"
            onChange={handleFileChange}
            disabled={isUploading}
            className="hidden"
            accept={type === 'impresion' 
              ? '.pdf,.doc,.docx,.jpg,.jpeg,.png,.tiff,.eps,.ai'
              : '.jpg,.jpeg'
            }
          />
          <label
            htmlFor={`file-upload-${type}`}
            className="cursor-pointer flex flex-col items-center space-y-2"
          >
            {isUploading ? (
              <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
            ) : (
              <Upload className="h-8 w-8 text-gray-400" />
            )}
            <div className="text-sm text-gray-600">
              {isUploading ? 'Subiendo archivo...' : 'Haz clic para seleccionar archivo'}
            </div>
            <div className="text-xs text-gray-500">
              {type === 'impresion' 
                ? 'PDF, DOC, DOCX, JPG, PNG, TIFF, EPS, AI (máx. 50MB)'
                : 'JPG, JPEG (máx. 5MB)'
              }
            </div>
          </label>
        </div>
      ) : (
        <div className="flex items-center justify-between p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
              <Upload className="h-4 w-4 text-blue-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-blue-800">{selectedFile.name}</p>
              <p className="text-xs text-blue-600">Archivo seleccionado (se subirá al enviar el formulario)</p>
            </div>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleRemove}
            className="text-red-500 hover:text-red-700"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      )}
    </div>
  )
}

// Función para subir archivo cuando se envía el formulario
export async function uploadFileOnSubmit(
  file: File, 
  type: 'impresion' | 'producto'
): Promise<{ url: string; path: string; name: string }> {
  let result
  if (type === 'impresion') {
    result = await uploadImpresionFile(file)
  } else {
    result = await uploadProductoImage(file)
  }

  return {
    url: result.url,
    path: result.path,
    name: file.name
  }
}

// Componente para múltiples archivos de impresión
interface MultipleFileUploadProps {
  onFilesChange: (files: Array<{ url: string; path: string; name: string; copias?: number }>) => void
  className?: string
}

export function MultipleImpresionUpload({ onFilesChange, className }: MultipleFileUploadProps) {
  const [files, setFiles] = useState<Array<{ url: string; path: string; name: string; copias?: number }>>([])

  const handleFileUpload = (fileInfo: { url: string; path: string; name: string }) => {
    const newFiles = [...files, { ...fileInfo, copias: 1 }]
    setFiles(newFiles)
    onFilesChange(newFiles)
  }

  const handleFileSelect = async (file: File) => {
    // Simular subida del archivo y crear la información del archivo
    const fileInfo = {
      url: URL.createObjectURL(file),
      path: `temp/${file.name}`,
      name: file.name
    }
    handleFileUpload(fileInfo)
  }

  const handleRemoveFile = (index: number) => {
    const newFiles = files.filter((_, i) => i !== index)
    setFiles(newFiles)
    onFilesChange(newFiles)
  }

  const handleCopiasChange = (index: number, copias: number) => {
    const newFiles = files.map((file, i) => 
      i === index ? { ...file, copias } : file
    )
    setFiles(newFiles)
    onFilesChange(newFiles)
  }

  return (
    <div className={`space-y-4 ${className}`}>
      <Label>Archivos de Impresión</Label>
      
      {files.map((file, index) => (
        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 border rounded-lg">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
              <Upload className="h-4 w-4 text-blue-600" />
            </div>
            <div>
              <p className="text-sm font-medium">{file.name}</p>
              <div className="flex items-center space-x-2">
                <Label htmlFor={`copias-${index}`} className="text-xs">Copias:</Label>
                <Input
                  id={`copias-${index}`}
                  type="number"
                  min="1"
                  value={file.copias || 1}
                  onChange={(e) => handleCopiasChange(index, parseInt(e.target.value) || 1)}
                  className="w-16 h-6 text-xs"
                />
              </div>
            </div>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => handleRemoveFile(index)}
            className="text-red-500 hover:text-red-700"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      ))}

      <FileUpload
        type="impresion"
        onFileSelect={handleFileSelect}
        className="mt-4"
      />
    </div>
  )
}
