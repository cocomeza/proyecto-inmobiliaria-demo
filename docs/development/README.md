# 🔧 Desarrollo

Guías para desarrolladores que trabajan en el proyecto.

## 📋 Guías Disponibles

1. **[Mejoras de Accesibilidad y UX](../guides/MEJORAS-ACCESIBILIDAD-UX.md)** - Mejoras implementadas

## 🛠️ Herramientas de Desarrollo

### Performance Monitor
El proyecto incluye un monitor de rendimiento que solo se muestra en desarrollo:
- Se muestra automáticamente en la esquina inferior derecha
- Muestra métricas en tiempo real
- Permite exportar reportes

### Logger
Utiliza `logger` en lugar de `console.log`:
```typescript
import { logger } from '@/lib/logger'

logger.log('Solo en desarrollo')
logger.error('Errores siempre se loguean')
```

## 📚 Estructura del Código

Ver [README principal](../../README.md) para la estructura completa del proyecto.

