# ✅ Checklist para Deploy en Vercel

## Antes de hacer el deploy

### 1. ✅ Verificar que el proyecto compila
```bash
npm run build
```
**Estado**: ✅ Compila correctamente

### 2. ✅ Variables de entorno
Asegúrate de tener estos valores listos:
- [ ] `VITE_SUPABASE_URL` - URL de tu proyecto Supabase
- [ ] `VITE_SUPABASE_ANON_KEY` - Clave anónima pública de Supabase

### 3. ✅ Configuración de Supabase
- [ ] Tabla `properties` creada con las políticas RLS correctas
- [ ] Bucket `property-images` creado y configurado como público
- [ ] Políticas de storage configuradas correctamente
- [ ] Usuario administrador creado en Supabase Auth

### 4. ✅ Archivos de configuración
- [x] `vercel.json` creado
- [x] `.vercelignore` creado
- [x] `.env.example` creado
- [x] `.gitignore` actualizado (incluye `.env`)

### 5. ✅ Git
- [ ] Código subido a un repositorio Git (GitHub, GitLab o Bitbucket)
- [ ] `.env` NO está en el repositorio (verificado en `.gitignore`)

## Pasos para deploy

### Paso 1: Conectar repositorio
1. Ve a [vercel.com/new](https://vercel.com/new)
2. Conecta tu repositorio Git
3. Vercel detectará automáticamente que es un proyecto Vite

### Paso 2: Configurar variables de entorno
En Vercel Dashboard → Settings → Environment Variables, agrega:

| Variable | Valor | Ambientes |
|----------|-------|-----------|
| `VITE_SUPABASE_URL` | `https://tu-proyecto.supabase.co` | Production, Preview, Development |
| `VITE_SUPABASE_ANON_KEY` | `tu_clave_anonima` | Production, Preview, Development |

### Paso 3: Deploy
1. Haz clic en "Deploy"
2. Espera a que termine el build (aproximadamente 1-2 minutos)
3. Verifica que no haya errores en el build log

### Paso 4: Verificar
1. Visita la URL que Vercel te proporciona
2. Verifica que:
   - [ ] La página carga correctamente
   - [ ] Las propiedades se muestran
   - [ ] Las imágenes cargan
   - [ ] El login de admin funciona
   - [ ] El mapa se carga
   - [ ] Todas las rutas funcionan (no hay 404)

## Configuración automática

Vercel detectará automáticamente:
- ✅ Framework: Vite
- ✅ Build Command: `npm run build`
- ✅ Output Directory: `dist`
- ✅ Install Command: `npm install`

## Archivos importantes creados

- `vercel.json` - Configuración de Vercel (rewrites para SPA)
- `.vercelignore` - Archivos que no se desplegarán
- `.env.example` - Template de variables de entorno
- `DEPLOY_VERCEL.md` - Guía completa de deploy

## Notas importantes

1. **Variables de entorno**: Deben empezar con `VITE_` para que Vite las incluya en el build
2. **Rutas SPA**: Todas las rutas están configuradas para redirigir a `index.html` (ver `vercel.json`)
3. **Build**: Si hay errores, revisa el build log en Vercel Dashboard
4. **Cache**: Los assets tienen cache de 1 año para mejor rendimiento

## Solución de problemas comunes

### Error: "Module not found"
- Verifica que todas las dependencias estén en `package.json`
- Ejecuta `npm install` localmente para verificar

### Error: "Environment variable not found"
- Verifica que las variables empiecen con `VITE_`
- Reinicia el deploy después de agregar variables

### Imágenes no cargan
- Verifica que el bucket de Supabase sea público
- Revisa las políticas de storage en Supabase

### Rutas no funcionan (404)
- Verifica que `vercel.json` tenga el rewrite correcto
- Asegúrate de que todas las rutas redirijan a `index.html`

## 🎉 ¡Listo para deploy!

Sigue los pasos arriba y tu aplicación estará en línea en minutos.
