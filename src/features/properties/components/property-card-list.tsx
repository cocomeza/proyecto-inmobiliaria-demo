import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Property } from '@/types/property.types'
import { formatPrice } from '@/lib/utils'
import { Bed, Bath, MapPin, Home, Car, Square, Sun, Sofa, Layers } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { PropertyComparatorButton } from './property-comparator'
import { useComparatorStore } from '@/store/comparator-store'

interface PropertyCardListProps {
  property: Property
}

export function PropertyCardList({ property }: PropertyCardListProps) {
  const statusColors = {
    disponible: 'bg-green-500',
    reservado: 'bg-yellow-500',
    vendido: 'bg-red-500',
    alquilado: 'bg-blue-500',
  }

  const { properties, addProperty, isInComparator } = useComparatorStore()
  const isAdded = isInComparator(property.id)
  const maxReached = properties.length >= 3

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="overflow-hidden rounded-xl border-2 border-border bg-card transition-all duration-300 hover:border-primary/50 hover:shadow-xl"
    >
      <article className="flex flex-col gap-4 p-4 md:flex-row">
        {/* Imagen */}
        <Link 
          to={`/propiedades/${property.id}`} 
          className="block flex-shrink-0 md:w-64 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-lg"
          aria-label={`Ver detalles de ${property.title}`}
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-gradient-to-br from-muted to-muted/50">
            {property.images && property.images.length > 0 && property.images[0] ? (
              <img
                src={property.images[0]}
                alt={`Imagen de ${property.title} ubicada en ${property.address}`}
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
                loading="lazy"
                decoding="async"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-muted/50" aria-label="Sin imagen disponible">
                <span className="text-muted-foreground" aria-hidden="true">Sin imagen</span>
              </div>
            )}
            {property.featured && (
              <Badge className="absolute right-2 top-2 shadow-lg backdrop-blur-sm z-10" aria-label="Propiedad destacada">
                <span aria-hidden="true">⭐</span> Destacada
              </Badge>
            )}
            <div
              className={`absolute left-2 top-2 rounded-full px-3 py-1.5 text-xs font-bold text-white shadow-lg backdrop-blur-sm z-10 ${statusColors[property.status]}`}
              aria-label={`Estado: ${property.status}`}
            >
              {property.status.charAt(0).toUpperCase() + property.status.slice(1)}
            </div>
          </div>
        </Link>

        {/* Contenido */}
        <div className="flex flex-1 flex-col gap-3">
          <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
            <div className="flex-1">
              <Link to={`/propiedades/${property.id}`}>
                <h3 className="mb-1 text-xl font-bold transition-colors hover:text-primary">
                  {property.title}
                </h3>
              </Link>
              <div className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{property.address}</span>
              </div>
              <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                {property.description}
              </p>
            </div>
            <div className="text-left md:text-right">
              <div className="text-2xl font-bold text-primary md:text-3xl">
                {formatPrice(property.price, property.status)}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {property.bedrooms && (
              <div className="flex items-center gap-1.5 rounded-md bg-muted/50 px-2.5 py-1.5">
                <Bed className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium">{property.bedrooms} Hab.</span>
              </div>
            )}
            {property.bathrooms && (
              <div className="flex items-center gap-1.5 rounded-md bg-muted/50 px-2.5 py-1.5">
                <Bath className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium">{property.bathrooms} Baños</span>
              </div>
            )}
            {property.pisos && (
              <div className="flex items-center gap-1.5 rounded-md bg-muted/50 px-2.5 py-1.5">
                <Layers className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium">{property.pisos} {property.pisos === 1 ? 'Piso' : 'Pisos'}</span>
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
            <Badge variant="secondary" className="capitalize">
              {property.type}
            </Badge>
          </div>

          <div className="flex gap-2">
            <Link 
              to={`/propiedades/${property.id}`} 
              className="flex-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-lg"
            >
              <button 
                className="w-full rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 min-h-[44px]"
                aria-label={`Ver detalles completos de ${property.title}`}
              >
                Ver detalles
              </button>
            </Link>
            <PropertyComparatorButton
              property={property}
              onAdd={addProperty}
              isAdded={isAdded}
              maxReached={maxReached}
            />
          </div>
        </div>
      </article>
    </motion.div>
  )
}

