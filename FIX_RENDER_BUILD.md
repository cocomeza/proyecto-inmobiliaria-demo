# 🔧 Solución: Render no está ejecutando el build

## ⚠️ Problema Detectado:
```
==> Empty build command; skipping build
```

Render no está detectando el build command del `render.yaml`.

## ✅ Solución Rápida (Configurar en la UI):

### Paso 1: Ir a Settings en Render
1. Ve a tu proyecto en Render Dashboard
2. Click en **"Settings"** (en el menú lateral)

### Paso 2: Configurar Root Directory (IMPORTANTE)
1. Busca la sección **"Build & Deploy"**
2. En **"Root Directory"**, asegúrate de que esté en **blanco** o sea **`.`**
   - Si dice `src` o cualquier otra cosa, cámbialo a `.` o déjalo vacío
3. Esto es CRÍTICO - Render debe trabajar desde la raíz del repositorio

### Paso 3: Configurar Build Command
1. Busca la sección **"Build & Deploy"**
2. En **"Build Command"**, escribe:
   ```
   npm install && npm run build
   ```
   (Usamos `npm install` en lugar de `npm ci` porque `npm ci` requiere package-lock.json)
3. En **"Publish Directory"**, escribe:
   ```
   dist
   ```

### Paso 3: Configurar Environment Variables
1. En la misma página, busca **"Environment"**
2. Agrega las variables:
   - **Key:** `VITE_SUPABASE_URL`
     **Value:** `tu_url_de_supabase`
   - **Key:** `VITE_SUPABASE_ANON_KEY`
     **Value:** `tu_clave_anonima`

### Paso 4: Configurar Node.js Version
1. En **"Build & Deploy"**, busca **"Environment"**
2. Agrega:
   - **Key:** `NODE_VERSION`
     **Value:** `18`

### Paso 5: Configurar Redirects para SPA
1. En **"Settings"**, busca **"Redirects/Rewrites"**
2. Agrega:
   ```
   /*    /index.html   200
   ```

### Paso 6: Manual Deploy
1. Ve a **"Manual Deploy"** en el menú
2. Click en **"Deploy latest commit"**
3. Espera a que termine el build

## ✅ Verificación:

Después del deploy, deberías ver en los logs:
```
==> Installing dependencies...
==> Running build command: npm ci && npm run build
> tsc && vite build
vite v5.x.x building for production...
✓ built in XXs
==> Uploading build...
```

## 📝 Nota:

Render a veces no detecta automáticamente el `render.yaml` para Static Sites. Es mejor configurarlo manualmente en la UI la primera vez, y luego Render lo recordará.

