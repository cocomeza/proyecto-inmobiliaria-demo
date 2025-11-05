# 🚀 Deploy en Render - Guía Completa

## ⚠️ IMPORTANTE: ¿Funciona el Panel de Admin?

**✅ SÍ, TODO FUNCIONA PERFECTAMENTE**

Un "Static Site" en Render significa que:
- ✅ El frontend (React) se compila y se sirve como archivos estáticos
- ✅ El JavaScript corre en el navegador del usuario
- ✅ El código hace llamadas a Supabase desde el navegador
- ✅ **TODAS las funcionalidades funcionan**: login, CRUD, subida de imágenes, etc.

**Es el mismo concepto que Vercel/Netlify** - sirven el frontend estáticamente pero el código se conecta a APIs externas.

Ver: [COMO_FUNCIONA_STATIC_SITE.md](./COMO_FUNCIONA_STATIC_SITE.md) para más detalles.

---

## ✅ Por qué Render:
- ✅ **Gratis** para sitios estáticos
- ✅ **Auto-deploy desde GitHub**
- ✅ **SSL automático**
- ✅ **Muy fácil de configurar**
- ✅ **Soporte para SPAs**

## 📋 Pasos para Deploy:

### Paso 1: Verificar que el proyecto está listo ✅
- ✅ `render.yaml` configurado
- ✅ `_redirects` configurado para SPA
- ✅ Build funciona localmente

### Paso 2: Crear cuenta en Render
1. Ve a [render.com](https://render.com)
2. Click en **"Get Started for Free"**
3. Crea cuenta con GitHub (recomendado) o email

### Paso 3: Crear nuevo Static Site
1. En el Dashboard, click en **"New +"**
2. Selecciona **"Static Site"**
3. Click en **"Connect account"** si es la primera vez
4. Autoriza Render para acceder a tu GitHub

### Paso 4: Conectar repositorio
1. Selecciona el repositorio: `cocomeza/proyecto-inmobiliarias`
2. Render detectará automáticamente el `render.yaml`
3. Si no, configura manualmente:
   - **Name:** `proyecto-inmobiliaria` (o el que prefieras)
   - **Branch:** `main`
   - **Build Command:** `npm ci && npm run build`
   - **Publish Directory:** `dist`

### Paso 5: Configurar Variables de Entorno
1. En la sección **"Environment"**, agrega:
   - **Key:** `VITE_SUPABASE_URL`
     **Value:** `tu_url_de_supabase`
   - **Key:** `VITE_SUPABASE_ANON_KEY`
     **Value:** `tu_clave_anonima_de_supabase`

2. También puedes agregar:
   - **Key:** `NODE_VERSION`
     **Value:** `18`

### Paso 6: Configurar para SPA (Single Page Application)
1. Render automáticamente usará el archivo `_redirects` que ya está en el proyecto
2. Si no funciona, en **Settings** → **Redirects/Rewrites**, agrega:
   ```
   /*    /index.html   200
   ```

### Paso 7: Deploy
1. Click en **"Create Static Site"**
2. Render comenzará a hacer el build automáticamente
3. Espera a que termine (toma 2-5 minutos)
4. Verás una URL como: `https://proyecto-inmobiliaria.onrender.com`

### Paso 8: Verificar
1. Abre la URL proporcionada
2. El sitio debería cargar correctamente
3. Navega a diferentes rutas para verificar que el SPA funciona

## 🔧 Troubleshooting

### Error: Build Failed
**Solución:**
1. Ve a **Logs** en Render
2. Verifica que el build command se ejecutó correctamente
3. Asegúrate de que las variables de entorno estén configuradas

### Error: 404 en rutas
**Solución:**
1. Verifica que el archivo `_redirects` existe en la raíz
2. O configura redirects en Settings → Redirects/Rewrites

### Error: Variables de entorno no encontradas
**Solución:**
1. Ve a **Environment** en Settings
2. Verifica que `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` estén configuradas
3. Haz un **Manual Deploy** después de agregar variables

## 📝 Notas Importantes

1. **Primer Deploy:** Puede tomar 5-10 minutos
2. **Deploys Subsecuentes:** Se hacen automáticamente al hacer push a `main`
3. **Build Timeout:** Render tiene un timeout de 45 minutos para builds gratuitos
4. **Custom Domain:** Puedes agregar tu dominio en Settings → Custom Domain

## ✅ Checklist de Verificación

- [ ] Cuenta creada en Render
- [ ] Repositorio conectado
- [ ] `render.yaml` en el repositorio
- [ ] Variables de entorno configuradas
- [ ] Build completado exitosamente
- [ ] Sitio accesible en la URL de Render
- [ ] Rutas de SPA funcionan correctamente

## 🎯 Resultado Esperado

Después de configurar:
- ✅ URL: `https://tu-proyecto.onrender.com`
- ✅ Auto-deploy al hacer push a `main`
- ✅ SSL automático
- ✅ Sitio funcionando correctamente

## 📚 Recursos

- [Documentación de Render](https://render.com/docs)
- [Render Static Sites](https://render.com/docs/static-sites)

