import { Link } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getProperties } from '@/features/properties/api/properties-api'
import { deleteProperty } from '../api/admin-api'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { PropertyCard } from '@/features/properties/components/property-card'
import { PropertyCardSkeleton } from '@/features/properties/components/property-card'
import { Plus, Trash2, Edit, Eye, Grid3x3, List } from 'lucide-react'
import { useState } from 'react'
import { useToast } from '@/hooks/use-toast'
import { Badge } from '@/components/ui/badge'
import { formatPrice } from '@/lib/utils'

type ViewMode = 'grid' | 'list'

export function AdminPropertiesPage() {
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [viewMode, setViewMode] = useState<ViewMode>('grid')
  const queryClient = useQueryClient()
  const { toast } = useToast()

  const { data, isLoading } = useQuery({
    queryKey: ['properties', 'admin'],
    queryFn: () => getProperties({ limit: 100 }),
  })

  const deleteMutation = useMutation({
    mutationFn: deleteProperty,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['properties'] })
      toast({
        title: 'Propiedad eliminada',
        description: 'La propiedad ha sido eliminada correctamente',
      })
      setDeleteId(null)
    },
    onError: (error) => {
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Error al eliminar la propiedad',
        variant: 'destructive',
      })
    },
  })

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b-2 border-border bg-card px-8 py-6">
        <div className="container mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Gestión de Propiedades</h1>
              <p className="mt-2 text-muted-foreground">
                Administra todas las propiedades del catálogo
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex rounded-lg border-2 border-border">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  className="rounded-r-none border-r"
                  aria-label="Vista de cuadrícula"
                >
                  <Grid3x3 className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  className="rounded-l-none"
                  aria-label="Vista de lista"
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
              <Button asChild size="lg">
                <Link to="/admin/propiedades/nueva">
                  <Plus className="mr-2 h-5 w-5" />
                  Nueva Propiedad
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-8 py-8">

      {isLoading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <PropertyCardSkeleton key={i} />
          ))}
        </div>
      ) : data && data.data.length > 0 ? (
        <>
          {viewMode === 'grid' ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {data.data.map((property) => (
                <div key={property.id} className="relative group">
                  <PropertyCard property={property} />
                  {/* Botones de acción siempre visibles */}
                  <div className="absolute right-4 top-4 z-20 flex gap-2">
                    <Button
                      asChild
                      size="icon"
                      variant="secondary"
                      className="h-9 w-9 bg-background/95 backdrop-blur-sm shadow-lg hover:bg-secondary min-w-[36px]"
                      aria-label={`Editar ${property.title}`}
                    >
                      <Link to={`/admin/propiedades/${property.id}/editar`}>
                        <Edit className="h-4 w-4" />
                      </Link>
                    </Button>
                    <Button
                      size="icon"
                      variant="destructive"
                      className="h-9 w-9 bg-destructive/95 backdrop-blur-sm shadow-lg hover:bg-destructive min-w-[36px]"
                      onClick={() => setDeleteId(property.id)}
                      aria-label={`Eliminar ${property.title}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="overflow-x-auto rounded-lg border-2 border-border">
              <table className="w-full">
                <thead className="bg-muted/50">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold">Imagen</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">Título</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">Dirección</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">Tipo</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">Estado</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">Precio</th>
                    <th className="px-4 py-3 text-center text-sm font-semibold">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {data.data.map((property) => (
                    <tr key={property.id} className="hover:bg-muted/30 transition-colors">
                      <td className="px-4 py-3">
                        {property.images && property.images[0] ? (
                          <img
                            src={property.images[0]}
                            alt={property.title}
                            className="h-16 w-24 rounded-md object-cover"
                            loading="lazy"
                          />
                        ) : (
                          <div className="h-16 w-24 rounded-md bg-muted flex items-center justify-center">
                            <span className="text-xs text-muted-foreground">Sin imagen</span>
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-medium">{property.title}</div>
                        <div className="text-xs text-muted-foreground">
                          {property.bedrooms && `${property.bedrooms} hab.`}
                          {property.bedrooms && property.bathrooms && ' • '}
                          {property.bathrooms && `${property.bathrooms} baños`}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-muted-foreground">
                        {property.address}
                      </td>
                      <td className="px-4 py-3">
                        <Badge variant="secondary" className="capitalize">
                          {property.type}
                        </Badge>
                      </td>
                      <td className="px-4 py-3">
                        <Badge variant="outline" className="capitalize">
                          {property.status}
                        </Badge>
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-semibold text-primary">
                          {formatPrice(property.price, property.status)}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-center gap-2">
                          <Button
                            asChild
                            size="sm"
                            variant="outline"
                            className="h-8"
                            aria-label={`Ver ${property.title}`}
                          >
                            <Link to={`/propiedades/${property.id}`} target="_blank">
                              <Eye className="h-3 w-3" />
                            </Link>
                          </Button>
                          <Button
                            asChild
                            size="sm"
                            variant="secondary"
                            className="h-8"
                            aria-label={`Editar ${property.title}`}
                          >
                            <Link to={`/admin/propiedades/${property.id}/editar`}>
                              <Edit className="h-3 w-3" />
                            </Link>
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            className="h-8"
                            onClick={() => setDeleteId(property.id)}
                            aria-label={`Eliminar ${property.title}`}
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <div className="mt-6 text-sm text-muted-foreground">
            Total: {data.count || data.data.length} {data.count === 1 ? 'propiedad' : 'propiedades'}
          </div>
        </>
      ) : (
        <div className="py-12 text-center">
          <p className="mb-4 text-muted-foreground">
            No hay propiedades registradas
          </p>
          <Button asChild>
            <Link to="/admin/propiedades/nueva">Crear primera propiedad</Link>
          </Button>
        </div>
      )}

      <Dialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>¿Eliminar propiedad?</DialogTitle>
            <DialogDescription>
              Esta acción no se puede deshacer. Se eliminará permanentemente la
              propiedad.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteId(null)}>
              Cancelar
            </Button>
            <Button
              variant="destructive"
              onClick={() => deleteId && deleteMutation.mutate(deleteId)}
              disabled={deleteMutation.isPending}
            >
              {deleteMutation.isPending ? 'Eliminando...' : 'Eliminar'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      </div>
    </div>
  )
}

