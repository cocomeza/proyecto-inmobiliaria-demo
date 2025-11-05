# 🐛 Bugs a Corregir - Prioridad

## 🔴 CRÍTICOS - Corregir Inmediatamente

### 1. Eliminar console.log de producción
**Archivos afectados:**
- `src/features/properties/pages/property-detail-page.tsx:18-33`
- `src/features/admin/api/admin-api.ts` (múltiples)
- `src/features/properties/api/properties-api.ts` (múltiples)
- `src/features/properties/components/property-location-map.tsx` (múltiples)

**Solución:** Crear utilidad `logger.ts` que solo loguee en desarrollo

---

### 2. Validación de teléfono mejorada
**Archivo:** `src/features/properties/components/contact-section.tsx:17`

**Solución:**
```typescript
phone: z.string()
  .min(9, 'Teléfono inválido')
  .max(20, 'Teléfono inválido')
  .regex(/^[\d\s\+\-\(\)]+$/, 'Formato de teléfono inválido')
```

---

### 3. Sanitización de inputs en WhatsApp
**Archivo:** `src/features/properties/components/contact-section.tsx:44-56`

**Solución:** Agregar función de sanitización

---

### 4. Manejo de popup bloqueado
**Archivo:** `src/features/properties/components/contact-section.tsx:62`

**Solución:** Verificar si window.open retorna null

---

### 5. Validación de ID en useParams
**Archivo:** `src/features/properties/pages/property-detail-page.tsx:15-16`

**Solución:** Validar antes de usar

---

### 6. Error Boundary (YA IMPLEMENTADO ✅)
**Archivo:** `src/App.tsx`

---

### 7. Memory leak en cache de mapas
**Archivo:** `src/features/properties/components/property-location-map.tsx:12`

**Solución:** Implementar LRU cache con límite de tamaño

---

### 8. Validación de tipos en runtime
**Archivo:** `src/features/admin/api/admin-api.ts`

**Solución:** Usar Zod para validar respuestas de API

---

## 🟠 ALTOS - Corregir Pronto

1. Agregar límite de imágenes
2. Validar tamaño de archivo
3. Mejorar manejo de errores
4. Agregar retry en requests
5. Validar precio máximo
6. Validar formato de imagen
7. Agregar debounce en búsqueda
8. Validar coordenadas
9. Agregar loading states
10. Validar descripción máxima

---

## 🟡 MEDIOS - Mejoras

1. Optimizar imágenes
2. Agregar skeleton loading
3. Confirmación al eliminar
4. Validar URL de imagen
5. Traducir errores
6. Validar duplicados
7. Feedback visual en botones

---

## ✅ COMPLETADO

- [x] Error Boundary implementado
- [x] Tests básicos creados
- [x] Reporte QA completo

