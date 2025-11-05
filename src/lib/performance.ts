/**
 * Utilidades para medir y monitorear el rendimiento de la aplicación
 */

export interface PerformanceMetrics {
  // Métricas de carga de página
  timeToFirstByte?: number
  firstContentfulPaint?: number
  largestContentfulPaint?: number
  timeToInteractive?: number
  totalBlockingTime?: number
  cumulativeLayoutShift?: number
  
  // Métricas de recursos
  resourceTimings?: PerformanceResourceTiming[]
  imageLoadTimes?: number[]
  
  // Métricas de memoria
  memoryUsage?: {
    usedJSHeapSize?: number
    totalJSHeapSize?: number
    jsHeapSizeLimit?: number
  }
  
  // Métricas de red
  networkTimings?: {
    dns?: number
    tcp?: number
    request?: number
    response?: number
  }
}

/**
 * Obtiene métricas de rendimiento de la página actual
 */
export function getPerformanceMetrics(): PerformanceMetrics {
  const metrics: PerformanceMetrics = {}

  // Métricas de navegación
  if (performance.getEntriesByType) {
    const navigationEntries = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[]
    if (navigationEntries.length > 0) {
      const nav = navigationEntries[0]
      metrics.timeToFirstByte = nav.responseStart - nav.requestStart
      metrics.networkTimings = {
        dns: nav.domainLookupEnd - nav.domainLookupStart,
        tcp: nav.connectEnd - nav.connectStart,
        request: nav.responseStart - nav.requestStart,
        response: nav.responseEnd - nav.responseStart,
      }
    }
  }

  // Métricas de pintado
  if (performance.getEntriesByType) {
    const paintEntries = performance.getEntriesByType('paint') as PerformancePaintTiming[]
    paintEntries.forEach((entry) => {
      if (entry.name === 'first-contentful-paint') {
        metrics.firstContentfulPaint = entry.startTime
      }
    })
  }

  // Largest Contentful Paint
  if ('PerformanceObserver' in window) {
    try {
      const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries()
        const lastEntry = entries[entries.length - 1] as any
        if (lastEntry) {
          metrics.largestContentfulPaint = lastEntry.renderTime || lastEntry.loadTime
        }
      })
      observer.observe({ entryTypes: ['largest-contentful-paint'] })
      
      // Desconectar después de 10 segundos
      setTimeout(() => observer.disconnect(), 10000)
    } catch (e) {
      // LCP no soportado
    }
  }

  // Cumulative Layout Shift
  let clsValue = 0
  if ('PerformanceObserver' in window) {
    try {
      const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries() as any[]
        entries.forEach((entry: any) => {
          if (!entry.hadRecentInput) {
            clsValue += entry.value
          }
        })
        metrics.cumulativeLayoutShift = clsValue
      })
      observer.observe({ entryTypes: ['layout-shift'] })
      
      // Desconectar después de 10 segundos
      setTimeout(() => observer.disconnect(), 10000)
    } catch (e) {
      // CLS no soportado
    }
  }

  // Resource timings
  if (performance.getEntriesByType) {
    const resourceEntries = performance.getEntriesByType('resource') as PerformanceResourceTiming[]
    metrics.resourceTimings = resourceEntries
    
    // Filtrar tiempos de carga de imágenes
    const imageEntries = resourceEntries.filter(
      (entry) => entry.initiatorType === 'img' || entry.name.match(/\.(jpg|jpeg|png|gif|webp|svg)/i)
    )
    metrics.imageLoadTimes = imageEntries.map((entry) => entry.duration)
  }

  // Memory usage (si está disponible)
  if ('memory' in performance) {
    const memory = (performance as any).memory
    metrics.memoryUsage = {
      usedJSHeapSize: memory.usedJSHeapSize,
      totalJSHeapSize: memory.totalJSHeapSize,
      jsHeapSizeLimit: memory.jsHeapSizeLimit,
    }
  }

  return metrics
}

/**
 * Mide el tiempo de ejecución de una función
 */
export function measureFunction<T>(
  fn: () => T,
  label?: string
): { result: T; duration: number } {
  const start = performance.now()
  const result = fn()
  const end = performance.now()
  const duration = end - start

  if (label) {
    performance.mark(`${label}-start`)
    performance.mark(`${label}-end`)
    performance.measure(label, `${label}-start`, `${label}-end`)
  }

  return { result, duration }
}

/**
 * Mide el tiempo de ejecución de una función asíncrona
 */
export async function measureAsyncFunction<T>(
  fn: () => Promise<T>,
  label?: string
): Promise<{ result: T; duration: number }> {
  const start = performance.now()
  const result = await fn()
  const end = performance.now()
  const duration = end - start

  if (label) {
    performance.mark(`${label}-start`)
    performance.mark(`${label}-end`)
    performance.measure(label, `${label}-start`, `${label}-end`)
  }

  return { result, duration }
}

/**
 * Obtiene métricas de un recurso específico
 */
export function getResourceMetrics(url: string): PerformanceResourceTiming | null {
  const resources = performance.getEntriesByType('resource') as PerformanceResourceTiming[]
  const resource = resources.find((r) => r.name.includes(url))
  return resource || null
}

/**
 * Obtiene el tamaño total de recursos cargados
 */
export function getTotalResourceSize(): number {
  const resources = performance.getEntriesByType('resource') as PerformanceResourceTiming[]
  return resources.reduce((total, resource) => {
    return total + (resource.transferSize || 0)
  }, 0)
}

/**
 * Obtiene el número de requests HTTP
 */
export function getRequestCount(): number {
  const resources = performance.getEntriesByType('resource') as PerformanceResourceTiming[]
  return resources.length
}

/**
 * Formatea bytes a formato legible
 */
export function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i]
}

/**
 * Genera un reporte de rendimiento
 */
export function generatePerformanceReport(): string {
  const metrics = getPerformanceMetrics()
  const totalSize = getTotalResourceSize()
  const requestCount = getRequestCount()

  const report = `
📊 REPORTE DE RENDIMIENTO
========================

⏱️ MÉTRICAS DE CARGA:
- Time to First Byte (TTFB): ${metrics.timeToFirstByte?.toFixed(2) || 'N/A'} ms
- First Contentful Paint (FCP): ${metrics.firstContentfulPaint?.toFixed(2) || 'N/A'} ms
- Largest Contentful Paint (LCP): ${metrics.largestContentfulPaint?.toFixed(2) || 'N/A'} ms
- Cumulative Layout Shift (CLS): ${metrics.cumulativeLayoutShift?.toFixed(4) || 'N/A'}

📦 RECURSOS:
- Total de requests: ${requestCount}
- Tamaño total: ${formatBytes(totalSize)}
- Imágenes cargadas: ${metrics.imageLoadTimes?.length || 0}
- Tiempo promedio de carga de imágenes: ${metrics.imageLoadTimes && metrics.imageLoadTimes.length > 0 
  ? (metrics.imageLoadTimes.reduce((a, b) => a + b, 0) / metrics.imageLoadTimes.length).toFixed(2) 
  : 'N/A'} ms

🌐 RED:
${metrics.networkTimings ? `
- DNS: ${metrics.networkTimings.dns?.toFixed(2) || 'N/A'} ms
- TCP: ${metrics.networkTimings.tcp?.toFixed(2) || 'N/A'} ms
- Request: ${metrics.networkTimings.request?.toFixed(2) || 'N/A'} ms
- Response: ${metrics.networkTimings.response?.toFixed(2) || 'N/A'} ms
` : 'N/A'}

💾 MEMORIA:
${metrics.memoryUsage ? `
- Usado: ${formatBytes(metrics.memoryUsage.usedJSHeapSize || 0)}
- Total: ${formatBytes(metrics.memoryUsage.totalJSHeapSize || 0)}
- Límite: ${formatBytes(metrics.memoryUsage.jsHeapSizeLimit || 0)}
` : 'N/A'}

⏱️ TIEMPO DE CARGA TOTAL: ${performance.timing ? 
  (performance.timing.loadEventEnd - performance.timing.navigationStart).toFixed(2) 
  : 'N/A'} ms
`

  return report
}

