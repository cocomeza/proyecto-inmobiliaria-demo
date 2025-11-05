# ✅ Configurar Netlify - Pasos Exactos

## 📋 En la pantalla que estás viendo:

### 1. **Comando de compilación** (Build command):
Escribe exactamente:
```
npm run build
```

### 2. **Directorio de publicación** (Publish directory):
Escribe exactamente:
```
dist
```

### 3. **Directorio base** (Base directory):
Déjalo **VACÍO** (o escribe `.` si te obliga a poner algo)

### 4. **Rama a implementar** (Branch to deploy):
Debería estar en `principal` (main) - está bien así ✅

### 5. **Variables de entorno** (Environment variables):
**IMPORTANTE:** Antes de hacer click en "Desplegar", haz click en:
**"Agregar variables de entorno"** (Add environment variables)

Agrega estas dos variables:

**Variable 1:**
- **Nombre:** `VITE_SUPABASE_URL`
- **Valor:** Tu URL de Supabase (ejemplo: `https://xxxxx.supabase.co`)

**Variable 2:**
- **Nombre:** `VITE_SUPABASE_ANON_KEY`
- **Valor:** Tu clave anónima de Supabase

### 6. **Desplegar:**
Una vez que hayas llenado:
- ✅ Build command: `npm run build`
- ✅ Publish directory: `dist`
- ✅ Variables de entorno agregadas

Click en **"Desplegar inmobiliaria-ramallo-demo"**

## ⚠️ IMPORTANTE:
NO hagas click en "Desplegar" hasta que hayas configurado:
1. Build command
2. Publish directory
3. Variables de entorno

Si despliegas sin configurar, el sitio no funcionará correctamente.

## ✅ Resumen Rápido:
```
Comando de compilación: npm run build
Directorio de publicación: dist
Directorio base: (vacío o .)
Variables de entorno: VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY
```

