import { test, expect } from '@playwright/test'

/**
 * Tests de rendimiento usando Playwright
 * Estos tests miden métricas clave de rendimiento
 */

test.describe('Performance Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Navegar a la página principal
    await page.goto('/')
  })

  test('debe cargar la página principal en menos de 3 segundos', async ({ page }) => {
    const startTime = Date.now()
    await page.waitForLoadState('networkidle')
    const loadTime = Date.now() - startTime

    expect(loadTime).toBeLessThan(3000)
  })

  test('debe tener un First Contentful Paint menor a 1.5 segundos', async ({ page }) => {
    const performanceTiming = JSON.parse(
      await page.evaluate(() => JSON.stringify(performance.getEntriesByType('paint')))
    )

    const fcp = performanceTiming.find((entry: any) => entry.name === 'first-contentful-paint')
    
    if (fcp) {
      expect(fcp.startTime).toBeLessThan(1500)
    }
  })

  test('debe cargar imágenes en menos de 2 segundos', async ({ page }) => {
    // Esperar a que las imágenes se carguen
    await page.waitForLoadState('networkidle')

    const imageLoadTimes = await page.evaluate(() => {
      const resources = performance.getEntriesByType('resource') as PerformanceResourceTiming[]
      const images = resources.filter(
        (r) => r.initiatorType === 'img' || r.name.match(/\.(jpg|jpeg|png|gif|webp|svg)/i)
      )
      return images.map((img) => img.duration)
    })

    imageLoadTimes.forEach((loadTime) => {
      expect(loadTime).toBeLessThan(2000)
    })
  })

  test('debe tener un tamaño total de recursos razonable', async ({ page }) => {
    await page.waitForLoadState('networkidle')

    const totalSize = await page.evaluate(() => {
      const resources = performance.getEntriesByType('resource') as PerformanceResourceTiming[]
      return resources.reduce((total, resource) => {
        return total + (resource.transferSize || 0)
      }, 0)
    })

    // Menos de 5MB para la página inicial
    expect(totalSize).toBeLessThan(5 * 1024 * 1024)
  })

  test('debe tener menos de 50 requests HTTP en la página principal', async ({ page }) => {
    await page.waitForLoadState('networkidle')

    const requestCount = await page.evaluate(() => {
      return performance.getEntriesByType('resource').length
    })

    expect(requestCount).toBeLessThan(50)
  })

  test('debe cargar la página de propiedades en menos de 3 segundos', async ({ page }) => {
    const startTime = Date.now()
    await page.goto('/propiedades')
    await page.waitForLoadState('networkidle')
    const loadTime = Date.now() - startTime

    expect(loadTime).toBeLessThan(3000)
  })

  test('debe tener un Time to First Byte menor a 500ms', async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('networkidle')

    const ttfb = await page.evaluate(() => {
      const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming
      return navigation.responseStart - navigation.requestStart
    })

    expect(ttfb).toBeLessThan(500)
  })

  test('debe tener un Cumulative Layout Shift menor a 0.1', async ({ page }) => {
    await page.goto('/')
    
    // Esperar un poco para que se registren los layout shifts
    await page.waitForTimeout(2000)

    const cls = await page.evaluate(() => {
      return new Promise((resolve) => {
        let clsValue = 0
        const observer = new PerformanceObserver((list) => {
          const entries = list.getEntries() as any[]
          entries.forEach((entry: any) => {
            if (!entry.hadRecentInput) {
              clsValue += entry.value
            }
          })
        })
        
        observer.observe({ entryTypes: ['layout-shift'] })
        
        setTimeout(() => {
          observer.disconnect()
          resolve(clsValue)
        }, 3000)
      })
    })

    expect(Number(cls)).toBeLessThan(0.1)
  })

  test('debe tener un tiempo de carga total menor a 4 segundos', async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('networkidle')

    const loadTime = await page.evaluate(() => {
      if (performance.timing) {
        return performance.timing.loadEventEnd - performance.timing.navigationStart
      }
      return 0
    })

    expect(loadTime).toBeLessThan(4000)
  })

  test('debe usar menos de 50MB de memoria heap', async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('networkidle')
    
    // Esperar un poco para que se estabilice la memoria
    await page.waitForTimeout(1000)

    const memoryUsage = await page.evaluate(() => {
      if ('memory' in performance) {
        const memory = (performance as any).memory
        return memory.usedJSHeapSize
      }
      return 0
    })

    if (memoryUsage > 0) {
      expect(memoryUsage).toBeLessThan(50 * 1024 * 1024) // 50MB
    }
  })
})

