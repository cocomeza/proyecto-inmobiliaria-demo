# 🔄 Recrear Proyecto en Vercel desde Cero

## 🎯 ¿Por qué recrear?

Si Vercel no está ejecutando el build correctamente, recrear el proyecto puede ayudar porque:
- Vercel detectará automáticamente que es un proyecto Vite
- Configurará el build command automáticamente
- Evitará configuraciones incorrectas previas

## ✅ Opción 1: Recrear en Vercel (Más Rápido)

**NO necesitas eliminar el repositorio de GitHub.** Solo recrea el proyecto en Vercel:

### Pasos:

1. **Ve a Vercel Dashboard**: https://vercel.com/dashboard

2. **Elimina el proyecto actual**:
   - Selecciona **proyecto-inmobiliarias**
   - Ve a **Settings** → **General**
   - Desplázate hasta el final
   - Haz clic en **Delete Project**
   - Confirma la eliminación

3. **Crea un nuevo proyecto**:
   - Haz clic en **Add New** → **Project**
   - Selecciona tu repositorio: **cocomeza/proyecto-inmobiliarias**
   - Vercel debería detectar automáticamente:
     - **Framework Preset**: Vite
     - **Build Command**: `npm run build`
     - **Output Directory**: `dist`
     - **Install Command**: `npm install`

4. **Configura Variables de Entorno**:
   - Antes de hacer deploy, haz clic en **Environment Variables**
   - Agrega:
     - `VITE_SUPABASE_URL` = tu URL de Supabase
     - `VITE_SUPABASE_ANON_KEY` = tu clave anónima
   - Selecciona todos los ambientes (Production, Preview, Development)

5. **Haz Deploy**:
   - Haz clic en **Deploy**
   - Espera a que termine

6. **Verifica Build Logs**:
   - Deberías ver:
     ```
     > npm install
     > npm run build
     > tsc && vite build
     vite v5.x.x building for production...
     ✓ built in XXs
     ```

## ✅ Opción 2: Eliminar y Re-subir a GitHub (Más Completo)

Si prefieres empezar desde cero completamente:

### Pasos:

1. **Elimina el proyecto en Vercel**:
   - Settings → General → Delete Project

2. **Elimina el repositorio en GitHub** (opcional):
   - Ve a https://github.com/cocomeza/proyecto-inmobiliarias/settings
   - Desplázate hasta "Danger Zone"
   - Haz clic en "Delete this repository"
   - Confirma

3. **Crea nuevo repositorio en GitHub**:
   - Crea un nuevo repositorio con el mismo nombre
   - O usa un nombre diferente

4. **Sube el código**:
   ```bash
   git remote remove origin
   git remote add origin https://github.com/cocomeza/proyecto-inmobiliarias.git
   git push -u origin main
   ```

5. **Conecta en Vercel**:
   - Add New → Project
   - Selecciona el nuevo repositorio
   - Vercel detectará Vite automáticamente
   - Configura variables de entorno
   - Deploy

## 🎯 Recomendación

**Usa la Opción 1** (recrear en Vercel sin tocar GitHub):
- ✅ Más rápido
- ✅ No pierdes el historial de commits
- ✅ Vercel detectará automáticamente Vite
- ✅ Configurará el build correctamente

## ⚠️ IMPORTANTE

Después de recrear, **verifica que Vercel haya detectado correctamente**:
- Framework: Vite
- Build Command: `npm run build`
- Output Directory: `dist`

Si no detectó automáticamente, configúralo manualmente en Settings → General → Build & Development Settings.

## 📋 Checklist Después de Recrear

- [ ] Vercel detectó Framework: Vite
- [ ] Build Command: `npm run build`
- [ ] Output Directory: `dist`
- [ ] Variables de entorno configuradas
- [ ] Build logs muestran `npm run build` ejecutándose
- [ ] Build tarda más de 10 segundos
- [ ] Sitio funciona correctamente

