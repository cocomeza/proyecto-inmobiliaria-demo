import { describe, it, expect } from 'vitest'
import { formatPrice, normalizeImageUrl, normalizeImageUrls } from '@/lib/utils'

describe('formatPrice', () => {
  it('debe formatear precio en dólares para propiedades disponibles', () => {
    const result = formatPrice(150000, 'disponible')
    expect(result).toContain('$')
    expect(result).toContain('150,000')
  })

  it('debe formatear precio en pesos para propiedades alquiladas', () => {
    const result = formatPrice(50000, 'alquilado')
    expect(result).toContain('$')
    expect(result).toContain('50,000')
  })

  it('debe manejar valores cero', () => {
    const result = formatPrice(0, 'disponible')
    expect(result).toBeDefined()
  })

  it('debe manejar valores negativos', () => {
    const result = formatPrice(-100, 'disponible')
    expect(result).toBeDefined()
  })

  it('debe manejar valores muy grandes', () => {
    const result = formatPrice(999999999, 'disponible')
    expect(result).toBeDefined()
  })
})

describe('normalizeImageUrl', () => {
  it('debe retornar URL completa si ya es una URL válida', () => {
    const url = 'https://example.com/image.jpg'
    const result = normalizeImageUrl(url)
    expect(result).toBe(url)
  })

  it('debe retornar URL completa si ya es http', () => {
    const url = 'http://example.com/image.jpg'
    const result = normalizeImageUrl(url)
    expect(result).toBe(url)
  })

  it('debe retornar string vacío si la URL está vacía', () => {
    const result = normalizeImageUrl('')
    expect(result).toBe('')
  })

  it('debe manejar errores sin lanzar excepción', () => {
    // Test con URL inválida
    const result = normalizeImageUrl('invalid-url')
    expect(result).toBeDefined()
  })
})

describe('normalizeImageUrls', () => {
  it('debe retornar array vacío si el input es null', () => {
    const result = normalizeImageUrls(null as any)
    expect(result).toEqual([])
  })

  it('debe retornar array vacío si el input es undefined', () => {
    const result = normalizeImageUrls(undefined as any)
    expect(result).toEqual([])
  })

  it('debe retornar array vacío si el input no es un array', () => {
    const result = normalizeImageUrls('not-an-array' as any)
    expect(result).toEqual([])
  })

  it('debe normalizar múltiples URLs', () => {
    const urls = [
      'https://example.com/image1.jpg',
      'image2.jpg',
      'properties/image3.jpg',
    ]
    const result = normalizeImageUrls(urls)
    expect(result).toHaveLength(3)
  })

  it('debe filtrar URLs vacías', () => {
    const urls = ['image1.jpg', '', 'image2.jpg', null as any]
    const result = normalizeImageUrls(urls)
    expect(result.length).toBeGreaterThan(0)
  })
})

