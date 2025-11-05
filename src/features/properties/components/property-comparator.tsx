import { X, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Property } from '@/types/property.types'
import { formatPrice } from '@/lib/utils'
import { useToast } from '@/hooks/use-toast'

interface PropertyComparatorProps {
  properties: Property[]
  onRemove: (id: string) => void
  onClear: () => void
}

export function PropertyComparator({ properties, onRemove, onClear }: PropertyComparatorProps) {
  if (properties.length === 0) return null

  return (
    <Card 
      className="fixed bottom-4 left-1/2 z-40 w-[95%] max-w-6xl -translate-x-1/2 border-2 border-primary shadow-xl"
      role="region"
      aria-label="Comparador de propiedades"
    >
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg" id="comparator-title">
            Comparar Propiedades ({properties.length}/3)
          </CardTitle>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onClear}
            aria-label="Limpiar todas las propiedades del comparador"
          >
            Limpiar todo
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto" role="region" aria-labelledby="comparator-title" tabIndex={0}>
          <div className="inline-block min-w-full align-middle">
            <table className="min-w-full divide-y divide-border" role="table" aria-label="Tabla comparativa de propiedades">
              <thead>
                <tr>
                  <th scope="col" className="sticky left-0 z-10 bg-card px-4 py-2 text-left text-sm font-semibold">
                    Característica
                  </th>
                  {properties.map((property) => (
                    <th key={property.id} scope="col" className="relative min-w-[200px] px-4 py-2 text-center">
                      <div className="flex flex-col gap-2">
                        <div className="relative">
                          {property.images && property.images[0] && (
                            <img
                              src={property.images[0]}
                              alt={`Imagen de ${property.title}`}
                              className="mx-auto h-24 w-full rounded-lg object-cover"
                              loading="lazy"
                              decoding="async"
                            />
                          )}
                          <Button
                            variant="destructive"
                            size="icon"
                            className="absolute right-0 top-0 h-6 w-6 min-w-[24px] min-h-[24px]"
                            onClick={() => onRemove(property.id)}
                            aria-label={`Eliminar ${property.title} del comparador`}
                          >
                            <X className="h-3 w-3" aria-hidden="true" />
                          </Button>
                        </div>
                        <h3 className="line-clamp-2 text-sm font-bold">{property.title}</h3>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                <tr>
                  <th scope="row" className="sticky left-0 z-10 bg-card px-4 py-3 text-sm font-medium">Título</th>
                  {properties.map((property) => (
                    <td key={property.id} className="px-4 py-3 text-center text-sm font-medium">
                      {property.title}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className="sticky left-0 z-10 bg-card px-4 py-3 text-sm font-medium">Precio</th>
                  {properties.map((property) => (
                    <td key={property.id} className="px-4 py-3 text-center text-sm">
                      <span className="font-bold text-primary">
                        {formatPrice(property.price, property.status)}
                      </span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className="sticky left-0 z-10 bg-card px-4 py-3 text-sm font-medium">Dirección</th>
                  {properties.map((property) => (
                    <td key={property.id} className="px-4 py-3 text-center text-sm">
                      {property.address}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className="sticky left-0 z-10 bg-card px-4 py-3 text-sm font-medium">Tipo</th>
                  {properties.map((property) => (
                    <td key={property.id} className="px-4 py-3 text-center">
                      <Badge variant="secondary" className="capitalize">
                        {property.type}
                      </Badge>
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className="sticky left-0 z-10 bg-card px-4 py-3 text-sm font-medium">Estado</th>
                  {properties.map((property) => (
                    <td key={property.id} className="px-4 py-3 text-center">
                      <Badge variant="outline" className="capitalize">
                        {property.status}
                      </Badge>
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className="sticky left-0 z-10 bg-card px-4 py-3 text-sm font-medium">Habitaciones</th>
                  {properties.map((property) => (
                    <td key={property.id} className="px-4 py-3 text-center text-sm">
                      {property.bedrooms || '-'}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className="sticky left-0 z-10 bg-card px-4 py-3 text-sm font-medium">Baños</th>
                  {properties.map((property) => (
                    <td key={property.id} className="px-4 py-3 text-center text-sm">
                      {property.bathrooms || '-'}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

interface PropertyComparatorButtonProps {
  property: Property
  onAdd: (property: Property) => void
  isAdded: boolean
  maxReached: boolean
}

export function PropertyComparatorButton({
  property,
  onAdd,
  isAdded,
  maxReached,
}: PropertyComparatorButtonProps) {
  const { toast } = useToast()

  const handleClick = () => {
    if (isAdded) {
      toast({
        title: 'Ya está en el comparador',
        description: 'Esta propiedad ya está siendo comparada',
      })
      return
    }

    if (maxReached) {
      toast({
        title: 'Límite alcanzado',
        description: 'Puedes comparar hasta 3 propiedades a la vez',
        variant: 'destructive',
      })
      return
    }

    onAdd(property)
    toast({
      title: 'Propiedad agregada',
      description: 'Se agregó al comparador',
    })
  }

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={handleClick}
      disabled={isAdded || maxReached}
      className="w-full"
    >
      {isAdded ? (
        <>
          <X className="mr-2 h-4 w-4" />
          En comparador
        </>
      ) : (
        <>
          <Plus className="mr-2 h-4 w-4" />
          Comparar
        </>
      )}
    </Button>
  )
}

