import { supabase } from '@/lib/supabase'
import { Property, PropertySearchParams } from '@/types/property.types'
import { normalizeImageUrls } from '@/lib/utils'
import { logger } from '@/lib/logger'

export async function getProperties(
  params: PropertySearchParams = {},
): Promise<{ data: Property[]; count: number }> {
  const { page = 1, limit = 12, filters = {}, sortBy = 'created_at_desc' } = params

  let query = supabase.from('properties').select('*', { count: 'exact' })

  // Apply filters
  if (filters.type) {
    query = query.eq('type', filters.type)
  }
  if (filters.status) {
    query = query.eq('status', filters.status)
  }
  if (filters.minPrice) {
    query = query.gte('price', filters.minPrice)
  }
  if (filters.maxPrice) {
    query = query.lte('price', filters.maxPrice)
  }
  if (filters.bedrooms) {
    query = query.eq('bedrooms', filters.bedrooms)
  }
  if (filters.bathrooms) {
    query = query.eq('bathrooms', filters.bathrooms)
  }
  if (filters.featured) {
    query = query.eq('featured', true)
  }
  if (filters.search) {
    query = query.or(
      `title.ilike.%${filters.search}%,description.ilike.%${filters.search}%,address.ilike.%${filters.search}%`,
    )
  }

  // Apply sorting
  if (sortBy === 'price_asc') {
    query = query.order('price', { ascending: true })
  } else if (sortBy === 'price_desc') {
    query = query.order('price', { ascending: false })
  } else {
    query = query.order('created_at', { ascending: false })
  }

  // Apply pagination
  const from = (page - 1) * limit
  const to = from + limit - 1
  query = query.range(from, to)

  const { data, error, count } = await query

  if (error) {
    logger.error('❌ Error al obtener propiedades:', error)
    throw error
  }

  logger.log('✅ Propiedades obtenidas:', {
    cantidad: data?.length || 0,
    total: count || 0,
    pagina: page,
    limite: limit,
  })

  // Normalizar las URLs de las imágenes de forma segura y asegurar que los campos booleanos estén definidos
  const normalizedData = (data as Property[] || []).map((property) => {
    try {
      return {
        ...property,
        images: normalizeImageUrls(property.images || []),
        // Asegurar que los campos booleanos tengan valores por defecto si son null
        balcon: property.balcon ?? false,
        garage: property.garage ?? false,
        patio: property.patio ?? false,
        patio_de_invierno: property.patio_de_invierno ?? false,
        living: property.living ?? false,
        antebano: property.antebano ?? false,
      }
    } catch (err) {
      logger.error('Error al normalizar imágenes de propiedad:', err, property)
      return {
        ...property,
        images: property.images || [],
        balcon: property.balcon ?? false,
        garage: property.garage ?? false,
        patio: property.patio ?? false,
        patio_de_invierno: property.patio_de_invierno ?? false,
        living: property.living ?? false,
        antebano: property.antebano ?? false,
      }
    }
  })

  return {
    data: normalizedData,
    count: count || 0,
  }
}

export async function getPropertyById(id: string): Promise<Property> {
  const { data, error } = await supabase
    .from('properties')
    .select('*')
    .eq('id', id)
    .single()

  if (error) throw error
  
  logger.log('📥 Propiedad obtenida de BD:', {
    id: data?.id,
    title: data?.title,
    balcon: data?.balcon,
    garage: data?.garage,
    patio: data?.patio,
    patio_de_invierno: data?.patio_de_invierno,
    living: data?.living,
    antebano: data?.antebano,
    pisos: data?.pisos,
    tipos: {
      balcon: typeof data?.balcon,
      garage: typeof data?.garage,
    }
  })
  
  // Normalizar las URLs de las imágenes y asegurar que los campos booleanos estén definidos
  const normalizedProperty = {
    ...(data as Property),
    images: normalizeImageUrls((data as Property).images || []),
    // Asegurar que los campos booleanos tengan valores por defecto si son null
    balcon: (data as Property).balcon ?? false,
    garage: (data as Property).garage ?? false,
    patio: (data as Property).patio ?? false,
    patio_de_invierno: (data as Property).patio_de_invierno ?? false,
    living: (data as Property).living ?? false,
    antebano: (data as Property).antebano ?? false,
  }
  
  logger.log('📥 Propiedad normalizada:', {
    id: normalizedProperty.id,
    balcon: normalizedProperty.balcon,
    garage: normalizedProperty.garage,
    patio: normalizedProperty.patio,
  })
  
  return normalizedProperty
}

export async function getFeaturedProperties(): Promise<Property[]> {
  const { data, error } = await supabase
    .from('properties')
    .select('*')
    .eq('featured', true)
    .eq('status', 'disponible')
    .order('created_at', { ascending: false })
    .limit(6)

  if (error) throw error
  
  // Normalizar las URLs de las imágenes y asegurar que los campos booleanos estén definidos
  return (data as Property[] || []).map((property) => ({
    ...property,
    images: normalizeImageUrls(property.images || []),
    // Asegurar que los campos booleanos tengan valores por defecto si son null
    balcon: property.balcon ?? false,
    garage: property.garage ?? false,
    patio: property.patio ?? false,
    patio_de_invierno: property.patio_de_invierno ?? false,
    living: property.living ?? false,
    antebano: property.antebano ?? false,
  }))
}

