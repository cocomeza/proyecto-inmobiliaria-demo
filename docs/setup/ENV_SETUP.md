# Configuración de Variables de Entorno

## Paso 1: Crear archivo .env

Crea un archivo `.env` en la raíz del proyecto con el siguiente contenido:

```env
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_ANON_KEY=tu_clave_anonima_aqui
```

## Paso 2: Obtener credenciales de Supabase

1. Ve a [supabase.com](https://supabase.com) y crea una cuenta o inicia sesión
2. Crea un nuevo proyecto
3. Ve a **Settings** → **API**
4. Copia:
   - **URL**: bajo "Project URL"
   - **anon/public key**: bajo "Project API keys"

## Paso 3: Actualizar .env

Reemplaza los valores en tu archivo `.env`:

```env
VITE_SUPABASE_URL=https://abcdefghijklmnop.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## Paso 4: Reiniciar el servidor

Después de crear/actualizar el `.env`, **reinicia el servidor de desarrollo**:

```bash
# Detén el servidor (Ctrl+C) y vuelve a ejecutar:
npm run dev
```

⚠️ **Importante**: Los archivos `.env` NO deben subirse a git. Ya están incluidos en `.gitignore`.

## Nota

La aplicación puede ejecutarse sin estas variables, pero las funcionalidades de Supabase (autenticación, base de datos, storage) no funcionarán hasta que las configures.

