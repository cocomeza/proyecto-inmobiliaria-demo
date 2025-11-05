# ⚡ Desplegar en Cloudflare Pages

## ✅ Por qué Cloudflare Pages:
- ✅ **100% Gratis** (sin límites)
- ✅ **Muy rápido** (CDN global)
- ✅ **Auto-deploy desde GitHub**
- ✅ **Soporte para Vite**
- ✅ **Builds ilimitados**

## 📋 Pasos para Deploy:

### Paso 1: Preparar el proyecto
Ya está listo ✅

### Paso 2: Crear cuenta en Cloudflare
1. Ve a [pages.cloudflare.com](https://pages.cloudflare.com)
2. Click en **"Sign up"**
3. Crea cuenta o inicia sesión

### Paso 3: Conectar con GitHub
1. En el dashboard, click en **"Create a project"**
2. Click en **"Connect to Git"**
3. Selecciona **GitHub**
4. Autoriza Cloudflare Pages
5. Selecciona el repositorio: `cocomeza/proyecto-inmobiliarias`

### Paso 4: Configurar Build Settings
1. **Project name:** `proyecto-inmobiliarias` (o el que prefieras)
2. **Production branch:** `main`
3. **Framework preset:** `Vite` (o `None` si no aparece)
4. **Build command:** `npm install && npm run build`
5. **Build output directory:** `dist`

### Paso 5: Agregar Environment Variables
1. Click en **"Add environment variable"**
2. Agrega:
   - `VITE_SUPABASE_URL` = tu URL de Supabase
   - `VITE_SUPABASE_ANON_KEY` = tu clave anónima
3. Click en **"Save and Deploy"**

### Paso 6: Configurar SPA Routing
Después del primer deploy:
1. Ve a **Settings** → **Functions and Assets**
2. En **"Compatibility flags"**, agrega: `nodejs_compat`
3. Ve a **Settings** → **Builds & deployments**
4. Agrega un **Build output directory:** `dist`

### Paso 7: Configurar Redirects (si es necesario)
1. Ve a **Settings** → **Functions**
2. Crea un archivo `_redirects` en la raíz del proyecto (ya existe)
3. O usa **Workers** para manejar redirects

## ✅ Verificación:
Después del deploy:
- Verás una URL como: `https://tu-proyecto.pages.dev`
- El sitio debería funcionar correctamente

## 🔧 Si hay problemas:
1. Ve a **Deployments** → Click en el último deploy
2. Ver logs del build
3. Verifica que el build command se ejecutó correctamente

## 📝 Ventajas de Cloudflare Pages:
- ✅ **Totalmente gratis** sin límites
- ✅ **CDN global** (muy rápido)
- ✅ **Builds ilimitados**
- ✅ **SSL automático**
- ✅ **Deploy previews**

