# Guía de Configuración Rápida

Esta guía te ayudará a configurar la aplicación de gestión inmobiliaria paso a paso.

## Paso 1: Instalar Dependencias

```bash
npm install
```

## Paso 2: Configurar Supabase

### 2.1 Crear proyecto en Supabase

1. Ve a [supabase.com](https://supabase.com) y crea una cuenta (gratis)
2. Crea un nuevo proyecto
3. Anota tu `URL` y `anon key` del proyecto

### 2.2 Configurar Base de Datos

1. Ve a SQL Editor en tu proyecto de Supabase
2. Copia y pega el contenido del archivo `supabase-setup.sql`
3. Ejecuta el script completo

### 2.3 Configurar Storage

1. Ve a Storage en el dashboard de Supabase
2. Crea un nuevo bucket llamado `property-images`
3. Configura el bucket como **NO público** (las políticas SQL manejarán el acceso)
4. Las políticas de storage ya están incluidas en el script SQL

### 2.4 Configurar Autenticación

1. Ve a Authentication → Settings
2. Habilita Email/Password si no está habilitado
3. Crea un usuario de prueba:
   - Ve a Authentication → Users
   - Click en "Add user"
   - Ingresa un email y contraseña
   - Este será tu usuario administrador

## Paso 3: Configurar Variables de Entorno

Crea un archivo `.env` en la raíz del proyecto:

```env
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_ANON_KEY=tu_clave_anonima_aqui
```

**Importante**: Reemplaza los valores con los de tu proyecto de Supabase.

## Paso 4: Iniciar la Aplicación

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

## Paso 5: Acceder al Panel de Administración

1. Ve a `http://localhost:5173/admin/login`
2. Ingresa las credenciales del usuario que creaste en Supabase
3. Una vez autenticado, podrás gestionar propiedades

## Estructura de Rutas

### Públicas
- `/` - Página principal con propiedades destacadas
- `/propiedades` - Catálogo completo con filtros
- `/propiedades/:id` - Detalle de una propiedad

### Administración (requiere autenticación)
- `/admin/login` - Login de administradores
- `/admin/propiedades` - Lista de todas las propiedades
- `/admin/propiedades/nueva` - Crear nueva propiedad
- `/admin/propiedades/:id/editar` - Editar propiedad existente

## Comandos Disponibles

```bash
# Desarrollo
npm run dev          # Iniciar servidor de desarrollo

# Build
npm run build        # Crear build de producción
npm run preview      # Previsualizar build de producción

# Testing
npm test             # Ejecutar tests unitarios
npm run test:ui      # Tests con interfaz gráfica
npm run test:e2e     # Ejecutar tests E2E con Playwright

# Linting
npm run lint         # Verificar código con ESLint
```

## Solución de Problemas

### Error: Missing Supabase environment variables
- Verifica que el archivo `.env` existe y tiene las variables correctas
- Reinicia el servidor de desarrollo después de crear/modificar `.env`

### Error al subir imágenes
- Verifica que el bucket `property-images` existe en Supabase Storage
- Verifica que las políticas de storage están configuradas correctamente
- Asegúrate de estar autenticado como usuario

### No puedo iniciar sesión
- Verifica que el usuario existe en Supabase Authentication
- Verifica que Email/Password está habilitado en Authentication Settings
- Revisa la consola del navegador para más detalles del error

### Error al crear/editar propiedades
- Verifica que Row Level Security (RLS) está configurado correctamente
- Verifica que estás autenticado
- Revisa las políticas de la tabla `properties` en Supabase

## Próximos Pasos

1. Personaliza los colores en `tailwind.config.js`
2. Agrega más campos a la tabla `properties` si lo necesitas
3. Configura dominios personalizados para imágenes si es necesario
4. Personaliza los mensajes y textos según tu marca

## Recursos

- [Documentación de Supabase](https://supabase.com/docs)
- [Documentación de React](https://react.dev)
- [Documentación de Tailwind CSS](https://tailwindcss.com/docs)
- [Documentación de Radix UI](https://www.radix-ui.com)

