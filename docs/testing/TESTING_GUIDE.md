# 🧪 Guía de Testing - Proyecto Inmobiliaria

## 📋 Resumen

Este documento describe cómo ejecutar y crear tests para el proyecto.

---

## 🚀 Ejecutar Tests

### Tests Unitarios (Vitest)
```bash
# Ejecutar todos los tests
npm run test

# Ejecutar tests en modo watch
npm run test -- --watch

# Ejecutar tests con UI
npm run test:ui

# Ejecutar tests con cobertura
npm run test -- --coverage
```

### Tests E2E (Playwright)
```bash
# Ejecutar tests E2E
npm run test:e2e

# Ejecutar tests E2E en modo UI
npm run test:e2e -- --ui

# Ejecutar tests E2E en modo debug
npm run test:e2e -- --debug
```

---

## 📝 Tests Existentes

### Tests Unitarios

1. **`src/test/utils.test.ts`**
   - Tests para `formatPrice`
   - Tests para `normalizeImageUrl`
   - Tests para `normalizeImageUrls`

2. **`src/test/contact-section.test.tsx`**
   - Tests del componente ContactSection
   - Validación de formulario
   - Integración con WhatsApp

---

## ✍️ Crear Nuevos Tests

### Estructura de un Test

```typescript
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MyComponent } from './my-component'

describe('MyComponent', () => {
  it('debe renderizar correctamente', () => {
    render(<MyComponent />)
    expect(screen.getByText('Hello')).toBeInTheDocument()
  })
})
```

### Testing de Componentes

```typescript
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

describe('FormComponent', () => {
  it('debe validar inputs', async () => {
    const user = userEvent.setup()
    render(<FormComponent />)
    
    const input = screen.getByLabelText('Email')
    await user.type(input, 'invalid-email')
    
    await waitFor(() => {
      expect(screen.getByText('Email inválido')).toBeInTheDocument()
    })
  })
})
```

### Testing de Hooks

```typescript
import { renderHook, act } from '@testing-library/react'
import { useMyHook } from './use-my-hook'

describe('useMyHook', () => {
  it('debe inicializar correctamente', () => {
    const { result } = renderHook(() => useMyHook())
    expect(result.current.value).toBe(0)
  })
  
  it('debe actualizar valor', () => {
    const { result } = renderHook(() => useMyHook())
    act(() => {
      result.current.increment()
    })
    expect(result.current.value).toBe(1)
  })
})
```

### Testing de APIs

```typescript
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { fetchProperties } from './api'

// Mock de fetch
global.fetch = vi.fn()

describe('fetchProperties', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('debe retornar propiedades', async () => {
    const mockData = [{ id: '1', title: 'Casa' }]
    ;(fetch as any).mockResolvedValueOnce({
      ok: true,
      json: async () => mockData,
    })

    const result = await fetchProperties()
    expect(result).toEqual(mockData)
  })
})
```

---

## 🎯 Cobertura de Tests

### Objetivo de Cobertura
- **Líneas:** 80%+
- **Funciones:** 80%+
- **Branches:** 70%+
- **Statements:** 80%+

### Verificar Cobertura
```bash
npm run test -- --coverage
```

---

## 📚 Mejores Prácticas

### 1. Nombres Descriptivos
```typescript
// ❌ Mal
it('test 1', () => {})

// ✅ Bien
it('debe formatear precio en dólares para propiedades disponibles', () => {})
```

### 2. Una Aserción por Test
```typescript
// ❌ Mal
it('debe validar y formatear', () => {
  expect(validate()).toBe(true)
  expect(format()).toBe('formatted')
})

// ✅ Bien
it('debe validar input', () => {
  expect(validate()).toBe(true)
})

it('debe formatear output', () => {
  expect(format()).toBe('formatted')
})
```

### 3. Usar Arrange-Act-Assert
```typescript
it('debe calcular total', () => {
  // Arrange
  const items = [10, 20, 30]
  
  // Act
  const total = calculateTotal(items)
  
  // Assert
  expect(total).toBe(60)
})
```

### 4. Tests Independientes
```typescript
// ❌ Mal - tests dependen de orden
let counter = 0
it('test 1', () => { counter++ })
it('test 2', () => { expect(counter).toBe(1) })

// ✅ Bien - tests independientes
it('test 1', () => {
  const counter = 0
  expect(counter).toBe(0)
})
```

---

## 🐛 Debugging Tests

### En VS Code
1. Instalar extensión "Vitest"
2. Usar `debugger` en el código
3. Ejecutar test con debugger

### En Terminal
```bash
# Ejecutar test específico
npm run test -- utils.test.ts

# Modo verbose
npm run test -- --reporter=verbose
```

---

## 📖 Recursos

- [Vitest Documentation](https://vitest.dev/)
- [Testing Library](https://testing-library.com/)
- [Playwright Documentation](https://playwright.dev/)

---

## ✅ Checklist para Nuevos Tests

- [ ] Test tiene nombre descriptivo
- [ ] Test es independiente de otros
- [ ] Test cubre caso feliz (happy path)
- [ ] Test cubre casos de error
- [ ] Test cubre casos edge
- [ ] Mocks están configurados correctamente
- [ ] Cleanup después de cada test
- [ ] Aserciones son claras y específicas

---

**Última actualización:** $(date)

