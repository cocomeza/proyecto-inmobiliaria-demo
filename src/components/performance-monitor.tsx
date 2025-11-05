import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Activity, RefreshCw, Download } from 'lucide-react'
import {
  getPerformanceMetrics,
  generatePerformanceReport,
  formatBytes,
  getTotalResourceSize,
  getRequestCount,
} from '@/lib/performance'
import { logger } from '@/lib/logger'

interface PerformanceMonitorProps {
  show?: boolean
  onClose?: () => void
}

/**
 * Componente para monitorear el rendimiento en tiempo real
 * Solo visible en desarrollo
 */
export function PerformanceMonitor({ show = false, onClose }: PerformanceMonitorProps) {
  const [metrics, setMetrics] = useState<any>(null)
  const [isVisible, setIsVisible] = useState(show)

  // Solo mostrar en desarrollo
  if (process.env.NODE_ENV !== 'development') {
    return null
  }

  const updateMetrics = () => {
    const newMetrics = getPerformanceMetrics()
    setMetrics(newMetrics)
    logger.log('📊 Métricas de rendimiento actualizadas:', newMetrics)
  }

  useEffect(() => {
    if (isVisible) {
      // Actualizar métricas inicialmente
      updateMetrics()

      // Actualizar cada 2 segundos
      const interval = setInterval(updateMetrics, 2000)

      return () => clearInterval(interval)
    }
  }, [isVisible])

  const handleExport = () => {
    const report = generatePerformanceReport()
    const blob = new Blob([report], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `performance-report-${Date.now()}.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  if (!isVisible) {
    return (
      <Button
        variant="outline"
        size="sm"
        onClick={() => setIsVisible(true)}
        className="fixed bottom-4 right-4 z-50"
        aria-label="Mostrar monitor de rendimiento"
      >
        <Activity className="h-4 w-4" />
      </Button>
    )
  }

  const totalSize = getTotalResourceSize()
  const requestCount = getRequestCount()
  const memoryUsage = metrics?.memoryUsage

  return (
    <Card className="fixed bottom-4 right-4 z-50 w-80 max-h-96 overflow-y-auto border-2 border-primary shadow-xl">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm flex items-center gap-2">
            <Activity className="h-4 w-4" />
            Monitor de Rendimiento
          </CardTitle>
          <div className="flex gap-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleExport}
              className="h-6 w-6 p-0"
              aria-label="Exportar reporte"
            >
              <Download className="h-3 w-3" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={updateMetrics}
              className="h-6 w-6 p-0"
              aria-label="Actualizar métricas"
            >
              <RefreshCw className="h-3 w-3" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setIsVisible(false)
                onClose?.()
              }}
              className="h-6 w-6 p-0"
              aria-label="Cerrar monitor"
            >
              ×
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3 text-xs">
        {metrics ? (
          <>
            <div>
              <h4 className="font-semibold mb-1">⏱️ Carga</h4>
              <div className="space-y-1 text-muted-foreground">
                <div>TTFB: {metrics.timeToFirstByte?.toFixed(0) || 'N/A'} ms</div>
                <div>FCP: {metrics.firstContentfulPaint?.toFixed(0) || 'N/A'} ms</div>
                <div>LCP: {metrics.largestContentfulPaint?.toFixed(0) || 'N/A'} ms</div>
                <div>CLS: {metrics.cumulativeLayoutShift?.toFixed(4) || 'N/A'}</div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-1">📦 Recursos</h4>
              <div className="space-y-1 text-muted-foreground">
                <div>Requests: {requestCount}</div>
                <div>Tamaño: {formatBytes(totalSize)}</div>
                <div>Imágenes: {metrics.imageLoadTimes?.length || 0}</div>
                {metrics.imageLoadTimes && metrics.imageLoadTimes.length > 0 && (
                  <div>
                    Avg: {(metrics.imageLoadTimes.reduce((a: number, b: number) => a + b, 0) / metrics.imageLoadTimes.length).toFixed(0)} ms
                  </div>
                )}
              </div>
            </div>

            {metrics.networkTimings && (
              <div>
                <h4 className="font-semibold mb-1">🌐 Red</h4>
                <div className="space-y-1 text-muted-foreground">
                  <div>DNS: {metrics.networkTimings.dns?.toFixed(0) || 'N/A'} ms</div>
                  <div>TCP: {metrics.networkTimings.tcp?.toFixed(0) || 'N/A'} ms</div>
                  <div>Request: {metrics.networkTimings.request?.toFixed(0) || 'N/A'} ms</div>
                  <div>Response: {metrics.networkTimings.response?.toFixed(0) || 'N/A'} ms</div>
                </div>
              </div>
            )}

            {memoryUsage && (
              <div>
                <h4 className="font-semibold mb-1">💾 Memoria</h4>
                <div className="space-y-1 text-muted-foreground">
                  <div>Usado: {formatBytes(memoryUsage.usedJSHeapSize || 0)}</div>
                  <div>Total: {formatBytes(memoryUsage.totalJSHeapSize || 0)}</div>
                  <div>Límite: {formatBytes(memoryUsage.jsHeapSizeLimit || 0)}</div>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="text-center text-muted-foreground">Cargando métricas...</div>
        )}
      </CardContent>
    </Card>
  )
}

