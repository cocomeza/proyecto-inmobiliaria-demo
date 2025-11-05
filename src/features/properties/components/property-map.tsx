import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Property } from '@/types/property.types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { MapPin, Loader2 } from 'lucide-react'
import { formatPrice } from '@/lib/utils'

interface PropertyMapProps {
  properties: Property[]
  selectedPropertyId?: string
}

export function PropertyMap({ properties, selectedPropertyId }: PropertyMapProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<any>(null)
  const markersRef = useRef<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    if (!mapRef.current || properties.length === 0) {
      setIsLoading(false)
      return
    }

    // Función para geocodificar direcciones usando Nominatim (OpenStreetMap)
    const geocodeAddress = async (address: string): Promise<{ lat: number; lon: number } | null> => {
      try {
        const response = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}&limit=1`,
          {
            headers: {
              'User-Agent': 'InmobiliariaApp/1.0',
            },
          },
        )
        const data = await response.json()
        if (data && data.length > 0) {
          return {
            lat: parseFloat(data[0].lat),
            lon: parseFloat(data[0].lon),
          }
        }
      } catch (error) {
        console.error('Error geocodificando:', error)
      }
      return null
    }

    // Cargar Leaflet dinámicamente
    const loadMap = async () => {
      try {
        setIsLoading(true)
        
        // Cargar CSS de Leaflet
        if (!document.querySelector('link[href*="leaflet.css"]')) {
          const link = document.createElement('link')
          link.rel = 'stylesheet'
          link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css'
          document.head.appendChild(link)
        }

        // Cargar Leaflet JS
        if (!(window as any).L) {
          await new Promise((resolve) => {
            const script = document.createElement('script')
            script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'
            script.onload = resolve
            document.head.appendChild(script)
          })
        }

        const L = (window as any).L
        await initializeMap(L)
      } catch (error) {
        console.error('Error cargando mapa:', error)
        setIsLoading(false)
      }
    }

    const initializeMap = async (L: any) => {
      if (!mapRef.current) return

      // Limpiar mapa anterior si existe
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove()
        mapInstanceRef.current = null
      }
      markersRef.current.forEach((marker) => marker.remove())
      markersRef.current = []

      // Geocodificar todas las direcciones
      const coordinates = await Promise.all(
        properties.map(async (property) => {
          const coords = await geocodeAddress(property.address)
          return { property, coords }
        }),
      )

      const validCoordinates = coordinates.filter((item) => item.coords !== null)

      if (validCoordinates.length === 0) {
        if (mapRef.current) {
          mapRef.current.innerHTML = '<p class="p-4 text-center text-muted-foreground">No se pudieron geocodificar las direcciones</p>'
        }
        setIsLoading(false)
        return
      }

      // Crear mapa centrado en la primera propiedad válida
      const firstCoords = validCoordinates[0].coords!
      const map = L.map(mapRef.current, {
        zoomControl: true,
      }).setView([firstCoords.lat, firstCoords.lon], 12)

      // Agregar capa de OpenStreetMap
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19,
      }).addTo(map)

      // Agregar marcadores
      validCoordinates.forEach(({ property, coords }) => {
        if (!coords) return

        const isSelected = property.id === selectedPropertyId
        const markerColor = isSelected ? '#ef4444' : '#3b82f6'
        
        const marker = L.marker([coords.lat, coords.lon], {
          icon: L.divIcon({
            className: 'custom-marker',
            html: `<div style="background-color: ${markerColor}; width: 24px; height: 24px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3); cursor: pointer;"></div>`,
            iconSize: [24, 24],
            iconAnchor: [12, 12],
          }),
        }).addTo(map)

        const popupContent = `
          <div style="min-width: 200px; padding: 8px;">
            <h3 style="font-weight: bold; margin-bottom: 8px; font-size: 14px;">${property.title}</h3>
            <p style="margin: 4px 0; color: #666; font-size: 12px;">${property.address}</p>
            <p style="margin: 4px 0; font-weight: bold; color: #3b82f6; font-size: 14px;">${formatPrice(property.price, property.status)}</p>
            <button 
              onclick="window.location.href='/propiedades/${property.id}'" 
              style="margin-top: 8px; padding: 6px 12px; background: #3b82f6; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 12px; width: 100%;">
              Ver detalles
            </button>
          </div>
        `

        marker.bindPopup(popupContent)

        marker.on('click', () => {
          navigate(`/propiedades/${property.id}`)
        })

        markersRef.current.push(marker)
      })

      // Ajustar vista para mostrar todos los marcadores
      if (validCoordinates.length > 1) {
        const bounds = L.latLngBounds(
          validCoordinates.map((item) => [item.coords!.lat, item.coords!.lon]),
        )
        map.fitBounds(bounds, { padding: [50, 50] })
      }

      mapInstanceRef.current = map
      setIsLoading(false)
    }

    loadMap()

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove()
        mapInstanceRef.current = null
      }
      markersRef.current = []
    }
  }, [properties, selectedPropertyId, navigate])

  if (properties.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            Mapa de Ubicaciones
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="py-8 text-center text-muted-foreground">
            No hay propiedades para mostrar en el mapa
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MapPin className="h-5 w-5" aria-hidden="true" />
          Mapa de Ubicaciones
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex h-[400px] items-center justify-center" role="status" aria-label="Cargando mapa">
            <Loader2 className="h-8 w-8 animate-spin text-primary" aria-hidden="true" />
            <span className="sr-only">Cargando mapa de ubicaciones</span>
          </div>
        ) : (
          <>
            <div 
              ref={mapRef} 
              className="h-[400px] w-full rounded-lg md:h-[500px]" 
              style={{ minHeight: '400px' }}
              role="application"
              aria-label="Mapa interactivo de ubicaciones de propiedades"
            />
            <p className="mt-2 text-xs text-muted-foreground">
              Haz clic en los marcadores para ver más información y navegar a la propiedad
            </p>
          </>
        )}
      </CardContent>
    </Card>
  )
}

