export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type PropertyType = 'casa' | 'apartamento' | 'terreno' | 'local'
export type PropertyStatus = 'disponible' | 'reservado' | 'vendido' | 'alquilado'

export interface Database {
  public: {
    Tables: {
      properties: {
        Row: {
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
        Insert: {
          id?: string
          title: string
          description: string
          price: number
          type: PropertyType
          status: PropertyStatus
          address: string
          bedrooms?: number | null
          bathrooms?: number | null
          images?: string[]
          featured?: boolean
          balcon?: boolean | null
          garage?: boolean | null
          patio?: boolean | null
          patio_de_invierno?: boolean | null
          living?: boolean | null
          antebano?: boolean | null
          pisos?: number | null
          created_at?: string
        }
        Update: {
          id?: string
          title?: string
          description?: string
          price?: number
          type?: PropertyType
          status?: PropertyStatus
          address?: string
          bedrooms?: number | null
          bathrooms?: number | null
          images?: string[]
          featured?: boolean
          balcon?: boolean | null
          garage?: boolean | null
          patio?: boolean | null
          patio_de_invierno?: boolean | null
          living?: boolean | null
          antebano?: boolean | null
          pisos?: number | null
          created_at?: string
        }
      }
    }
  }
}

