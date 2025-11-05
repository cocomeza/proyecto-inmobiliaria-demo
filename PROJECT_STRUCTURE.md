# 📁 Estructura del Proyecto

Guía completa de la estructura del proyecto y propósito de cada carpeta/archivo.

---

## 📂 Estructura de Carpetas

```
proyecto-inmobiliaria/
│
├── 📚 docs/                          # Documentación completa
│   ├── setup/                       # Configuración inicial
│   ├── database/                    # Base de datos y SQL
│   ├── deployment/                  # Despliegue
│   ├── testing/                     # Testing y QA
│   ├── troubleshooting/             # Solución de problemas
│   ├── development/                # Desarrollo
│   └── guides/                      # Guías específicas
│
├── 🎨 src/                          # Código fuente
│   ├── components/                  # Componentes reutilizables
│   │   ├── ui/                     # Componentes base (Radix UI)
│   │   ├── error-boundary.tsx      # Manejo de errores
│   │   ├── performance-monitor.tsx  # Monitor de rendimiento
│   │   ├── navigation.tsx           # Navegación principal
│   │   ├── footer.tsx              # Footer
│   │   └── breadcrumbs.tsx         # Breadcrumbs
│   │
│   ├── features/                    # Features organizadas por dominio
│   │   ├── auth/                   # Autenticación
│   │   │   ├── components/         # Componentes de auth
│   │   │   └── pages/              # Páginas de auth
│   │   │
│   │   ├── properties/            # Gestión de propiedades (público)
│   │   │   ├── api/                # APIs de propiedades
│   │   │   ├── components/         # Componentes de propiedades
│   │   │   ├── hooks/              # Hooks personalizados
│   │   │   └── pages/              # Páginas públicas
│   │   │
│   │   └── admin/                  # Panel de administración
│   │       ├── api/                # APIs de admin
│   │       └── pages/               # Páginas de admin
│   │
│   ├── layout/                      # Layouts de la aplicación
│   │   ├── public-layout.tsx       # Layout público
│   │   └── admin-layout.tsx         # Layout de admin
│   │
│   ├── lib/                         # Utilidades y configuraciones
│   │   ├── supabase.ts             # Cliente de Supabase
│   │   ├── utils.ts                # Utilidades generales
│   │   ├── logger.ts               # Logger (solo desarrollo)
│   │   ├── sanitize.ts             # Sanitización de inputs
│   │   ├── performance.ts          # Utilidades de rendimiento
│   │   └── debounce.ts             # Debounce utility
│   │
│   ├── store/                      # Estado global (Zustand)
│   │   ├── auth-store.ts           # Estado de autenticación
│   │   └── comparator-store.ts     # Estado del comparador
│   │
│   ├── types/                      # Tipos TypeScript
│   │   ├── property.types.ts       # Tipos de propiedades
│   │   └── database.types.ts       # Tipos de base de datos
│   │
│   ├── hooks/                      # Hooks compartidos
│   │   └── use-toast.ts            # Hook para toasts
│   │
│   ├── test/                       # Tests unitarios
│   │   ├── setup.ts                # Configuración de tests
│   │   ├── utils.test.ts           # Tests de utilidades
│   │   ├── contact-section.test.tsx # Tests de componentes
│   │   └── performance.test.ts      # Tests de rendimiento
│   │
│   ├── App.tsx                     # Componente raíz
│   ├── main.tsx                    # Punto de entrada
│   └── index.css                   # Estilos globales
│
├── 🧪 e2e/                         # Tests E2E (Playwright)
│   ├── example.spec.ts             # Ejemplo de test
│   └── performance.spec.ts         # Tests de rendimiento
│
├── 📜 scripts/                     # Scripts de utilidad
│   ├── create-admin.js             # Crear usuario admin
│   ├── create-admin-auto.js        # Crear admin automático
│   └── performance-check.js        # Verificar rendimiento
│
├── ⚙️ Configuración
│   ├── package.json                # Dependencias y scripts
│   ├── tsconfig.json               # Configuración TypeScript
│   ├── vite.config.ts              # Configuración Vite
│   ├── vitest.config.ts            # Configuración Vitest
│   ├── playwright.config.ts        # Configuración Playwright
│   ├── tailwind.config.js          # Configuración Tailwind
│   ├── postcss.config.js           # Configuración PostCSS
│   └── vercel.json                 # Configuración Vercel
│
└── 📄 Archivos Raíz
    ├── README.md                   # Documentación principal
    ├── QUICK_START.md              # Inicio rápido
    ├── CONTRIBUTING.md             # Guía de contribución
    ├── CHANGELOG.md                # Historial de cambios
    └── .gitignore                  # Archivos ignorados por Git
```

---

## 📋 Descripción Detallada

### `src/components/`
Componentes reutilizables de la aplicación:
- **`ui/`**: Componentes base basados en Radix UI
- **`error-boundary.tsx`**: Captura errores de React
- **`performance-monitor.tsx`**: Monitor de rendimiento (solo desarrollo)

### `src/features/`
Features organizadas por dominio de negocio:
- **`auth/`**: Autenticación y protección de rutas
- **`properties/`**: Catálogo público de propiedades
- **`admin/`**: Panel de administración

### `src/lib/`
Utilidades y configuraciones:
- **`supabase.ts`**: Cliente de Supabase
- **`utils.ts`**: Funciones utilitarias (formato de precios, normalización de URLs)
- **`logger.ts`**: Logger que solo funciona en desarrollo
- **`sanitize.ts`**: Sanitización de inputs de usuario
- **`performance.ts`**: Utilidades para medir rendimiento
- **`debounce.ts`**: Función de debounce

### `src/store/`
Estado global con Zustand:
- **`auth-store.ts`**: Estado de autenticación
- **`comparator-store.ts`**: Estado del comparador de propiedades

### `docs/`
Documentación completa organizada:
- **`setup/`**: Guías de configuración inicial
- **`database/`**: Scripts SQL y configuración de BD
- **`deployment/`**: Guías de despliegue
- **`testing/`**: Documentación de testing y QA
- **`troubleshooting/`**: Solución de problemas
- **`development/`**: Guías para desarrolladores
- **`guides/`**: Guías específicas

---

## 🎯 Convenciones de Nombres

### Archivos
- **Componentes**: PascalCase (`PropertyCard.tsx`)
- **Utilidades**: camelCase (`formatPrice.ts`)
- **Hooks**: camelCase con prefijo `use` (`useProperties.ts`)
- **Tipos**: camelCase con sufijo `.types.ts` (`property.types.ts`)

### Carpetas
- **Features**: Nombre del dominio (`properties/`, `admin/`)
- **Componentes**: `components/`
- **Utilidades**: `lib/`
- **Tests**: `test/` o `__tests__/`

---

## 📦 Dependencias Principales

Ver `package.json` para la lista completa.

### Runtime
- `react`, `react-dom`
- `react-router-dom`
- `@tanstack/react-query`
- `zustand`
- `@supabase/supabase-js`
- `framer-motion`

### Desarrollo
- `typescript`
- `vite`
- `vitest`
- `@playwright/test`
- `tailwindcss`

---

## 🔍 Buscar Archivos

### Por Tipo
- **Componentes React**: `src/components/`, `src/features/*/components/`
- **Páginas**: `src/features/*/pages/`
- **APIs**: `src/features/*/api/`
- **Tests**: `src/test/`, `e2e/`
- **Scripts SQL**: `docs/database/*.sql`

### Por Funcionalidad
- **Autenticación**: `src/features/auth/`
- **Propiedades**: `src/features/properties/`
- **Admin**: `src/features/admin/`
- **Utilidades**: `src/lib/`
- **Estado**: `src/store/`

---

**Última actualización:** $(date)

