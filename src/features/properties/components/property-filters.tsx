import { useState } from 'react'
import { PropertyFilters } from '@/types/property.types'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

interface PropertyFiltersProps {
  filters: PropertyFilters
  onFilterChange: (filters: PropertyFilters) => void
}

export function PropertyFiltersComponent({
  filters,
  onFilterChange,
}: PropertyFiltersProps) {
  const [localFilters, setLocalFilters] = useState<PropertyFilters>(filters)

  const updateFilter = (key: keyof PropertyFilters, value: any) => {
    const newFilters = { ...localFilters, [key]: value || undefined }
    setLocalFilters(newFilters)
  }

  const applyFilters = () => {
    onFilterChange(localFilters)
  }

  const resetFilters = () => {
    const emptyFilters: PropertyFilters = {}
    setLocalFilters(emptyFilters)
    onFilterChange(emptyFilters)
  }

  return (
    <div className="space-y-5 rounded-xl border-2 border-border bg-card p-6 shadow-sm">
      <div className="flex items-center justify-between border-b border-border pb-4">
        <h2 className="text-xl font-bold">Filtros</h2>
        <Button variant="ghost" size="sm" onClick={resetFilters} className="text-muted-foreground hover:text-foreground">
          Limpiar
        </Button>
      </div>

      <div className="space-y-4">
        <div>
          <Label htmlFor="search">Buscar</Label>
          <Input
            id="search"
            placeholder="Título, dirección..."
            value={localFilters.search || ''}
            onChange={(e) => updateFilter('search', e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') applyFilters()
            }}
          />
        </div>

        <div>
          <Label htmlFor="type">Tipo</Label>
          <Select
            value={localFilters.type || 'all'}
            onValueChange={(value) => updateFilter('type', value === 'all' ? undefined : value)}
          >
            <SelectTrigger id="type">
              <SelectValue placeholder="Todos" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos</SelectItem>
              <SelectItem value="casa">Casa</SelectItem>
              <SelectItem value="apartamento">Apartamento</SelectItem>
              <SelectItem value="terreno">Terreno</SelectItem>
              <SelectItem value="local">Local</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="status">Estado</Label>
          <Select
            value={localFilters.status || 'all'}
            onValueChange={(value) => updateFilter('status', value === 'all' ? undefined : value)}
          >
            <SelectTrigger id="status">
              <SelectValue placeholder="Todos" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos</SelectItem>
              <SelectItem value="disponible">Disponible</SelectItem>
              <SelectItem value="reservado">Reservado</SelectItem>
              <SelectItem value="vendido">Vendido</SelectItem>
              <SelectItem value="alquilado">Alquilado</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <Label htmlFor="minPrice">Precio Mín.</Label>
            <Input
              id="minPrice"
              type="number"
              placeholder="0"
              value={localFilters.minPrice || ''}
              onChange={(e) =>
                updateFilter('minPrice', e.target.value ? parseInt(e.target.value, 10) : undefined)
              }
            />
          </div>
          <div>
            <Label htmlFor="maxPrice">Precio Máx.</Label>
            <Input
              id="maxPrice"
              type="number"
              placeholder="∞"
              value={localFilters.maxPrice || ''}
              onChange={(e) =>
                updateFilter('maxPrice', e.target.value ? parseInt(e.target.value, 10) : undefined)
              }
            />
          </div>
        </div>

        <div>
          <Label htmlFor="bedrooms">Habitaciones</Label>
          <Input
            id="bedrooms"
            type="number"
            min="0"
            placeholder="Cualquier"
            value={localFilters.bedrooms || ''}
            onChange={(e) =>
              updateFilter('bedrooms', e.target.value ? parseInt(e.target.value, 10) : undefined)
            }
          />
        </div>

        <div>
          <Label htmlFor="bathrooms">Baños</Label>
          <Input
            id="bathrooms"
            type="number"
            min="0"
            placeholder="Cualquier"
            value={localFilters.bathrooms || ''}
            onChange={(e) =>
              updateFilter('bathrooms', e.target.value ? parseInt(e.target.value, 10) : undefined)
            }
          />
        </div>

        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            id="featured"
            checked={localFilters.featured || false}
            onChange={(e) => updateFilter('featured', e.target.checked ? true : undefined)}
            className="h-4 w-4 rounded border-gray-300"
          />
          <Label htmlFor="featured" className="cursor-pointer text-sm font-normal">
            Solo propiedades destacadas
          </Label>
        </div>

        <Button className="w-full mt-2" size="lg" onClick={applyFilters}>
          Aplicar Filtros
        </Button>
      </div>
    </div>
  )
}

