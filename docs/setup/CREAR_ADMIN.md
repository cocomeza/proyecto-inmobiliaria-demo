# 🔐 Crear Usuario Administrador

Este script te permite crear un usuario administrador de forma automática en tu proyecto de Supabase.

## 📋 Requisitos Previos

Necesitas obtener tu **SERVICE_ROLE_KEY** de Supabase:

1. Ve a tu proyecto en [Supabase Dashboard](https://supabase.com/dashboard)
2. Ve a **Settings** → **API**
3. Busca **"service_role"** key (⚠️ **SECRET** - No compartas esta clave)
4. Cópiala (la necesitarás para ejecutar el script)

## 🚀 Opción 1: Ejecutar con comando npm (Recomendado)

```bash
npm run create-admin
```

El script te pedirá:
- URL de Supabase
- SERVICE_ROLE_KEY
- Email del usuario administrador
- Contraseña (mínimo 6 caracteres)

## 🔧 Opción 2: Ejecutar directamente con Node.js

```bash
node scripts/create-admin.js
```

## 🔐 Opción 3: Usar variables de entorno

Puedes configurar las variables de entorno antes de ejecutar:

**Windows (PowerShell):**
```powershell
$env:SUPABASE_URL="https://tu-proyecto.supabase.co"
$env:SUPABASE_SERVICE_ROLE_KEY="tu_service_role_key"
npm run create-admin
```

**Windows (CMD):**
```cmd
set SUPABASE_URL=https://tu-proyecto.supabase.co
set SUPABASE_SERVICE_ROLE_KEY=tu_service_role_key
npm run create-admin
```

**Linux/Mac:**
```bash
export SUPABASE_URL="https://tu-proyecto.supabase.co"
export SUPABASE_SERVICE_ROLE_KEY="tu_service_role_key"
npm run create-admin
```

## ✅ Después de crear el usuario

Una vez creado el usuario, puedes iniciar sesión en:
- **URL**: `http://localhost:5173/admin/login`
- **Email**: El que ingresaste
- **Contraseña**: La que ingresaste

## ⚠️ Notas Importantes

- El **SERVICE_ROLE_KEY** es muy sensible, no lo compartas ni lo subas a git
- El email se confirmará automáticamente, no necesitas verificarlo
- Si el email ya existe, el script te informará del error
- Guarda tus credenciales en un lugar seguro

## 🆘 Solución de Problemas

### Error: "already registered"
- El email ya existe en Supabase
- Solución: Usa otro email o ve a Supabase Dashboard → Authentication → Users para resetear la contraseña

### Error: "Invalid API key"
- El SERVICE_ROLE_KEY es incorrecto
- Solución: Verifica que copiaste la clave completa desde Supabase Dashboard

### Error: "Network request failed"
- No hay conexión a internet o la URL es incorrecta
- Solución: Verifica tu conexión y la URL de Supabase

