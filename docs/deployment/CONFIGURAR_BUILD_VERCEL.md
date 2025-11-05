# 🔧 Configurar Build en Vercel (SOLUCIÓN AL 404)

## ⚠️ PROBLEMA: Build completando en 116ms (no ejecuta el build real)

El build está completando muy rápido porque Vercel no está ejecutando `npm run build`.

## ✅ SOLUCIÓN: Configurar Build en la UI de Vercel

### Paso 1: Ir a Build Settings

1. Ve a tu proyecto en Vercel: https://vercel.com/dashboard
2. Selecciona tu proyecto: **proyecto-inmobiliarias**
3. Ve a **Settings** → **General**
4. Busca la sección **Build & Development Settings**
5. Haz clic en **Edit**

### Paso 2: Configurar Build Command Manualmente

**IMPORTANTE**: Configura estos valores EXACTOS:

#### Build Command:
```
npm run build
```

#### Output Directory:
```
dist
```

#### Install Command:
```
npm install
```

#### Root Directory:
```
./
```
(Deja en blanco o usa `./`)

### Paso 3: Guardar y Verificar

1. Haz clic en **Save**
2. Ve a **Deployments**
3. Haz clic en **Redeploy** en el último deployment
4. **NO** marques "Use existing Build Cache"
5. Haz clic en **Redeploy**

### Paso 4: Verificar Build Logs

En los Build Logs del nuevo deploy deberías ver:

```
> npm install
[instalación de paquetes...]

> npm run build
> tsc && vite build
vite v5.x.x building for production...
transforming...
✓ 1989 modules transformed.
rendering chunks...
✓ built in XXs
```

**NO deberías ver**:
```
Build Completed in /vercel/output [116ms]  ← Esto está mal
```

## 🔍 Si el Build Sigue Fallando

### Opción A: Usar Build Command Completo

Si el build simple no funciona, prueba:

**Build Command:**
```
npm ci && npm run build
```

### Opción B: Verificar Node.js Version

1. En **Settings** → **General** → **Node.js Version**
2. Selecciona: **18.x** o **20.x**
3. Guarda y redeploy

### Opción C: Limpiar Todo

1. **Settings** → **General** → **Clear Build Cache**
2. **Deployments** → **Redeploy** (sin cache)
3. Espera a que termine completamente

## 📋 Checklist Final

- [ ] Build Command configurado: `npm run build`
- [ ] Output Directory configurado: `dist`
- [ ] Install Command configurado: `npm install`
- [ ] Variables de entorno configuradas
- [ ] Cache limpiado
- [ ] Redeploy hecho sin usar cache
- [ ] Build logs muestran `npm run build` ejecutándose
- [ ] Build toma más de 10 segundos (no 116ms)

## 🎯 Resultado Esperado

Después de configurar correctamente, el build debería:
- Tardar al menos 15-30 segundos
- Mostrar logs de `npm install` y `npm run build`
- Generar archivos en `dist/`
- El sitio debería funcionar correctamente (no 404)

