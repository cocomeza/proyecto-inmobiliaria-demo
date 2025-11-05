import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useProperties } from '../hooks/use-properties'
import { PropertyCard, PropertyCardSkeleton } from '../components/property-card'
import { PropertyCardList } from '../components/property-card-list'
import { PropertyFiltersComponent } from '../components/property-filters'
import { PropertyComparator } from '../components/property-comparator'
import { PropertyMap } from '../components/property-map'
import { Button } from '@/components/ui/button'
import { PropertyFilters as FiltersType } from '@/types/property.types'
import { ChevronLeft, ChevronRight, Filter, Grid3x3, List, Map } from 'lucide-react'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useComparatorStore } from '@/store/comparator-store'

type ViewMode = 'grid' | 'list' | 'map'

export function PropertiesPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const page = parseInt(searchParams.get('page') || '1', 10)
  const [viewMode, setViewMode] = useState<ViewMode>(
    (searchParams.get('view') as ViewMode) || 'grid',
  )

  const { properties: comparedProperties, removeProperty, clearProperties } = useComparatorStore()

  const [filters, setFilters] = useState<FiltersType>({
    type: (searchParams.get('type') as any) || undefined,
    status: (searchParams.get('status') as any) || undefined,
    minPrice: searchParams.get('minPrice')
      ? parseInt(searchParams.get('minPrice')!, 10)
      : undefined,
    maxPrice: searchParams.get('maxPrice')
      ? parseInt(searchParams.get('maxPrice')!, 10)
      : undefined,
    bedrooms: searchParams.get('bedrooms')
      ? parseInt(searchParams.get('bedrooms')!, 10)
      : undefined,
    bathrooms: searchParams.get('bathrooms')
      ? parseInt(searchParams.get('bathrooms')!, 10)
      : undefined,
    search: searchParams.get('search') || undefined,
    featured: searchParams.get('featured') === 'true' ? true : undefined,
  })

  const { data, isLoading, error } = useProperties({
    page,
    limit: 12,
    filters,
    sortBy: (searchParams.get('sortBy') as any) || 'created_at_desc',
  })

  const handleFilterChange = (newFilters: FiltersType) => {
    setFilters(newFilters)
    const params = new URLSearchParams()
    Object.entries(newFilters).forEach(([key, value]) => {
      if (value !== undefined && value !== '') {
        params.set(key, String(value))
      }
    })
    params.set('page', '1')
    setSearchParams(params)
  }

  const totalPages = data && data.count ? Math.ceil(data.count / 12) : 1

  const handlePageChange = (newPage: number) => {
    const params = new URLSearchParams(searchParams)
    params.set('page', newPage.toString())
    setSearchParams(params)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleViewModeChange = (mode: ViewMode) => {
    setViewMode(mode)
    const params = new URLSearchParams(searchParams)
    params.set('view', mode)
    setSearchParams(params)
  }

  const [showMobileFilters, setShowMobileFilters] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b-2 border-border bg-card">
        <div className="container mx-auto px-4 py-6 md:px-8">
          <Breadcrumbs items={[{ label: 'Propiedades' }]} />
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 md:px-8">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="mb-2 text-3xl font-bold md:text-4xl">Todas las Propiedades</h1>
            <p className="text-muted-foreground">
              Encuentra la propiedad perfecta para ti
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex rounded-lg border-2 border-border">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => handleViewModeChange('grid')}
                className="rounded-r-none border-r"
              >
                <Grid3x3 className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => handleViewModeChange('list')}
                className="rounded-none border-r"
              >
                <List className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'map' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => handleViewModeChange('map')}
                className="rounded-l-none"
              >
                <Map className="h-4 w-4" />
              </Button>
            </div>
            <Dialog open={showMobileFilters} onOpenChange={setShowMobileFilters}>
              <DialogTrigger asChild>
                <Button variant="outline" className="lg:hidden" size="lg">
                  <Filter className="mr-2 h-4 w-4" />
                  Filtros
                </Button>
              </DialogTrigger>
              <DialogContent className="max-h-[90vh] overflow-y-auto">
                <PropertyFiltersComponent
                  filters={filters}
                  onFilterChange={(newFilters) => {
                    handleFilterChange(newFilters)
                    setShowMobileFilters(false)
                  }}
                />
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <div className="flex flex-col gap-8 lg:flex-row">
          <aside className="hidden lg:block lg:w-80">
            <PropertyFiltersComponent filters={filters} onFilterChange={handleFilterChange} />
          </aside>

          <div className="flex-1">
            {error ? (
              <div className="py-12 text-center">
                <p className="mb-4 text-lg text-red-500">
                  Error al cargar las propiedades: {error instanceof Error ? error.message : 'Error desconocido'}
                </p>
                <Button variant="outline" onClick={() => window.location.reload()}>
                  Recargar página
                </Button>
              </div>
            ) : isLoading ? (
              <div className={viewMode === 'list' ? 'space-y-4' : 'grid gap-6 sm:grid-cols-2 lg:grid-cols-3'}>
                {[...Array(12)].map((_, i) => (
                  viewMode === 'list' ? (
                    <div key={i} className="overflow-hidden rounded-xl border-2 border-border bg-card">
                      <div className="flex gap-4 p-4">
                        <div className="h-32 w-48 animate-pulse rounded-lg bg-muted" />
                        <div className="flex-1 space-y-2">
                          <div className="h-6 w-3/4 animate-pulse rounded bg-muted" />
                          <div className="h-4 w-full animate-pulse rounded bg-muted" />
                          <div className="h-4 w-2/3 animate-pulse rounded bg-muted" />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <PropertyCardSkeleton key={i} />
                  )
                ))}
              </div>
            ) : data && data.data && data.data.length > 0 ? (
              <>
                <div className="mb-4 flex items-center justify-between">
                  <div className="text-sm text-muted-foreground">
                    Mostrando {data.data.length} de {data.count || 0} propiedades
                  </div>
                  {viewMode !== 'map' && (
                    <Select
                      value={searchParams.get('sortBy') || 'created_at_desc'}
                      onValueChange={(value) => {
                        const params = new URLSearchParams(searchParams)
                        params.set('sortBy', value)
                        setSearchParams(params)
                      }}
                    >
                      <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Ordenar por" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="created_at_desc">Más recientes</SelectItem>
                        <SelectItem value="price_asc">Precio: menor a mayor</SelectItem>
                        <SelectItem value="price_desc">Precio: mayor a menor</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                </div>

                {viewMode === 'map' ? (
                  <PropertyMap properties={data.data} />
                ) : viewMode === 'list' ? (
                  <div className="space-y-4">
                    {data.data.map((property) => (
                      <PropertyCardList key={property.id} property={property} />
                    ))}
                  </div>
                ) : (
                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {data.data.map((property) => (
                      <PropertyCard key={property.id} property={property} />
                    ))}
                  </div>
                )}

                {totalPages > 1 && viewMode !== 'map' && (
                  <div className="mt-8 flex items-center justify-center gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handlePageChange(page - 1)}
                      disabled={page === 1}
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <span className="px-4 text-sm">
                      Página {page} de {totalPages}
                    </span>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handlePageChange(page + 1)}
                      disabled={page >= totalPages}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </>
            ) : (
              <div className="py-12 text-center">
                <p className="mb-4 text-lg text-muted-foreground">
                  No se encontraron propiedades con los filtros seleccionados
                </p>
                <Button variant="outline" onClick={() => handleFilterChange({})}>
                  Limpiar filtros
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Comparador flotante */}
      {comparedProperties.length > 0 && (
        <PropertyComparator
          properties={comparedProperties}
          onRemove={removeProperty}
          onClear={clearProperties}
        />
      )}
    </div>
  )
}
