import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { PropertyStatus } from '@/types/database.types'
import { supabase } from '@/lib/supabase'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Formatea el precio según el status de la propiedad:
 * - Si es "alquilado": muestra en pesos argentinos (ARS)
 * - Si es "disponible", "reservado" o "vendido": muestra en dólares (USD)
 */
export function formatPrice(price: number, status?: PropertyStatus): string {
  // Si el status es "alquilado", usar pesos argentinos
  if (status === 'alquilado') {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price)
  }
  
  // Para todos los demás casos (disponible, reservado, vendido), usar dólares
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price)
}

/**
 * Normaliza una URL de imagen de Supabase Storage.
 * Si la URL ya es una URL pública válida, la retorna.
 * Si es una ruta relativa, genera la URL pública.
 */
export function normalizeImageUrl(url: string): string {
  if (!url) return url
  
  // Si ya es una URL completa y válida, retornarla
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url
  }
  
  try {
    // Si es una ruta relativa, generar la URL pública
    // Extraer la ruta del archivo (puede venir como "properties/filename.jpg" o solo "filename.jpg")
    let filePath = url
    if (!filePath.startsWith('properties/')) {
      filePath = `properties/${filePath}`
    }
    
    const { data } = supabase.storage.from('property-images').getPublicUrl(filePath)
    return data?.publicUrl || url
  } catch (error) {
    console.error('Error al normalizar URL de imagen:', error)
    return url
  }
}

/**
 * Normaliza un array de URLs de imágenes
 */
export function normalizeImageUrls(urls: string[]): string[] {
  if (!urls || !Array.isArray(urls)) return []
  return urls.map(normalizeImageUrl).filter(Boolean)
}

