import { createClient } from './client'

// Nombres de los buckets
export const BUCKET_NAMES = {
  IMPRESIONES: 'impresiones-archivos',
  PRODUCTOS: 'productos-imagenes'
} as const

// Tipos de archivos permitidos
export const ALLOWED_FILE_TYPES = {
  IMPRESIONES: ['.pdf', '.doc', '.docx', '.jpg', '.jpeg', '.png', '.tiff', '.eps', '.ai'],
  PRODUCTOS: ['.jpg', '.jpeg']
} as const

// Tamaños máximos de archivo (en bytes)
export const MAX_FILE_SIZES = {
  IMPRESIONES: 50 * 1024 * 1024, // 50MB
  PRODUCTOS: 5 * 1024 * 1024 // 5MB
} as const

// Función para subir archivo de impresión
export async function uploadImpresionFile(
  file: File,
  fileName?: string
): Promise<{ url: string; path: string }> {
  const supabase = createClient()
  
  // Verificar que el usuario esté autenticado
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    throw new Error('Debes estar autenticado para subir archivos')
  }
  
  // Validar tipo de archivo
  const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase()
  if (!ALLOWED_FILE_TYPES.IMPRESIONES.includes(fileExtension as any)) {
    throw new Error(`Tipo de archivo no permitido. Tipos permitidos: ${ALLOWED_FILE_TYPES.IMPRESIONES.join(', ')}`)
  }

  // Validar tamaño
  if (file.size > MAX_FILE_SIZES.IMPRESIONES) {
    throw new Error(`Archivo demasiado grande. Tamaño máximo: ${MAX_FILE_SIZES.IMPRESIONES / (1024 * 1024)}MB`)
  }

  // Generar nombre único para el archivo
  const uniqueFileName = `${Date.now()}-${fileName || file.name}`
  const filePath = `${uniqueFileName}`

  const { data, error } = await supabase.storage
    .from(BUCKET_NAMES.IMPRESIONES)
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: false
    })

  if (error) {
    throw new Error(`Error al subir archivo: ${error.message}`)
  }

  // Obtener URL pública
  const { data: urlData } = supabase.storage
    .from(BUCKET_NAMES.IMPRESIONES)
    .getPublicUrl(filePath)

  return {
    url: urlData.publicUrl,
    path: filePath
  }
}

// Función para subir imagen de producto
export async function uploadProductoImage(
  file: File,
  fileName?: string
): Promise<{ url: string; path: string }> {
  const supabase = createClient()
  
  // Verificar que el usuario esté autenticado
  const { data: { user }, error: authError } = await supabase.auth.getUser()
  console.log('Auth check:', { user: user?.id, error: authError })
  
  if (!user) {
    throw new Error('Debes estar autenticado para subir archivos')
  }
  
  // Validar tipo de archivo
  const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase()
  if (!ALLOWED_FILE_TYPES.PRODUCTOS.includes(fileExtension as any)) {
    throw new Error(`Tipo de archivo no permitido. Tipos permitidos: ${ALLOWED_FILE_TYPES.PRODUCTOS.join(', ')}`)
  }

  // Validar tamaño
  if (file.size > MAX_FILE_SIZES.PRODUCTOS) {
    throw new Error(`Archivo demasiado grande. Tamaño máximo: ${MAX_FILE_SIZES.PRODUCTOS / (1024 * 1024)}MB`)
  }

  // Generar nombre único para el archivo
  const uniqueFileName = `${Date.now()}-${fileName || file.name}`
  const filePath = `${uniqueFileName}`

  console.log('Attempting upload:', { bucket: BUCKET_NAMES.PRODUCTOS, path: filePath })

  const { data, error } = await supabase.storage
    .from(BUCKET_NAMES.PRODUCTOS)
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: false
    })

  if (error) {
    console.error('Upload error:', error)
    throw new Error(`Error al subir imagen: ${error.message}`)
  }

  // Obtener URL pública
  const { data: urlData } = supabase.storage
    .from(BUCKET_NAMES.PRODUCTOS)
    .getPublicUrl(filePath)

  return {
    url: urlData.publicUrl,
    path: filePath
  }
}

// Función para eliminar archivo
export async function deleteFile(bucketName: string, filePath: string): Promise<void> {
  const supabase = createClient()
  
  const { error } = await supabase.storage
    .from(bucketName)
    .remove([filePath])

  if (error) {
    throw new Error(`Error al eliminar archivo: ${error.message}`)
  }
}

// Función para obtener URL pública de un archivo
export function getPublicUrl(bucketName: string, filePath: string): string {
  const supabase = createClient()
  
  const { data } = supabase.storage
    .from(bucketName)
    .getPublicUrl(filePath)

  return data.publicUrl
}

// Función para listar archivos de impresión
export async function listImpresionFiles(): Promise<Array<{ name: string; url: string; created_at: string }>> {
  const supabase = createClient()

  const { data, error } = await supabase.storage
    .from(BUCKET_NAMES.IMPRESIONES)
    .list('', {
      limit: 100,
      offset: 0,
      sortBy: { column: 'created_at', order: 'desc' }
    })

  if (error) {
    throw new Error(`Error al listar archivos: ${error.message}`)
  }

  // Convertir los archivos a un formato más útil
  const files = data.map(file => ({
    name: file.name,
    url: getPublicUrl(BUCKET_NAMES.IMPRESIONES, file.name),
    created_at: file.created_at || new Date().toISOString()
  }))

  return files
}

