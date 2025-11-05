# 🔐 Configurar Variables de Entorno en Vercel

## ⚠️ IMPORTANTE: Sin estas variables, la aplicación mostrará un 404 o errores

Las variables de entorno son **CRÍTICAS** para que la aplicación funcione. Sin ellas, la app no puede conectarse a Supabase.

---

## 📋 Paso a Paso: Configurar Variables en Vercel

### Paso 1: Obtener las Credenciales de Supabase

1. Ve a tu proyecto en Supabase: https://supabase.com/dashboard
2. Selecciona tu proyecto
3. Ve a **Settings** → **API**
4. Encuentra estas dos valores:
   - **Project URL** → Esta es tu `VITE_SUPABASE_URL`
   - **anon public** key → Esta es tu `VITE_SUPABASE_ANON_KEY`

**Ejemplo:**
```
VITE_SUPABASE_URL = https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY = eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Paso 2: Ir a Vercel Dashboard

1. Ve a https://vercel.com/dashboard
2. Inicia sesión en tu cuenta
3. Busca y selecciona tu proyecto: **proyecto-inmobiliarias**

### Paso 3: Configurar Variables de Entorno

1. En el menú lateral, haz clic en **Settings**
2. En el submenú, haz clic en **Environment Variables**
3. Verás una lista de variables (probablemente vacía)

### Paso 4: Agregar Primera Variable

1. Haz clic en **Add New**
2. En **Key**, escribe: `VITE_SUPABASE_URL`
3. En **Value**, pega tu URL de Supabase (ejemplo: `https://xxxxx.supabase.co`)
4. **MUY IMPORTANTE**: Selecciona los tres ambientes:
   - ✅ Production
   - ✅ Preview  
   - ✅ Development
5. Haz clic en **Save**

### Paso 5: Agregar Segunda Variable

1. Haz clic en **Add New** nuevamente
2. En **Key**, escribe: `VITE_SUPABASE_ANON_KEY`
3. En **Value**, pega tu clave anónima de Supabase (la clave larga que empieza con `eyJ...`)
4. **MUY IMPORTANTE**: Selecciona los tres ambientes:
   - ✅ Production
   - ✅ Preview
   - ✅ Development
5. Haz clic en **Save**

### Paso 6: Verificar Variables

Deberías ver algo como esto:

```
VITE_SUPABASE_URL          [Production] [Preview] [Development]
VITE_SUPABASE_ANON_KEY     [Production] [Preview] [Development]
```

### Paso 7: Hacer Nuevo Deploy

**CRÍTICO**: Después de agregar las variables, debes hacer un nuevo deploy:

1. Ve a la pestaña **Deployments**
2. Haz clic en el menú de tres puntos (⋯) del último deployment
3. Selecciona **Redeploy**
4. En el diálogo, **NO** marques "Use existing Build Cache"
5. Haz clic en **Redeploy**

**O simplemente:**
1. Ve a **Deployments**
2. Haz clic en **Redeploy** en el último deployment
3. Espera a que termine el build

---

## ✅ Verificar que Funciona

Después del deploy, verifica:

1. **Build Logs**: Deben completarse sin errores
2. **Runtime Logs**: No deben mostrar errores de variables de entorno
3. **Sitio Web**: Debe cargar correctamente (no mostrar 404)

---

## 🐛 Si Sigue Mostrando 404

### Verificar Runtime Logs

1. Ve a tu deployment
2. Haz clic en la pestaña **Logs**
3. Busca errores como:
   - `Missing Supabase environment variables`
   - `Cannot connect to Supabase`
   - `VITE_SUPABASE_URL is not defined`

### Verificar Variables

1. Ve a **Settings** → **Environment Variables**
2. Verifica que las variables estén:
   - ✅ Escritas correctamente (sin espacios extra)
   - ✅ Con los valores correctos
   - ✅ Seleccionadas para todos los ambientes

### Hacer Redeploy Forzado

1. **Settings** → **General** → **Clear Build Cache**
2. **Deployments** → **Redeploy** (sin usar cache)

---

## 📝 Notas Importantes

### ⚠️ El Nombre de las Variables

- **DEBE** empezar con `VITE_` (así Vite las incluye en el build)
- **NO** agregues espacios antes o después
- **NO** uses comillas en el valor

### ✅ Correcto:
```
VITE_SUPABASE_URL
VITE_SUPABASE_ANON_KEY
```

### ❌ Incorrecto:
```
SUPABASE_URL (falta VITE_)
VITE_SUPABASE_URL (con espacios)
```

### 🔄 Después de Agregar Variables

- **Siempre** haz un redeploy después de agregar/modificar variables
- Vercel necesita recompilar para incluir las nuevas variables
- Si no redeployas, las variables no estarán disponibles

---

## 🎯 Resumen Rápido

1. ✅ Obtén credenciales de Supabase
2. ✅ Ve a Vercel → Settings → Environment Variables
3. ✅ Agrega `VITE_SUPABASE_URL` (selecciona todos los ambientes)
4. ✅ Agrega `VITE_SUPABASE_ANON_KEY` (selecciona todos los ambientes)
5. ✅ Haz un **Redeploy** (sin usar cache)
6. ✅ Verifica que funciona

---

## 📞 ¿Necesitas Ayuda?

Si después de seguir estos pasos sigue el problema:
1. Revisa los Runtime Logs en Vercel
2. Verifica que las variables estén correctamente escritas
3. Asegúrate de haber hecho redeploy después de agregar las variables

