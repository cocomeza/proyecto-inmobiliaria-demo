import { useFeaturedProperties } from '../hooks/use-properties'
import { PropertyCard, PropertyCardSkeleton } from '../components/property-card'
import { Button } from '@/components/ui/button'
import { Link } from 'react-router-dom'
import { Building2, Search, Home as HomeIcon } from 'lucide-react'
import { motion } from 'framer-motion'

export function HomePage() {
  const { data: properties, isLoading } = useFeaturedProperties()

  return (
    <div className="space-y-8 sm:space-y-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-background pt-12 pb-8 sm:py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Building2 className="mx-auto mb-6 h-16 w-16 text-primary" />
              <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
                Encuentra tu hogar ideal
              </h1>
              <p className="mb-8 text-lg text-muted-foreground sm:text-xl">
                Explora nuestra selección de propiedades premium en venta y
                alquiler
              </p>
              <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
                <Button asChild size="lg">
                  <Link to="/propiedades">
                    <Search className="mr-2 h-5 w-5" />
                    Explorar propiedades
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/propiedades">Ver todas</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="container mx-auto px-3 sm:px-4 pt-6 pb-12 sm:py-12">
        <div className="mb-8">
          <h2 className="mb-2 text-2xl sm:text-3xl font-bold">Propiedades Destacadas</h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            Selección de nuestras mejores propiedades
          </p>
        </div>

        {isLoading ? (
          <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <PropertyCardSkeleton key={i} />
            ))}
          </div>
        ) : properties && properties.length > 0 ? (
          <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {properties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="py-12 text-center">
            <HomeIcon className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
            <p className="text-muted-foreground">
              No hay propiedades destacadas disponibles
            </p>
          </div>
        )}

        <div className="mt-8 text-center">
          <Button asChild variant="outline">
            <Link to="/propiedades">Ver todas las propiedades</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}

