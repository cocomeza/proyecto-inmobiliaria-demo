import { PropertyType, PropertyStatus } from './database.types'

export interface Property {
  id: string
  title: string
  description: string
  price: number
  type: PropertyType
  status: PropertyStatus
  address: string
  bedrooms: number | null
  bathrooms: number | null
  images: string[]
  featured: boolean
  balcon: boolean | null
  garage: boolean | null
  patio: boolean | null
  patio_de_invierno: boolean | null
  living: boolean | null
  antebano: boolean | null
  pisos: number | null
  created_at: string
}

export interface PropertyFilters {
  type?: PropertyType
  status?: PropertyStatus
  minPrice?: number
  maxPrice?: number
  bedrooms?: number
  bathrooms?: number
  search?: string
  featured?: boolean
}

export interface PropertySearchParams {
  page?: number
  limit?: number
  filters?: PropertyFilters
  sortBy?: 'price_asc' | 'price_desc' | 'created_at_desc'
}

