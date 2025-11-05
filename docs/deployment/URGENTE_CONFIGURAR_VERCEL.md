# 🚨 URGENTE: Configurar Build en Vercel

## ❌ Problema Detectado

Vercel está ejecutando `vite build` directamente sin instalar dependencias primero, causando el error:
```
sh: line 1: vite: command not found
Error: Command "vite build" exited with 127
```

## ✅ Solución Inmediata

**Debes configurar esto AHORA en la UI de Vercel:**

### Paso 1: Ir a Settings
1. Abre tu proyecto en Vercel
2. Ve a **Settings** (Configuración)
3. Click en **General**
4. Scroll hasta **Build & Development Settings**

### Paso 2: Configurar Build Settings

Configura estos valores **EXACTAMENTE**:

```
Build Command: npm install && npm run build
Output Directory: dist
Install Command: npm install
Framework Preset: Vite (o deja en blanco)
Root Directory: . (o deja vacío)
```

### Paso 3: Verificar Environment Variables

Asegúrate de que estas variables estén configuradas:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

**Selecciona para:** Production, Preview, Development

### Paso 4: Guardar y Redeploy

1. Click en **Save**
2. Ve a **Deployments**
3. Click en los 3 puntos (...) del último deployment
4. Click en **Redeploy**

## 🔍 Por Qué Esto Es Necesario

Vercel está intentando ejecutar `vite build` directamente, pero:
- No está ejecutando `npm install` primero
- No está usando el script `npm run build` que ejecuta `tsc && vite build`

Al configurar manualmente el Build Command, Vercel ejecutará:
1. `npm install` (instala dependencias)
2. `npm run build` (ejecuta TypeScript + Vite build)

## ✅ Verificación

Después de configurar, el build debería:
- Tomar más de 1 segundo (no 100ms)
- Mostrar en los logs: `Running "npm install"`
- Mostrar en los logs: `Running "npm run build"`
- Generar archivos en `dist/`

## 📞 Si Aún No Funciona

Si después de configurar sigue fallando:
1. Elimina el proyecto en Vercel
2. Vuelve a importarlo desde GitHub
3. Configura los settings ANTES del primer deploy

