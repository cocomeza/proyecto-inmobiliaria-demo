import { useQuery } from '@tanstack/react-query'
import { getProperties, getPropertyById, getFeaturedProperties } from '../api/properties-api'
import { PropertySearchParams } from '@/types/property.types'

export function useProperties(params: PropertySearchParams = {}) {
  return useQuery({
    queryKey: ['properties', params],
    queryFn: () => getProperties(params),
    retry: 1,
    staleTime: 0, // Siempre refrescar para ver los cambios más recientes
  })
}

export function useProperty(id: string) {
  return useQuery({
    queryKey: ['property', id],
    queryFn: () => getPropertyById(id),
    enabled: !!id,
    retry: 1,
    staleTime: 0, // Siempre refrescar para ver los cambios más recientes
  })
}

export function useFeaturedProperties() {
  return useQuery({
    queryKey: ['featured-properties'],
    queryFn: () => getFeaturedProperties(),
    retry: 1,
    staleTime: 0, // Siempre refrescar para ver los cambios más recientes
  })
}

