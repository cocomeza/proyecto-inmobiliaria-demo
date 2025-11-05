import { supabase } from '@/lib/supabase'
import { Property } from '@/types/property.types'
import { normalizeImageUrls } from '@/lib/utils'
import { logger } from '@/lib/logger'

export async function createProperty(data: Omit<Property, 'id' | 'created_at'>): Promise<Property> {
  const { data: property, error } = await supabase
    .from('properties')
    .insert(data)
    .select()
    .single()

  if (error) throw error
  
  // Normalizar las URLs de las imágenes
  return {
    ...(property as Property),
    images: normalizeImageUrls((property as Property).images || []),
  }
}

export async function updateProperty(
  id: string,
  data: Partial<Omit<Property, 'id' | 'created_at'>>,
): Promise<Property> {
  // Filtrar campos undefined pero mantener null, false, 0 y strings vacíos
  const cleanData = Object.entries(data).reduce((acc, [key, value]) => {
    // Incluir todos los valores excepto undefined
    // null, false, 0, y strings vacíos son valores válidos
    if (value !== undefined) {
      // Asegurar que los booleanos sean realmente booleanos
      if (key === 'balcon' || key === 'garage' || key === 'patio' || 
          key === 'patio_de_invierno' || key === 'living' || key === 'antebano' || key === 'featured') {
        acc[key] = Boolean(value)
      } else {
        acc[key] = value
      }
    }
    return acc
  }, {} as Record<string, any>)

  logger.log('📤 Datos a actualizar:', cleanData)
  logger.log('📤 ID de propiedad:', id)
  logger.log('📤 Tipos de datos:', Object.entries(cleanData).map(([k, v]) => `${k}: ${typeof v} = ${v}`))

  const { data: property, error } = await supabase
    .from('properties')
    .update(cleanData)
    .eq('id', id)
    .select()
    .single()

  if (error) {
    logger.error('❌ Error al actualizar propiedad:', error)
    logger.error('❌ Datos que causaron el error:', cleanData)
    logger.error('❌ Detalles completos del error:', {
      message: error.message,
      details: error.details,
      hint: error.hint,
      code: error.code,
      error: JSON.stringify(error, null, 2),
    })
    
    // Si el error es por columnas que no existen, dar un mensaje más claro
    if (error.message?.includes('column') || error.message?.includes('does not exist')) {
      throw new Error(
        `Error: Las columnas de características no existen en la base de datos. ` +
        `Por favor, ejecuta el script SQL 'add-property-features.sql' en Supabase primero. ` +
        `Error original: ${error.message}`
      )
    }
    
    throw new Error(`Error al actualizar propiedad: ${error.message}${error.hint ? ` (${error.hint})` : ''}`)
  }
  
  // Normalizar las URLs de las imágenes
  return {
    ...(property as Property),
    images: normalizeImageUrls((property as Property).images || []),
  }
}

export async function deleteProperty(id: string): Promise<void> {
  const { error } = await supabase.from('properties').delete().eq('id', id)

  if (error) throw error
}

export async function uploadPropertyImage(file: File): Promise<string> {
  // Verificar que el usuario esté autenticado
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    throw new Error('Debes estar autenticado para subir imágenes')
  }

  const fileExt = file.name.split('.').pop()
  const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 15)}.${fileExt}`
  const filePath = `properties/${fileName}`

  const { data: uploadData, error: uploadError } = await supabase.storage
    .from('property-images')
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: false,
    })

  if (uploadError) {
    logger.error('Error al subir imagen:', uploadError)
    throw new Error(
      uploadError.message || 
      'Error al subir la imagen. Verifica que el bucket existe y las políticas están configuradas correctamente.'
    )
  }

  // Usar la ruta del archivo subido si está disponible, sino usar la ruta original
  const actualFilePath = uploadData?.path || filePath

  // Obtener la URL pública de la imagen
  // Si el bucket no es público, getPublicUrl aún funciona si hay políticas de SELECT públicas
  const {
    data: { publicUrl },
  } = supabase.storage.from('property-images').getPublicUrl(actualFilePath)

  logger.log('URL de imagen generada:', publicUrl)
  logger.log('Ruta del archivo:', actualFilePath)
  
  // Verificar que la URL tiene el formato correcto
  if (!publicUrl || (!publicUrl.includes('supabase.co') && !publicUrl.includes('supabase'))) {
    logger.error('URL generada no válida:', publicUrl)
    throw new Error('Error al generar la URL de la imagen')
  }
  
  return publicUrl
}

export async function deletePropertyImage(url: string): Promise<void> {
  const filePath = url.split('/').pop()
  if (!filePath) return

  await supabase.storage.from('property-images').remove([`properties/${filePath}`])
}

