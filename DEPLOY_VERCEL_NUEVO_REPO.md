# Deploy en Vercel con Nuevo Repositorio

## ✅ Repositorio Nuevo
**URL:** https://github.com/cocomeza/proyecto-inmobiliaria-demo.git

## 📋 Pasos para Deploy en Vercel

### 1. Conectar Nuevo Repositorio

1. Ve a [Vercel Dashboard](https://vercel.com/dashboard)
2. Click en **"Add New..."** → **"Project"**
3. En "Import Git Repository", busca o pega:
   ```
   cocomeza/proyecto-inmobiliaria-demo
   ```
4. Click en **"Import"**

### 2. Configuración del Proyecto

**Framework Preset:** Vite (o déjalo en "Other" - Vercel lo detectará automáticamente)

**Root Directory:** 
- **DEJAR VACÍO** o poner: `.`
- **NO** poner `src` ni ninguna otra carpeta

**Build Command:** 
```
npm install && npm run build
```

**Output Directory:** 
```
dist
```

**Install Command:** 
```
npm install
```

### 3. Variables de Entorno

Agrega estas variables de entorno en Vercel:

```
VITE_SUPABASE_URL=tu_url_de_supabase
VITE_SUPABASE_ANON_KEY=tu_anon_key_de_supabase
```

**Cómo agregar:**
1. En la configuración del proyecto, ve a **"Environment Variables"**
2. Agrega cada variable
3. Marca **"Production"**, **"Preview"** y **"Development"**

### 4. Configuración Avanzada (Opcional)

Si quieres usar el archivo `vercel.json` que ya tienes:

El archivo `vercel.json` en la raíz del proyecto ya está configurado correctamente:
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

### 5. Deploy

1. Click en **"Deploy"**
2. Vercel detectará automáticamente:
   - ✅ `package.json` en la raíz
   - ✅ Framework: Vite
   - ✅ Build command: `npm run build`
   - ✅ Output: `dist`

### 6. Verificar Deploy

Después del deploy, verifica:
- ✅ El build se completó sin errores
- ✅ El sitio está accesible
- ✅ Las rutas funcionan (no hay 404 en rutas internas)

## 🔍 Si Hay Problemas

### Error: "package.json not found"
- Verifica que **Root Directory** esté vacío o sea `.`
- Verifica que el repositorio esté correctamente conectado

### Error: "Build failed"
- Revisa los logs en Vercel
- Verifica que las variables de entorno estén configuradas

### Rutas dan 404
- Verifica que `vercel.json` tenga las reglas de rewrite
- El archivo ya está configurado correctamente

## ✅ Checklist Final

- [ ] Repositorio conectado: `proyecto-inmobiliaria-demo`
- [ ] Root Directory: vacío o `.`
- [ ] Build Command: `npm install && npm run build`
- [ ] Output Directory: `dist`
- [ ] Variables de entorno configuradas
- [ ] Deploy exitoso

## 🎯 Resultado Esperado

Después del deploy, tendrás:
- ✅ Sitio funcionando en producción
- ✅ Rutas funcionando correctamente
- ✅ Conexión con Supabase activa
- ✅ Panel de admin accesible

