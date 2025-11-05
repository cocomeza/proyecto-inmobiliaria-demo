import { useState } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'

interface ImageGalleryProps {
  images: string[]
  title: string
}

export function ImageGallery({ images, title }: ImageGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)

  if (!images || images.length === 0) return null

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))
  }

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
  }

  const goToImage = (index: number) => {
    setCurrentIndex(index)
  }

  // Auto-play opcional (descomentar si quieres que cambie automáticamente)
  // useEffect(() => {
  //   if (lightboxOpen) return
  //   const interval = setInterval(goToNext, 5000)
  //   return () => clearInterval(interval)
  // }, [currentIndex, lightboxOpen])

  return (
    <>
      <div className="relative w-full space-y-4">
        {/* Imagen principal */}
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-muted">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentIndex}
              src={images[currentIndex]}
              alt={`${title} - ${currentIndex + 1}`}
              className="h-full w-full cursor-pointer object-cover"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              onClick={() => setLightboxOpen(true)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setLightboxOpen(true)
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Abrir imagen ${currentIndex + 1} de ${images.length} en vista ampliada`}
              onError={(e) => {
                console.error('❌ Error al cargar imagen:', images[currentIndex])
                const target = e.target as HTMLImageElement
                target.style.display = 'none'
              }}
              loading="lazy"
              decoding="async"
            />
          </AnimatePresence>

          {/* Botones de navegación */}
          {images.length > 1 && (
            <>
              <Button
                variant="ghost"
                size="icon"
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 text-white hover:bg-black/70 min-w-[44px] min-h-[44px]"
                onClick={(e) => {
                  e.stopPropagation()
                  goToPrevious()
                }}
                aria-label="Imagen anterior"
              >
                <ChevronLeft className="h-6 w-6" aria-hidden="true" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 text-white hover:bg-black/70 min-w-[44px] min-h-[44px]"
                onClick={(e) => {
                  e.stopPropagation()
                  goToNext()
                }}
                aria-label="Imagen siguiente"
              >
                <ChevronRight className="h-6 w-6" aria-hidden="true" />
              </Button>
            </>
          )}

          {/* Contador de imágenes */}
          {images.length > 1 && (
            <div className="absolute bottom-4 right-4 rounded-full bg-black/70 px-3 py-1.5 text-sm text-white">
              {currentIndex + 1} / {images.length}
            </div>
          )}

          {/* Indicadores de puntos */}
          {images.length > 1 && images.length <= 10 && (
            <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2" role="tablist" aria-label="Navegación de imágenes">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={(e) => {
                    e.stopPropagation()
                    goToImage(index)
                  }}
                  className={`h-2 rounded-full transition-all min-w-[8px] min-h-[8px] ${
                    index === currentIndex
                      ? 'w-8 bg-white'
                      : 'w-2 bg-white/50 hover:bg-white/75'
                  }`}
                  aria-label={`Ir a imagen ${index + 1} de ${images.length}`}
                  aria-selected={index === currentIndex}
                  role="tab"
                />
              ))}
            </div>
          )}
        </div>

        {/* Miniaturas (scroll horizontal) */}
        {images.length > 1 && (
          <div className="relative">
            <div 
              className="flex gap-2 overflow-x-auto pb-2 [&::-webkit-scrollbar]:hidden" 
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => goToImage(index)}
                  className={`relative flex-shrink-0 overflow-hidden rounded-lg transition-all ${
                    index === currentIndex
                      ? 'ring-2 ring-primary ring-offset-2'
                      : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${title} miniatura ${index + 1}`}
                    className="h-20 w-32 object-cover md:h-24 md:w-40"
                    onError={(e) => {
                      console.error('❌ Error al cargar miniatura:', image)
                      const target = e.target as HTMLImageElement
                      target.style.display = 'none'
                    }}
                    loading="lazy"
                  />
                  {index === currentIndex && (
                    <div className="absolute inset-0 bg-primary/20" />
                  )}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox (modal a pantalla completa) */}
      <AnimatePresence>
            {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4"
            onClick={() => setLightboxOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Vista ampliada de imágenes"
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                setLightboxOpen(false)
              }
            }}
          >
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-4 top-4 z-10 text-white hover:bg-white/20 min-w-[44px] min-h-[44px]"
              onClick={() => setLightboxOpen(false)}
              aria-label="Cerrar vista ampliada"
            >
              <X className="h-6 w-6" aria-hidden="true" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="absolute left-4 z-10 text-white hover:bg-white/20 min-w-[44px] min-h-[44px]"
              onClick={(e) => {
                e.stopPropagation()
                goToPrevious()
              }}
              aria-label="Imagen anterior"
            >
              <ChevronLeft className="h-8 w-8" aria-hidden="true" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="absolute right-16 top-4 z-10 text-white hover:bg-white/20 min-w-[44px] min-h-[44px]"
              onClick={(e) => {
                e.stopPropagation()
                goToNext()
              }}
              aria-label="Imagen siguiente"
            >
              <ChevronRight className="h-8 w-8" aria-hidden="true" />
            </Button>

            <motion.img
              key={currentIndex}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              src={images[currentIndex]}
              alt={`${title} - Imagen ${currentIndex + 1} de ${images.length}`}
              className="max-h-full max-w-full object-contain"
              onClick={(e) => e.stopPropagation()}
              onError={(e) => {
                console.error('❌ Error al cargar imagen en lightbox:', images[currentIndex])
                const target = e.target as HTMLImageElement
                target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%23ccc" width="400" height="300"/%3E%3Ctext fill="%23999" font-family="sans-serif" font-size="18" dy="10.5" font-weight="bold" x="50%25" y="50%25" text-anchor="middle"%3EError al cargar imagen%3C/text%3E%3C/svg%3E'
              }}
              loading="lazy"
              decoding="async"
            />

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white">
              {currentIndex + 1} / {images.length}
            </div>

            {/* Miniaturas en lightbox */}
            {images.length > 1 && (
              <div className="absolute bottom-16 left-1/2 flex -translate-x-1/2 gap-2 overflow-x-auto pb-2">
                {images.map((image, index) => (
                  <button
                    key={index}
                    onClick={(e) => {
                      e.stopPropagation()
                      goToImage(index)
                    }}
                    className={`relative flex-shrink-0 overflow-hidden rounded-lg transition-all ${
                      index === currentIndex
                        ? 'ring-2 ring-white'
                        : 'opacity-50 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${title} miniatura ${index + 1}`}
                      className="h-16 w-24 object-cover"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement
                        target.style.display = 'none'
                      }}
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
