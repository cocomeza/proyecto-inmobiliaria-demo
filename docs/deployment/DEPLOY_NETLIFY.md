# 🚀 Desplegar en Netlify

## ✅ Por qué Netlify:
- ✅ Gratis con plan generoso
- ✅ Auto-deploy desde GitHub
- ✅ Soporte nativo para Vite
- ✅ Más flexible que Vercel para proyectos Vite
- ✅ Configuración simple con `netlify.toml`

## 📋 Pasos para Deploy:

### Paso 1: Preparar el proyecto
Ya está preparado con `netlify.toml` ✅

### Paso 2: Crear cuenta en Netlify
1. Ve a [netlify.com](https://www.netlify.com)
2. Click en **"Sign up"**
3. Elige **"Sign up with GitHub"**
4. Autoriza Netlify a acceder a tus repositorios

### Paso 3: Crear nuevo sitio
1. En el dashboard de Netlify, click en **"Add new site"**
2. Selecciona **"Import an existing project"**
3. Click en **"Deploy with GitHub"**
4. Autoriza si es necesario
5. Busca y selecciona: `cocomeza/proyecto-inmobiliarias`

### Paso 4: Configurar Build Settings
Netlify debería detectar automáticamente:
- **Build command:** `npm install && npm run build` (o déjalo en blanco, ya está en `netlify.toml`)
- **Publish directory:** `dist`
- **Branch to deploy:** `main`

### Paso 5: Agregar Environment Variables
1. Click en **"Show advanced"**
2. Click en **"New variable"**
3. Agrega:
   - `VITE_SUPABASE_URL` = tu URL de Supabase
   - `VITE_SUPABASE_ANON_KEY` = tu clave anónima
4. Click en **"Deploy site"**

### Paso 6: Esperar el deploy
Netlify ejecutará:
1. `npm install`
2. `npm run build`
3. Publicará los archivos de `dist/`

## ✅ Verificación:
Después del deploy:
- Verás una URL como: `https://tu-proyecto.netlify.app`
- El sitio debería funcionar correctamente

## 🔧 Si hay problemas:
1. Ve a **Site settings** → **Build & deploy**
2. Verifica que:
   - Build command: `npm install && npm run build`
   - Publish directory: `dist`
3. Ve a **Deploys** → Click en el último deploy → Ver logs

## 📝 Ventajas de Netlify:
- ✅ Funciona mejor con Vite que Vercel
- ✅ Build más confiable
- ✅ Redirecciones SPA configuradas automáticamente
- ✅ SSL automático
- ✅ Deploy previews para PRs

