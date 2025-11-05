import { useEffect, useRef, useState, useCallback } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { MapPin, Loader2, ExternalLink, Map as MapIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { logger } from '@/lib/logger'

interface PropertyLocationMapProps {
  address: string
  propertyTitle: string
}

// Cache LRU simple en memoria para evitar geocodificaciones repetidas
// Límite de 100 entradas para prevenir memory leaks
const MAX_CACHE_SIZE = 100
const geocodeCache = new Map<string, { lat: number; lon: number; timestamp: number }>()

// Función para limpiar cache cuando excede el límite
function cleanupCache() {
  if (geocodeCache.size > MAX_CACHE_SIZE) {
    // Eliminar las entradas más antiguas (basado en timestamp)
    const entries = Array.from(geocodeCache.entries())
      .sort((a, b) => a[1].timestamp - b[1].timestamp)
    
    // Eliminar las más antiguas hasta que queden MAX_CACHE_SIZE
    const toRemove = entries.slice(0, entries.length - MAX_CACHE_SIZE)
    toRemove.forEach(([key]) => geocodeCache.delete(key))
  }
}

// Validar coordenadas
function isValidCoordinates(lat: number, lon: number): boolean {
  return (
    !isNaN(lat) &&
    !isNaN(lon) &&
    lat >= -90 &&
    lat <= 90 &&
    lon >= -180 &&
    lon <= 180
  )
}

export function PropertyLocationMap({ address, propertyTitle }: PropertyLocationMapProps) {
  const mapRef = useRef<HTMLDivElement | null>(null)
  const mapContainerReady = useRef(false)
  const mapInstanceRef = useRef<any>(null)
  const markerRef = useRef<any>(null)
  const [isLoading, setIsLoading] = useState(true) // Iniciar como true para mostrar loading
  const [showMap, setShowMap] = useState(true) // Mostrar mapa automáticamente
  const [coordinates, setCoordinates] = useState<{ lat: number; lon: number } | null>(null)
  const [error, setError] = useState<string | null>(null)

  // Callback ref para detectar cuando el contenedor está listo
  const setMapContainerRef = useCallback((node: HTMLDivElement | null) => {
    if (node) {
      // Asignar directamente al ref (los refs permiten mutación)
      ;(mapRef as any).current = node
      mapContainerReady.current = true
      logger.log('✅ Contenedor del mapa disponible (callback ref)')
    } else {
      mapContainerReady.current = false
    }
  }, [])

  // Función para geocodificar la dirección usando Nominatim (OpenStreetMap) - GRATUITO
  // Con timeout y cache para mejor rendimiento
  const geocodeAddress = async (address: string): Promise<{ lat: number; lon: number } | null> => {
    // Verificar cache primero
    const cached = geocodeCache.get(address)
    if (cached) {
      logger.log('📍 Usando coordenadas del cache para:', address)
      return { lat: cached.lat, lon: cached.lon }
    }

    try {
      logger.log('🔍 Geocodificando dirección:', address)
      
      // Timeout de 8 segundos para evitar bloqueos (aumentado para mejor compatibilidad)
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), 8000)

      // Usar CORS proxy si es necesario, o intentar directamente
      const nominatimUrl = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}&limit=1&addressdetails=1&countrycodes=ar,es,mx,co,cl,pe`
      
      const response = await fetch(nominatimUrl, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'User-Agent': 'InmobiliariaApp/1.0 (contact: admin@inmobiliaria.com)',
        },
        signal: controller.signal,
        mode: 'cors', // Asegurar modo CORS
      })

      clearTimeout(timeoutId)

      if (!response.ok) {
        logger.error('❌ Error en respuesta Nominatim:', response.status, response.statusText)
        return null
      }

      const data = await response.json()
      logger.log('📊 Respuesta Nominatim:', data)
      
      if (data && data.length > 0) {
        const lat = parseFloat(data[0].lat)
        const lon = parseFloat(data[0].lon)
        
        // Validar coordenadas antes de usar
        if (!isValidCoordinates(lat, lon)) {
          logger.warn('⚠️ Coordenadas inválidas recibidas:', { lat, lon })
          return null
        }
        
        const coords = { lat, lon }
        logger.log('✅ Coordenadas obtenidas:', coords)
        
        // Guardar en cache con timestamp
        geocodeCache.set(address, { ...coords, timestamp: Date.now() })
        cleanupCache() // Limpiar si es necesario
        
        return coords
      }
      
      logger.warn('⚠️ No se encontraron resultados para:', address)
      return null
    } catch (error) {
      if (error instanceof Error) {
        if (error.name === 'AbortError') {
          logger.warn('⏱️ Geocodificación cancelada por timeout')
        } else if (error.message.includes('CORS') || error.message.includes('cors')) {
          logger.error('❌ Error CORS al geocodificar:', error.message)
        } else {
          logger.error('❌ Error geocodificando dirección:', error.message, error)
        }
      } else {
        logger.error('❌ Error desconocido geocodificando:', error)
      }
      return null
    }
  }

  // Cargar mapa solo cuando el usuario lo solicite (lazy loading)
  const loadMap = useCallback(async () => {
    if (!showMap) return

    try {
      setIsLoading(true)
      setError(null)

      // Esperar a que el DOM esté listo y el ref esté disponible
      let attempts = 0
      while (!mapRef.current && attempts < 10) {
        await new Promise((resolve) => setTimeout(resolve, 100))
        attempts++
      }
      
      if (!mapRef.current) {
        logger.error('❌ Contenedor del mapa no disponible después de esperar')
        setError('El contenedor del mapa no está disponible. Por favor, recarga la página.')
        setIsLoading(false)
        return
      }
      
      logger.log('✅ Contenedor del mapa verificado:', mapRef.current)

      // Cargar CSS de Leaflet solo cuando sea necesario
      if (!document.querySelector('link[href*="leaflet.css"]')) {
        const link = document.createElement('link')
        link.rel = 'stylesheet'
        link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css'
        link.integrity = 'sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY='
        link.crossOrigin = 'anonymous'
        document.head.appendChild(link)
        // Esperar a que el CSS se cargue
        await new Promise((resolve) => setTimeout(resolve, 100))
        logger.log('✅ CSS de Leaflet cargado')
      }

      // Cargar Leaflet JS solo cuando sea necesario
      if (!(window as any).L) {
        logger.log('📦 Cargando biblioteca Leaflet...')
        await new Promise((resolve, reject) => {
          const script = document.createElement('script')
          script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'
          script.onload = () => {
            logger.log('✅ Leaflet cargado exitosamente')
            // Pequeño delay para asegurar que Leaflet esté completamente inicializado
            setTimeout(() => resolve(undefined), 100)
          }
          script.onerror = (err) => {
            logger.error('❌ Error cargando Leaflet:', err)
            reject(new Error('Error al cargar la biblioteca de mapas'))
          }
          // Agregar atributos para mejor compatibilidad
          script.crossOrigin = 'anonymous'
          document.head.appendChild(script)
        })
      }

      const L = (window as any).L
      
      if (!L || typeof L.map !== 'function') {
        throw new Error('Leaflet no se cargó correctamente')
      }
      
      logger.log('🗺️ Inicializando mapa...')

      // Geocodificar la dirección (con cache)
      const coords = await geocodeAddress(address)

      if (!coords) {
        setError('No se pudo encontrar la ubicación de esta dirección')
        setIsLoading(false)
        return
      }

      setCoordinates(coords)

      // Limpiar mapa anterior si existe
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove()
        mapInstanceRef.current = null
      }
      if (markerRef.current) {
        markerRef.current.remove()
        markerRef.current = null
      }

      // Esperar a que el contenedor esté listo
      if (!mapRef.current) {
        throw new Error('Contenedor del mapa no encontrado')
      }

      // Asegurar que el contenedor tenga dimensiones
      if (mapRef.current.offsetWidth === 0 || mapRef.current.offsetHeight === 0) {
        logger.warn('⚠️ Contenedor del mapa sin dimensiones, esperando...')
        await new Promise((resolve) => setTimeout(resolve, 200))
      }

      // Limpiar cualquier contenido previo
      mapRef.current.innerHTML = ''

      logger.log('🗺️ Creando mapa en contenedor:', {
        width: mapRef.current.offsetWidth,
        height: mapRef.current.offsetHeight,
        coords
      })

      // Crear mapa centrado en la propiedad
      const map = L.map(mapRef.current, {
        zoomControl: true,
        scrollWheelZoom: true,
        preferCanvas: false,
        attributionControl: true,
      }).setView([coords.lat, coords.lon], 15)

      // Forzar invalidación del tamaño después de crear el mapa
      setTimeout(() => {
        map.invalidateSize()
        logger.log('✅ Tamaño del mapa invalidado')
      }, 100)

      logger.log('🗺️ Mapa creado, agregando capa de tiles...')

      // Agregar capa de OpenStreetMap con mejor manejo de errores
      const tileLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19,
        errorTileUrl: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="256" height="256"%3E%3Crect fill="%23ddd" width="256" height="256"/%3E%3Ctext fill="%23999" font-family="sans-serif" font-size="14" dy="10.5" font-weight="bold" x="50%25" y="50%25" text-anchor="middle"%3EError cargando mapa%3C/text%3E%3C/svg%3E',
      })
      
      tileLayer.on('tileerror', (error: any) => {
        logger.warn('⚠️ Error cargando tile:', error)
      })
      
      tileLayer.on('load', () => {
        logger.log('✅ Tiles cargados correctamente')
      })
      
      tileLayer.addTo(map)
      
      logger.log('✅ Capa de tiles agregada')

      // Forzar invalidación del tamaño después de agregar tiles
      setTimeout(() => {
        map.invalidateSize()
      }, 200)

      // Agregar marcador personalizado
      const customIcon = L.divIcon({
        className: 'custom-property-marker',
        html: `<div style="background-color: #ef4444; width: 32px; height: 32px; border-radius: 50%; border: 4px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.3); cursor: pointer;"></div>`,
        iconSize: [32, 32],
        iconAnchor: [16, 16],
      })

      const marker = L.marker([coords.lat, coords.lon], { icon: customIcon }).addTo(map)

      // Popup con información
      marker.bindPopup(`
        <div style="min-width: 200px; padding: 8px;">
          <h3 style="font-weight: bold; margin-bottom: 8px; font-size: 14px;">${propertyTitle}</h3>
          <p style="margin: 4px 0; color: #666; font-size: 12px;">${address}</p>
          <a 
            href="https://www.google.com/maps/search/?api=1&query=${coords.lat},${coords.lon}" 
            target="_blank" 
            rel="noopener noreferrer"
            style="display: inline-block; margin-top: 8px; padding: 4px 12px; background: #3b82f6; color: white; text-decoration: none; border-radius: 4px; font-size: 12px;">
            Ver en Google Maps
          </a>
        </div>
      `)

      // Abrir popup automáticamente
      marker.openPopup()

      markerRef.current = marker
      mapInstanceRef.current = map
      setIsLoading(false)
      logger.log('✅ Mapa cargado exitosamente')
    } catch (error) {
      logger.error('❌ Error cargando mapa:', error)
      const errorMessage = error instanceof Error ? error.message : 'Error desconocido'
      setError(`Error al cargar el mapa: ${errorMessage}`)
      setIsLoading(false)
    }
  }, [showMap, address, propertyTitle])

  // Limpiar cuando se desmonte
  useEffect(() => {
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove()
        mapInstanceRef.current = null
      }
      if (markerRef.current) {
        markerRef.current.remove()
        markerRef.current = null
      }
    }
  }, [])

  // Cargar mapa automáticamente al montar el componente
  useEffect(() => {
    if (!showMap || !address) {
      logger.log('⏸️ No se carga el mapa:', { showMap, address })
      return
    }

    logger.log('🔄 Efecto de carga del mapa iniciado')

    // Función para intentar cargar con múltiples reintentos
    const attemptLoad = (attempt: number = 1, maxAttempts: number = 10) => {
      logger.log(`🔍 Intento ${attempt}/${maxAttempts} - ref disponible:`, !!mapRef.current, 'ready:', mapContainerReady.current)
      
      // Verificar si el elemento existe en el DOM usando querySelector como respaldo
      const containerElement = document.getElementById('property-map-container')
      
      if (mapRef.current || containerElement) {
        if (containerElement && !mapRef.current) {
          // Si encontramos el elemento pero el ref no está, asignarlo
          ;(mapRef as any).current = containerElement as HTMLDivElement
          mapContainerReady.current = true
          logger.log('✅ Ref asignado desde DOM')
        }
        
        if (mapRef.current) {
          logger.log('🚀 Iniciando carga del mapa...')
          loadMap()
          return
        }
      }
      
      // Si no está disponible, reintentar
      if (attempt < maxAttempts) {
        logger.warn(`⚠️ Ref no disponible en intento ${attempt}, reintentando en 300ms...`)
        setTimeout(() => {
          attemptLoad(attempt + 1, maxAttempts)
        }, 300)
      } else {
        logger.error('❌ mapRef.current es null después de todos los reintentos')
        setError('Error al inicializar el mapa. Por favor, recarga la página.')
        setIsLoading(false)
      }
    }

    // Esperar un poco para que React renderice el componente
    const timer = setTimeout(() => {
      attemptLoad()
    }, 300)

    // También intentar después de un delay más largo como respaldo
    const retryTimer = setTimeout(() => {
      if (!mapInstanceRef.current) {
        logger.log('🚀 Carga diferida del mapa (respaldo)...')
        attemptLoad(1, 5)
      }
    }, 2000)

    return () => {
      clearTimeout(timer)
      clearTimeout(retryTimer)
    }
  }, [showMap, address, loadMap])

  const openInGoogleMaps = () => {
    if (coordinates) {
      window.open(
        `https://www.google.com/maps/search/?api=1&query=${coordinates.lat},${coordinates.lon}`,
        '_blank',
        'noopener,noreferrer',
      )
    }
  }

  const openInOpenStreetMap = () => {
    if (coordinates) {
      window.open(
        `https://www.openstreetmap.org/?mlat=${coordinates.lat}&mlon=${coordinates.lon}&zoom=15`,
        '_blank',
        'noopener,noreferrer',
      )
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" aria-hidden="true" />
            Ubicación
          </CardTitle>
          <div className="flex gap-2">
            {!showMap ? (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowMap(true)}
                className="h-8 text-xs"
                aria-label="Mostrar mapa de ubicación"
              >
                <MapIcon className="mr-1 h-3 w-3" aria-hidden="true" />
                Ver Mapa
              </Button>
            ) : coordinates && (
              <>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={openInGoogleMaps}
                  className="h-8 text-xs"
                  aria-label="Abrir en Google Maps"
                >
                  <ExternalLink className="mr-1 h-3 w-3" aria-hidden="true" />
                  Google Maps
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={openInOpenStreetMap}
                  className="h-8 text-xs"
                  aria-label="Abrir en OpenStreetMap"
                >
                  <ExternalLink className="mr-1 h-3 w-3" aria-hidden="true" />
                  OSM
                </Button>
              </>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <p className="text-sm text-muted-foreground">
            <MapPin className="mr-1 inline h-4 w-4" aria-hidden="true" />
            {address}
          </p>

          {!showMap ? (
            <div className="flex h-[200px] flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted">
              <MapIcon className="mb-2 h-12 w-12 text-muted-foreground" aria-hidden="true" />
              <p className="mb-2 text-sm font-medium text-muted-foreground">Ver ubicación en el mapa</p>
              <Button
                variant="outline"
                onClick={() => setShowMap(true)}
                aria-label="Cargar mapa de ubicación"
              >
                <MapIcon className="mr-2 h-4 w-4" aria-hidden="true" />
                Cargar Mapa
              </Button>
            </div>
          ) : (
            <>
              {/* Contenedor del mapa - SIEMPRE presente en el DOM cuando showMap es true */}
              {showMap && (
                <div className="relative">
                  <div
                    ref={setMapContainerRef}
                    className="h-[400px] w-full rounded-lg border-2 border-border bg-muted/20 overflow-hidden"
                    style={{ 
                      minHeight: '400px',
                      maxHeight: '400px',
                      width: '100%',
                      position: 'relative',
                      zIndex: 1,
                      display: 'block',
                      visibility: 'visible'
                    }}
                    role="application"
                    aria-label={`Mapa de ubicación de ${propertyTitle}`}
                    id="property-map-container"
                  />

                  {/* Mostrar loading solo si está cargando y no hay mapa todavía */}
                  {isLoading && !mapInstanceRef.current && (
                    <div className="absolute inset-0 flex items-center justify-center bg-muted/80 rounded-lg z-10" role="status" aria-label="Cargando mapa">
                      <div className="flex flex-col items-center gap-2">
                        <Loader2 className="h-8 w-8 animate-spin text-primary" aria-hidden="true" />
                        <span className="text-sm text-muted-foreground">Cargando mapa...</span>
                      </div>
                      <span className="sr-only">Cargando mapa de ubicación</span>
                    </div>
                  )}

                  {/* Mostrar error solo si hay error y no hay mapa */}
                  {error && !mapInstanceRef.current && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/95 rounded-lg z-10 border-2 border-dashed border-muted">
                      <MapPin className="mb-2 h-12 w-12 text-muted-foreground" aria-hidden="true" />
                      <p className="text-sm text-muted-foreground">{error}</p>
                      <p className="mt-2 text-xs text-muted-foreground">
                        Puedes buscar la dirección manualmente en{' '}
                        <a
                          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:underline"
                        >
                          Google Maps
                        </a>
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Información adicional solo cuando el mapa está cargado */}
              {mapInstanceRef.current && (
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground mt-2">
                  <p>
                    Haz clic en el marcador para ver más información o usa los botones para abrir en otros mapas
                  </p>
                  <p className="text-[10px]">
                    Mapa por{' '}
                    <a
                      href="https://www.openstreetmap.org/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline"
                    >
                      OpenStreetMap
                    </a>
                  </p>
                </div>
              )}

              {/* Información adicional solo cuando el mapa está cargado */}
              {mapInstanceRef.current && (
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground mt-2">
                  <p>
                    Haz clic en el marcador para ver más información o usa los botones para abrir en otros mapas
                  </p>
                  <p className="text-[10px]">
                    Mapa por{' '}
                    <a
                      href="https://www.openstreetmap.org/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline"
                    >
                      OpenStreetMap
                    </a>
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

