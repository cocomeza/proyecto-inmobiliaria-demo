import { create } from 'zustand'
import { Property } from '@/types/property.types'

interface ComparatorState {
  properties: Property[]
  addProperty: (property: Property) => void
  removeProperty: (id: string) => void
  clearProperties: () => void
  isInComparator: (id: string) => boolean
}

export const useComparatorStore = create<ComparatorState>((set, get) => ({
  properties: [],
  addProperty: (property) => {
    const current = get().properties
    if (current.length >= 3) return
    if (current.some((p) => p.id === property.id)) return
    set({ properties: [...current, property] })
  },
  removeProperty: (id) => {
    set({ properties: get().properties.filter((p) => p.id !== id) })
  },
  clearProperties: () => {
    set({ properties: [] })
  },
  isInComparator: (id) => {
    return get().properties.some((p) => p.id === id)
  },
}))

