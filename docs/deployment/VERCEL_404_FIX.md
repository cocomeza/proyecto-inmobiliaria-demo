# 🔧 Solución Error 404 en Vercel

## Problema
El deploy aparece como "Ready" pero muestra un error 404 al acceder al sitio.

## Causa
Vercel no está sirviendo correctamente el archivo `index.html` para las rutas de React Router.

## Solución

### 1. Verificar `vercel.json`

El archivo `vercel.json` debe tener esta configuración mínima:

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

### 2. Verificar Variables de Entorno

Asegúrate de tener configuradas en Vercel:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

**Cómo configurarlas:**
1. Ve a tu proyecto en Vercel
2. Settings → Environment Variables
3. Agrega las variables
4. Haz un nuevo deploy

### 3. Verificar Build

El build debe generar correctamente:
- `dist/index.html`
- `dist/assets/` con los archivos JS y CSS

### 4. Si el problema persiste

1. **Limpiar cache de Vercel:**
   - Settings → General → Clear Build Cache
   - Haz un nuevo deploy

2. **Verificar logs de build:**
   - Deployment → Build Logs
   - Busca errores o warnings

3. **Verificar que el outputDirectory sea correcto:**
   - Vercel debería detectar automáticamente `dist/` para proyectos Vite
   - Si no, agrega `"outputDirectory": "dist"` en `vercel.json`

### 5. Configuración Recomendada Completa

Si necesitas más control, usa esta configuración:

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "devCommand": "npm run dev",
  "installCommand": "npm install",
  "framework": "vite",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

## Checklist

- [ ] `vercel.json` tiene la configuración de rewrites
- [ ] Variables de entorno están configuradas
- [ ] Build local funciona (`npm run build`)
- [ ] `dist/index.html` existe después del build
- [ ] Cache de Vercel limpiado
- [ ] Nuevo deploy realizado después de los cambios

## Recursos

- [Documentación de Vercel - Rewrites](https://vercel.com/docs/configuration/routes#rewrites)
- [Vite + Vercel](https://vercel.com/guides/how-to-use-vite-with-vercel)

