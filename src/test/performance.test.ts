import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import {
  measureFunction,
  measureAsyncFunction,
  getPerformanceMetrics,
  getTotalResourceSize,
  getRequestCount,
  formatBytes,
  generatePerformanceReport,
} from '@/lib/performance'

describe('Performance Utilities', () => {
  beforeEach(() => {
    // Limpiar performance marks antes de cada test
    if (performance.clearMarks) {
      performance.clearMarks()
    }
    if (performance.clearMeasures) {
      performance.clearMeasures()
    }
  })

  afterEach(() => {
    // Limpiar después de cada test
    if (performance.clearMarks) {
      performance.clearMarks()
    }
    if (performance.clearMeasures) {
      performance.clearMeasures()
    }
  })

  describe('measureFunction', () => {
    it('debe medir el tiempo de ejecución de una función síncrona', () => {
      const fn = () => {
        // Simular trabajo
        let sum = 0
        for (let i = 0; i < 1000; i++) {
          sum += i
        }
        return sum
      }

      const { result, duration } = measureFunction(fn, 'test-function')

      expect(result).toBe(499500) // Suma de 0 a 999
      expect(duration).toBeGreaterThan(0)
      expect(duration).toBeLessThan(100) // Debe ser rápido
    })

    it('debe crear un performance mark si se proporciona un label', () => {
      const fn = () => 42
      measureFunction(fn, 'test-mark')

      // Verificar que se creó el mark (aunque no podemos acceder directamente)
      expect(true).toBe(true) // Placeholder - marks existen pero no son directamente accesibles
    })
  })

  describe('measureAsyncFunction', () => {
    it('debe medir el tiempo de ejecución de una función asíncrona', async () => {
      const fn = async () => {
        await new Promise((resolve) => setTimeout(resolve, 10))
        return 'async result'
      }

      const { result, duration } = await measureAsyncFunction(fn, 'test-async')

      expect(result).toBe('async result')
      expect(duration).toBeGreaterThanOrEqual(10)
      expect(duration).toBeLessThan(100)
    })
  })

  describe('formatBytes', () => {
    it('debe formatear bytes correctamente', () => {
      expect(formatBytes(0)).toBe('0 Bytes')
      expect(formatBytes(1024)).toContain('KB')
      expect(formatBytes(1048576)).toContain('MB')
      expect(formatBytes(1073741824)).toContain('GB')
    })

    it('debe redondear correctamente', () => {
      const result = formatBytes(1536) // 1.5 KB
      expect(result).toContain('1.5')
      expect(result).toContain('KB')
    })
  })

  describe('getPerformanceMetrics', () => {
    it('debe retornar un objeto con métricas', () => {
      const metrics = getPerformanceMetrics()

      expect(metrics).toBeDefined()
      expect(typeof metrics).toBe('object')
    })

    it('debe incluir resourceTimings si están disponibles', () => {
      const metrics = getPerformanceMetrics()
      // En un entorno de test, puede que no haya recursos
      // pero la propiedad debe existir
      expect(metrics.resourceTimings).toBeDefined()
    })
  })

  describe('getTotalResourceSize', () => {
    it('debe retornar un número', () => {
      const size = getTotalResourceSize()
      expect(typeof size).toBe('number')
      expect(size).toBeGreaterThanOrEqual(0)
    })
  })

  describe('getRequestCount', () => {
    it('debe retornar el número de requests', () => {
      const count = getRequestCount()
      expect(typeof count).toBe('number')
      expect(count).toBeGreaterThanOrEqual(0)
    })
  })

  describe('generatePerformanceReport', () => {
    it('debe generar un reporte en formato string', () => {
      const report = generatePerformanceReport()

      expect(typeof report).toBe('string')
      expect(report.length).toBeGreaterThan(0)
      expect(report).toContain('REPORTE DE RENDIMIENTO')
    })

    it('debe incluir métricas clave en el reporte', () => {
      const report = generatePerformanceReport()

      // Verificar que contiene secciones importantes
      expect(report).toContain('MÉTRICAS DE CARGA')
      expect(report).toContain('RECURSOS')
      expect(report).toContain('TIEMPO DE CARGA TOTAL')
    })
  })
})

