# 🏠 Sistema de Gestión Inmobiliaria

Aplicación web completa y moderna para gestión inmobiliaria construida con React, TypeScript, Vite y Supabase. Incluye panel de administración, catálogo público de propiedades, búsqueda avanzada, comparador de propiedades, mapas interactivos y mucho más.

![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3.3-3178C6?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-5.0.11-646CFF?logo=vite)
![Supabase](https://img.shields.io/badge/Supabase-2.39.0-3ECF8E?logo=supabase)

---

## ✨ Características Principales

### 🎯 Para Usuarios
- ✅ **Catálogo público** de propiedades con diseño moderno
- ✅ **Búsqueda avanzada** con múltiples filtros (tipo, precio, habitaciones, baños, ubicación)
- ✅ **Vista Grid/Lista/Mapa** para explorar propiedades
- ✅ **Comparador de propiedades** (hasta 3 propiedades)
- ✅ **Galería de imágenes** estilo Booking.com con lightbox
- ✅ **Mapas interactivos** con geocodificación automática
- ✅ **Compartir propiedades** en WhatsApp, redes sociales o copiar link
- ✅ **Contacto directo** por WhatsApp desde la propiedad
- ✅ **Diseño responsive** optimizado para móvil, tablet y desktop
- ✅ **Accesibilidad** WCAG 2.1 AA

### 🛠️ Para Administradores
- ✅ **Panel de administración** protegido con autenticación
- ✅ **CRUD completo** de propiedades (crear, leer, actualizar, eliminar)
- ✅ **Subida múltiple de imágenes** (hasta 20 por propiedad)
- ✅ **Validación de imágenes** (tipo, tamaño máximo 10MB)
- ✅ **Campos opcionales** (balcón, garage, patio, living, antebaño, pisos)
- ✅ **Dirección estructurada** (calle, ciudad, provincia, entre calles)
- ✅ **Geocodificación automática** de direcciones para mapas
- ✅ **Propiedades destacadas** para mostrar en la página principal

---

## 🚀 Inicio Rápido

### Prerrequisitos

- **Node.js** 18+ y npm
- **Cuenta de Supabase** (gratuita en [supabase.com](https://supabase.com))

### Instalación

1. **Clona el repositorio**
```bash
git clone <tu-repositorio>
cd proyecto-inmobiliaria
```

2. **Instala las dependencias**
```bash
npm install
```

3. **Configura las variables de entorno**

Crea un archivo `.env` en la raíz del proyecto:

```env
VITE_SUPABASE_URL=tu_url_de_supabase
VITE_SUPABASE_ANON_KEY=tu_clave_anonima_de_supabase
```

4. **Configura Supabase**

Sigue las guías en [`docs/setup/`](docs/setup/README.md) para:
- Crear la base de datos
- Configurar el storage
- Crear el usuario administrador

5. **Inicia el servidor de desarrollo**
```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

---

## 📚 Documentación Completa

La documentación está completamente organizada en carpetas para facilitar su navegación:

### 📖 [Ver Documentación Completa](docs/README.md) | [Índice Completo](docs/INDEX.md)

**Navegación Rápida:**
- **[👋 Bienvenido](docs/WELCOME.md)** - Empezar aquí si eres nuevo
- **[⚡ Inicio Rápido](QUICK_START.md)** - Configurar en 5 minutos
- **[🚀 Configuración Inicial](docs/setup/README.md)** - Setup completo paso a paso
- **[🗄️ Base de Datos](docs/database/README.md)** - Scripts SQL y configuración de Supabase
- **[🚀 Despliegue](docs/deployment/README.md)** - Guías de deploy en Vercel
- **[🧪 Testing y QA](docs/testing/README.md)** - Tests, reportes y control de calidad
- **[🆘 Solución de Problemas](docs/troubleshooting/README.md)** - Resolver problemas comunes
- **[🔧 Desarrollo](docs/development/README.md)** - Guías para desarrolladores
- **[📁 Estructura del Proyecto](PROJECT_STRUCTURE.md)** - Entender la organización del código

---

## 🛠️ Stack Tecnológico

### Frontend
- **React 18.3.1** - Biblioteca UI
- **TypeScript 5.3.3** - Tipado estático
- **Vite 5.0.11** - Build tool y dev server
- **Tailwind CSS 3.4.1** - Estilos utilitarios
- **Radix UI** - Componentes accesibles
- **Framer Motion** - Animaciones

### Estado y Datos
- **TanStack Query 5.17.9** - Gestión de datos y cache
- **Zustand 4.4.7** - Estado global ligero
- **React Hook Form 7.49.3** - Gestión de formularios
- **Zod 3.22.4** - Validación de esquemas

### Backend
- **Supabase** - Backend as a Service
  - PostgreSQL Database
  - Authentication
  - Storage (imágenes)
  - Row Level Security (RLS)

### Testing
- **Vitest** - Tests unitarios
- **React Testing Library** - Testing de componentes
- **Playwright** - Tests E2E
- **Performance API** - Monitoreo de rendimiento

---

## 📁 Estructura del Proyecto

```
proyecto-inmobiliaria/
├── docs/                    # 📚 Documentación completa
│   ├── setup/              # Configuración inicial
│   ├── database/          # Base de datos y SQL
│   ├── deployment/        # Despliegue
│   ├── testing/           # Testing y QA
│   ├── troubleshooting/   # Solución de problemas
│   └── guides/            # Guías específicas
├── src/
│   ├── components/        # Componentes reutilizables
│   │   ├── ui/           # Componentes base (Radix UI)
│   │   ├── error-boundary.tsx
│   │   └── performance-monitor.tsx
│   ├── features/         # Features organizadas por dominio
│   │   ├── auth/         # Autenticación
│   │   ├── properties/    # Gestión de propiedades (público)
│   │   └── admin/        # Panel de administración
│   ├── layout/           # Layouts de la aplicación
│   ├── lib/              # Utilidades y configuraciones
│   │   ├── supabase.ts
│   │   ├── utils.ts
│   │   ├── logger.ts
│   │   ├── sanitize.ts
│   │   ├── performance.ts
│   │   └── debounce.ts
│   ├── store/            # Estado global (Zustand)
│   ├── types/            # Tipos TypeScript
│   └── test/             # Tests
├── e2e/                  # Tests E2E (Playwright)
├── scripts/              # Scripts de utilidad
└── package.json
```

---

## 🎮 Scripts Disponibles

### Desarrollo
```bash
npm run dev              # Inicia servidor de desarrollo
npm run build            # Crea build de producción
npm run preview          # Preview del build de producción
```

### Testing
```bash
npm run test             # Tests unitarios (Vitest)
npm run test:ui          # Tests con UI interactiva
npm run test:e2e         # Tests E2E (Playwright)
npm run test:performance # Tests de rendimiento
npm run performance:check # Verificar métricas de rendimiento
```

### Utilidades
```bash
npm run lint             # Ejecutar linter
npm run create-admin     # Crear usuario administrador
npm run create-admin:auto # Crear admin automáticamente
```

---

## 🎨 Características Detalladas

### 🔍 Búsqueda y Filtros
- Búsqueda por texto (título, dirección)
- Filtros por tipo (casa, apartamento, terreno, local)
- Filtros por estado (disponible, reservado, vendido, alquilado)
- Rango de precios
- Número de habitaciones y baños
- Propiedades destacadas
- Ordenamiento (más recientes, precio ascendente/descendente)

### 🗺️ Mapas
- Geocodificación automática de direcciones
- Mapas interactivos con OpenStreetMap (gratuito)
- Marcadores personalizados
- Cache LRU para mejorar rendimiento
- Validación de coordenadas
- Enlaces a Google Maps y OpenStreetMap

### 📸 Imágenes
- Galería estilo Booking.com
- Navegación con flechas y miniaturas
- Lightbox a pantalla completa
- Lazy loading para mejor rendimiento
- Validación de tipo y tamaño
- Límite de 20 imágenes por propiedad

### 📱 Responsive Design
- Mobile-first approach
- Diseño adaptativo para todos los dispositivos
- Navegación optimizada para móvil
- Filtros adaptativos (sidebar en desktop, modal en móvil)

### ♿ Accesibilidad
- ARIA labels y roles
- Navegación por teclado completa
- Focus visible en todos los elementos
- Contraste de colores WCAG AA
- Screen reader friendly
- Skip links

---

## 🔐 Autenticación y Seguridad

- **Autenticación**: Supabase Auth
- **Row Level Security (RLS)**: Políticas de seguridad en base de datos
- **Validación**: Validación en cliente y servidor
- **Sanitización**: Inputs sanitizados antes de procesar
- **Error Boundary**: Manejo de errores de React
- **Logger**: Logs solo en desarrollo

---

## 📊 Métricas de Rendimiento

### Objetivos
- **Time to First Byte (TTFB)**: < 500ms
- **First Contentful Paint (FCP)**: < 1.5s
- **Largest Contentful Paint (LCP)**: < 2.5s
- **Cumulative Layout Shift (CLS)**: < 0.1
- **Tiempo de carga total**: < 3s

### Monitoreo
El proyecto incluye un monitor de rendimiento en desarrollo que muestra métricas en tiempo real.

---

## 🧪 Testing

### Cobertura
- Tests unitarios para utilidades
- Tests de componentes
- Tests E2E con Playwright
- Tests de rendimiento

### Ejecutar Tests
```bash
# Todos los tests
npm run test

# Tests E2E
npm run test:e2e

# Tests de rendimiento
npm run test:performance
```

Ver [Guía de Testing](docs/testing/TESTING_GUIDE.md) para más información.

---

## 🚀 Despliegue

### Vercel (Recomendado)

1. **Sube tu código a Git** (GitHub, GitLab, Bitbucket)
2. **Ve a [vercel.com/new](https://vercel.com/new)** y conecta tu repositorio
3. **Configura las variables de entorno**:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. **Haz clic en Deploy**

Vercel detectará automáticamente que es un proyecto Vite.

### Checklist de Deploy
Ver [Checklist de Deploy](docs/deployment/CHECKLIST_DEPLOY.md) para asegurarte de que todo esté listo.

---

## 🐛 Reportar Bugs

Si encuentras un bug, por favor:
1. Revisa [Bugs Pendientes](docs/testing/BUGS_TO_FIX.md) para ver si ya está reportado
2. Revisa [Solución de Problemas](docs/troubleshooting/README.md) para soluciones comunes
3. Abre un issue en el repositorio con:
   - Descripción del problema
   - Pasos para reproducir
   - Comportamiento esperado vs actual
   - Screenshots si es aplicable

---

## 💡 Mejoras Futuras

- [ ] Búsqueda por geolocalización del usuario
- [ ] Sistema de favoritos/wishlist
- [ ] Notificaciones push
- [ ] Chat en tiempo real
- [ ] Tours virtuales
- [ ] Sistema de calificaciones
- [ ] Exportación de datos
- [ ] Analytics avanzado
- [ ] Dark mode completo
- [ ] Multi-idioma

---

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

---

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor lee la **[Guía de Contribución](CONTRIBUTING.md)** completa.

### Proceso Rápido
1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios siguiendo las convenciones
4. Push a la rama y abre un Pull Request

### Guías de Contribución
- ✅ Lee la [Guía de Contribución](CONTRIBUTING.md)
- ✅ Sigue los estándares de código
- ✅ Agrega tests para nuevas funcionalidades
- ✅ Actualiza la documentación
- ✅ Asegúrate de que todos los tests pasen

---

## 📞 Soporte y Ayuda

- **📚 Documentación Completa**: [docs/README.md](docs/README.md)
- **⚡ Inicio Rápido**: [QUICK_START.md](QUICK_START.md)
- **🆘 Solución de Problemas**: [docs/troubleshooting/README.md](docs/troubleshooting/README.md)
- **📑 Índice Completo**: [docs/INDEX.md](docs/INDEX.md)
- **🐛 Reportar Bugs**: Abre un issue en el repositorio
- **❓ Preguntas**: Revisa la documentación primero

---

## 🙏 Agradecimientos

- [Supabase](https://supabase.com) - Backend as a Service
- [Radix UI](https://www.radix-ui.com/) - Componentes accesibles
- [Tailwind CSS](https://tailwindcss.com/) - Framework CSS
- [Vite](https://vitejs.dev/) - Build tool
- [React](https://react.dev/) - Biblioteca UI

---

## 📊 Estado del Proyecto

- ✅ **Versión**: 1.0.0
- ✅ **Estado**: Estable
- ✅ **Tests**: Implementados
- ✅ **Documentación**: Completa
- ✅ **Deploy**: Listo para producción

---

## 🎨 Desarrollado por

**Desarrollado por [Botón Creativo](https://botoncreativo.onrender.com/)**

Botón Creativo es una agencia creativa especializada en diseño y desarrollo web, diseño gráfico, contenido audiovisual y community management.

---

**Desarrollado con ❤️ usando React, TypeScript y Supabase**
