import { useParams, Navigate } from 'react-router-dom'
import { useProperty } from '../hooks/use-properties'
import { formatPrice } from '@/lib/utils'
import { Bed, Bath, MapPin, Building2, Home, Car, Square, Sun, Sofa, Layers } from 'lucide-react'
import { Skeleton } from '@/components/ui/skeleton'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { ImageGallery } from '../components/image-gallery'
import { ContactSection } from '../components/contact-section'
import { ShareButton } from '../components/share-button'
import { PropertyLocationMap } from '../components/property-location-map'
import { Breadcrumbs } from '@/components/breadcrumbs'

export function PropertyDetailPage() {
  const { id } = useParams<{ id: string }>()
  
  // Validar que el ID existe antes de usar
  if (!id) {
    return <Navigate to="/propiedades" replace />
  }
  
  const { data: property, isLoading } = useProperty(id)

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Skeleton className="mb-6 aspect-video w-full" />
        <Skeleton className="mb-4 h-8 w-3/4" />
        <Skeleton className="mb-4 h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
      </div>
    )
  }

  if (!property) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <Building2 className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
        <h2 className="mb-2 text-2xl font-bold">Propiedad no encontrada</h2>
        <p className="text-muted-foreground">
          La propiedad que buscas no existe o ha sido eliminada.
        </p>
      </div>
    )
  }

  const statusColors = {
    disponible: 'bg-green-500',
    reservado: 'bg-yellow-500',
    vendido: 'bg-red-500',
    alquilado: 'bg-blue-500',
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b-2 border-border bg-card">
        <div className="container mx-auto px-4 py-6 md:px-8">
          <Breadcrumbs
            items={[
              { label: 'Propiedades', href: '/propiedades' },
              { label: property.title },
            ]}
          />
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 md:px-8">
        <div className="mb-8">
          <div className="mb-4 flex flex-wrap items-start justify-between gap-4">
            <div className="flex-1">
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <h1 className="text-3xl font-bold md:text-4xl">{property.title}</h1>
                <Badge
                  variant={statusColors[property.status] === 'bg-green-500' ? 'success' : 'outline'}
                  className="capitalize"
                >
                  {property.status}
                </Badge>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4 shrink-0" />
                <span>{property.address}</span>
              </div>
            </div>
            <div className="flex flex-col items-end gap-3">
              <div className="text-3xl font-bold text-primary md:text-4xl">
                {formatPrice(property.price, property.status)}
              </div>
              <ShareButton property={property} />
            </div>
          </div>
        </div>

        {/* Galería de imágenes */}
        {property.images && property.images.length > 0 ? (
          <div className="mb-8">
            <ImageGallery images={property.images} title={property.title} />
          </div>
        ) : (
          <Card className="mb-8">
            <CardContent className="flex h-96 items-center justify-center">
              <Building2 className="h-16 w-16 text-muted-foreground" />
            </CardContent>
          </Card>
        )}

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Información principal */}
          <div className="lg:col-span-2 space-y-6">
            {/* Características */}
            <Card>
              <CardContent className="p-6">
                <h2 className="mb-4 text-xl font-semibold">Características</h2>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                  {property.bedrooms && (
                    <div className="flex flex-col items-center gap-2 rounded-lg bg-muted/50 p-4">
                      <Bed className="h-6 w-6 text-primary" />
                      <span className="text-sm font-medium">{property.bedrooms}</span>
                      <span className="text-xs text-muted-foreground">Habitaciones</span>
                    </div>
                  )}
                  {property.bathrooms && (
                    <div className="flex flex-col items-center gap-2 rounded-lg bg-muted/50 p-4">
                      <Bath className="h-6 w-6 text-primary" />
                      <span className="text-sm font-medium">{property.bathrooms}</span>
                      <span className="text-xs text-muted-foreground">Baños</span>
                    </div>
                  )}
                  <div className="flex flex-col items-center gap-2 rounded-lg bg-muted/50 p-4">
                    <Building2 className="h-6 w-6 text-primary" />
                    <span className="text-sm font-medium capitalize">{property.type}</span>
                    <span className="text-xs text-muted-foreground">Tipo</span>
                  </div>
                  {property.pisos && (
                    <div className="flex flex-col items-center gap-2 rounded-lg bg-muted/50 p-4">
                      <Layers className="h-6 w-6 text-primary" />
                      <span className="text-sm font-medium">{property.pisos}</span>
                      <span className="text-xs text-muted-foreground">{property.pisos === 1 ? 'Piso' : 'Pisos'}</span>
                    </div>
                  )}
                  {!!property.balcon && (
                    <div className="flex flex-col items-center gap-2 rounded-lg bg-muted/50 p-4">
                      <Home className="h-6 w-6 text-primary" />
                      <span className="text-xs text-muted-foreground">Balcón</span>
                    </div>
                  )}
                  {!!property.garage && (
                    <div className="flex flex-col items-center gap-2 rounded-lg bg-muted/50 p-4">
                      <Car className="h-6 w-6 text-primary" />
                      <span className="text-xs text-muted-foreground">Garage</span>
                    </div>
                  )}
                  {!!property.patio && (
                    <div className="flex flex-col items-center gap-2 rounded-lg bg-muted/50 p-4">
                      <Square className="h-6 w-6 text-primary" />
                      <span className="text-xs text-muted-foreground">Patio</span>
                    </div>
                  )}
                  {!!property.patio_de_invierno && (
                    <div className="flex flex-col items-center gap-2 rounded-lg bg-muted/50 p-4">
                      <Sun className="h-6 w-6 text-primary" />
                      <span className="text-xs text-muted-foreground">Patio invierno</span>
                    </div>
                  )}
                  {!!property.living && (
                    <div className="flex flex-col items-center gap-2 rounded-lg bg-muted/50 p-4">
                      <Sofa className="h-6 w-6 text-primary" />
                      <span className="text-xs text-muted-foreground">Living</span>
                    </div>
                  )}
                  {!!property.antebano && (
                    <div className="flex flex-col items-center gap-2 rounded-lg bg-muted/50 p-4">
                      <Bath className="h-6 w-6 text-primary" />
                      <span className="text-xs text-muted-foreground">Antebaño</span>
                    </div>
                  )}
                  {property.featured && (
                    <div className="flex flex-col items-center gap-2 rounded-lg bg-muted/50 p-4">
                      <span className="text-2xl">⭐</span>
                      <span className="text-xs text-muted-foreground">Destacada</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Descripción */}
            <Card>
              <CardContent className="p-6">
                <h2 className="mb-4 text-xl font-semibold">Descripción</h2>
                <p className="whitespace-pre-line leading-relaxed text-muted-foreground">
                  {property.description}
                </p>
              </CardContent>
            </Card>

            {/* Mapa de ubicación */}
            <PropertyLocationMap address={property.address} propertyTitle={property.title} />

            {/* Información adicional */}
            <Card>
              <CardContent className="p-6">
                <h2 className="mb-4 text-xl font-semibold">Información adicional</h2>
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b pb-2">
                    <span className="text-sm text-muted-foreground">ID de propiedad</span>
                    <span className="font-mono text-sm font-medium">{property.id.slice(0, 8)}</span>
                  </div>
                  <div className="flex items-center justify-between border-b pb-2">
                    <span className="text-sm text-muted-foreground">Fecha de publicación</span>
                    <span className="text-sm font-medium">
                      {new Date(property.created_at).toLocaleDateString('es-ES', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Estado</span>
                    <Badge variant="outline" className="capitalize">
                      {property.status}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar con contacto */}
          <div className="lg:sticky lg:top-8 lg:h-fit">
            <ContactSection
              propertyTitle={property.title}
              propertyPrice={formatPrice(property.price, property.status)}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

