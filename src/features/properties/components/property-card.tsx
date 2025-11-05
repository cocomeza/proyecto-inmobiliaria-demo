import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Property } from '@/types/property.types'
import { formatPrice } from '@/lib/utils'
import { Bed, Bath, MapPin, Home, Car, Square, Sun, Sofa, Layers } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { PropertyComparatorButton } from './property-comparator'
import { useComparatorStore } from '@/store/comparator-store'

interface PropertyCardProps {
  property: Property
}

export function PropertyCard({ property }: PropertyCardProps) {
  const { properties, addProperty, isInComparator } = useComparatorStore()
  const isAdded = isInComparator(property.id)
  const maxReached = properties.length >= 3

  const statusColors = {
    disponible: 'bg-green-500',
    reservado: 'bg-yellow-500',
    vendido: 'bg-red-500',
    alquilado: 'bg-blue-500',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <article className="overflow-hidden rounded-xl border-2 border-border bg-card transition-all duration-300 hover:border-primary/50 hover:shadow-xl">
      <Link
        to={`/propiedades/${property.id}`}
        className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-lg"
        aria-label={`Ver detalles de ${property.title}`}
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-muted to-muted/50">
          {property.images && property.images.length > 0 && property.images[0] ? (
            <img
              src={property.images[0]}
              alt={`Imagen de ${property.title} ubicada en ${property.address}`}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              onError={(e) => {
                console.error('❌ Error al cargar imagen:', property.images[0])
                const target = e.target as HTMLImageElement
                target.style.display = 'none'
                const placeholder = document.getElementById(`placeholder-${property.id}`)
                if (placeholder) {
                  placeholder.style.display = 'flex'
                  placeholder.style.opacity = '1'
                }
              }}
              loading="lazy"
              decoding="async"
            />
          ) : null}
          {/* Placeholder que aparece si no hay imagen o si falla */}
          {(!property.images || property.images.length === 0 || !property.images[0]) && (
            <div className="absolute inset-0 flex items-center justify-center bg-muted/50" aria-label="Sin imagen disponible">
              <span className="text-muted-foreground" aria-hidden="true">Sin imagen</span>
            </div>
          )}
          <div
            id={`placeholder-${property.id}`}
            className="absolute inset-0 hidden items-center justify-center bg-muted/50"
            role="img"
            aria-label="Error al cargar imagen"
          >
            <span className="text-muted-foreground" aria-hidden="true">Error al cargar imagen</span>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          {property.featured && (
            <Badge 
              className="absolute right-3 top-3 shadow-lg backdrop-blur-sm z-10"
              aria-label="Propiedad destacada"
            >
              <span aria-hidden="true">⭐</span> Destacada
            </Badge>
          )}
          <div
            className={`absolute left-3 top-3 rounded-full px-3 py-1.5 text-xs font-bold text-white shadow-lg backdrop-blur-sm z-10 ${statusColors[property.status]}`}
            aria-label={`Estado: ${property.status}`}
          >
            {property.status.charAt(0).toUpperCase() + property.status.slice(1)}
          </div>
        </div>

        <div className="p-5">
          <h3 className="mb-2 line-clamp-1 text-lg font-bold transition-colors group-hover:text-primary">
            {property.title}
          </h3>
          <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {property.description}
          </p>

          <div className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 shrink-0" />
            <span className="line-clamp-1">{property.address}</span>
          </div>

          <div className="mb-4 flex flex-wrap items-center gap-2 text-sm">
            {property.bedrooms && (
              <div className="flex items-center gap-1.5 rounded-md bg-muted/50 px-2.5 py-1.5">
                <Bed className="h-4 w-4 text-primary" />
                <span className="font-medium">{property.bedrooms}</span>
              </div>
            )}
            {property.bathrooms && (
              <div className="flex items-center gap-1.5 rounded-md bg-muted/50 px-2.5 py-1.5">
                <Bath className="h-4 w-4 text-primary" />
                <span className="font-medium">{property.bathrooms}</span>
              </div>
            )}
            {property.pisos && (
              <div className="flex items-center gap-1.5 rounded-md bg-muted/50 px-2.5 py-1.5">
                <Layers className="h-4 w-4 text-primary" />
                <span className="font-medium">{property.pisos}</span>
              </div>
            )}
            {!!property.balcon && (
              <div className="flex items-center gap-1.5 rounded-md bg-muted/50 px-2.5 py-1.5" title="Balcón">
                <Home className="h-4 w-4 text-primary" />
              </div>
            )}
            {!!property.garage && (
              <div className="flex items-center gap-1.5 rounded-md bg-muted/50 px-2.5 py-1.5" title="Garage">
                <Car className="h-4 w-4 text-primary" />
              </div>
            )}
            {!!property.patio && (
              <div className="flex items-center gap-1.5 rounded-md bg-muted/50 px-2.5 py-1.5" title="Patio">
                <Square className="h-4 w-4 text-primary" />
              </div>
            )}
            {!!property.patio_de_invierno && (
              <div className="flex items-center gap-1.5 rounded-md bg-muted/50 px-2.5 py-1.5" title="Patio de invierno">
                <Sun className="h-4 w-4 text-primary" />
              </div>
            )}
            {!!property.living && (
              <div className="flex items-center gap-1.5 rounded-md bg-muted/50 px-2.5 py-1.5" title="Living">
                <Sofa className="h-4 w-4 text-primary" />
              </div>
            )}
            {!!property.antebano && (
              <div className="flex items-center gap-1.5 rounded-md bg-muted/50 px-2.5 py-1.5" title="Antebaño">
                <Bath className="h-4 w-4 text-primary" />
              </div>
            )}
          </div>

          <div className="space-y-3 border-t border-border pt-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-2xl font-bold text-primary">
                  {formatPrice(property.price, property.status)}
                </span>
              </div>
              <Badge variant="secondary" className="capitalize">
                {property.type}
              </Badge>
            </div>
          </div>
        </div>
      </Link>
      <div className="px-5 pb-5">
        <PropertyComparatorButton
          property={property}
          onAdd={addProperty}
          isAdded={isAdded}
          maxReached={maxReached}
        />
      </div>
      </article>
    </motion.div>
  )
}

export function PropertyCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-xl border-2 border-border bg-card">
      <Skeleton className="aspect-[4/3] w-full" />
      <div className="p-5 space-y-4">
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
        <div className="flex gap-4">
          <Skeleton className="h-8 w-20 rounded-md" />
          <Skeleton className="h-8 w-20 rounded-md" />
        </div>
        <div className="flex items-center justify-between border-t border-border pt-4">
          <Skeleton className="h-8 w-32" />
          <Skeleton className="h-6 w-20 rounded-full" />
        </div>
      </div>
    </div>
  )
}

