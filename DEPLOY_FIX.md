# 🔧 Solución de Problemas de Deploy - Configuración Corregida

## ✅ Cambios Realizados

### 1. **vercel.json** - Simplificado
- Eliminado `installCommand` redundante (Vercel lo hace automáticamente)
- Eliminado `version: 2` (no necesario)
- Mantenido solo lo esencial: `buildCommand`, `outputDirectory`, `framework` y `rewrites`

### 2. **vite.config.ts** - Optimizado para Producción
- Agregada configuración explícita de `build`
- Configurado `base: '/'` para asegurar rutas correctas
- Configurado `outDir: 'dist'` explícitamente
- Optimizado minify con `esbuild`

### 3. **netlify.toml** - Mejorado
- Cambiado `npm run build` a `npm ci && npm run build` para builds más confiables
- Agregada versión de Node.js explícita: `NODE_VERSION = "18"`

## 🚀 Instrucciones para Deploy

### Vercel

1. **Configurar en la UI de Vercel** (IMPORTANTE):
   - Ve a Settings → General → Build & Development Settings
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install` (o déjalo en blanco)
   - **Framework Preset**: Vite (o déjalo en auto-detect)

2. **Variables de Entorno**:
   - Ve a Settings → Environment Variables
   - Agrega:
     - `VITE_SUPABASE_URL` = tu URL de Supabase
     - `VITE_SUPABASE_ANON_KEY` = tu clave anónima

3. **Hacer Deploy**:
   ```bash
   git add .
   git commit -m "Fix: Configuración de deploy corregida"
   git push
   ```

4. **Verificar Build Logs**:
   - Debe mostrar: `npm install` y luego `npm run build`
   - Debe tomar 15-30 segundos (no 116ms)
   - Debe generar archivos en `dist/`

### Netlify

1. **Conectar Repositorio**:
   - Ve a Netlify Dashboard
   - New site from Git
   - Selecciona tu repositorio

2. **Configuración Automática**:
   - Netlify detectará automáticamente `netlify.toml`
   - Build command: `npm ci && npm run build`
   - Publish directory: `dist`

3. **Variables de Entorno**:
   - Ve a Site settings → Environment variables
   - Agrega:
     - `VITE_SUPABASE_URL` = tu URL de Supabase
     - `VITE_SUPABASE_ANON_KEY` = tu clave anónima

4. **Deploy**:
   - Netlify hará deploy automáticamente al hacer push

## 🔍 Verificación

### Build Local (Siempre verificar antes de deploy)
```bash
npm run build
```

Debe completarse sin errores y generar:
- `dist/index.html`
- `dist/assets/index-*.js`
- `dist/assets/index-*.css`

### Verificar Deploy

1. **Vercel**:
   - Build logs deben mostrar TypeScript compilando y Vite build
   - No debe mostrar errores
   - El sitio debe cargar correctamente (no 404)

2. **Netlify**:
   - Build logs deben mostrar `npm ci` y luego `npm run build`
   - No debe mostrar errores
   - El sitio debe cargar correctamente

## ⚠️ Problemas Comunes

### Error: "Build Completed in 116ms"
- **Causa**: Vercel no está ejecutando el build command
- **Solución**: Configurar Build Command manualmente en la UI de Vercel

### Error: "Module not found"
- **Causa**: Dependencias no instaladas
- **Solución**: Verificar que `npm install` se ejecute antes del build

### Error: "404 NOT FOUND"
- **Causa**: Rutas no configuradas para SPA
- **Solución**: Verificar que `rewrites` esté en `vercel.json` y `redirects` en `netlify.toml`

### Error: "Environment variable not found"
- **Causa**: Variables de entorno no configuradas
- **Solución**: Agregar variables en Settings → Environment Variables

## 📝 Notas Importantes

1. **NO modificar `vercel-build` script** - Ya no es necesario, Vercel usa el build command configurado
2. **Siempre verificar build local** antes de hacer push
3. **Variables de entorno** deben tener el prefijo `VITE_` para Vite
4. **Node.js version** debe ser 18+ (configurado en `package.json` y `netlify.toml`)

## ✅ Checklist Final

- [ ] Build local funciona: `npm run build`
- [ ] `vercel.json` configurado correctamente
- [ ] `netlify.toml` configurado correctamente
- [ ] Variables de entorno configuradas en ambos hosting
- [ ] Build Command configurado en UI de Vercel (si es necesario)
- [ ] Deploy exitoso sin errores
- [ ] Sitio carga correctamente (no 404)

