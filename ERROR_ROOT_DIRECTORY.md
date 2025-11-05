# 🔧 Error: package.json no encontrado en Render

## ⚠️ Error Detectado:
```
npm error path /opt/render/project/src/package.json
npm error enoent Could not read package.json
```

## 🔍 Causa:
Render está buscando `package.json` en `/opt/render/project/src/` cuando debería estar en `/opt/render/project/` (raíz).

Esto significa que el **Root Directory** está mal configurado en Render.

## ✅ Solución:

### Opción 1: Configurar en la UI de Render (RECOMENDADO)

1. Ve a tu proyecto en Render Dashboard
2. Click en **"Settings"**
3. Busca **"Build & Deploy"** → **"Root Directory"**
4. **IMPORTANTE:** Debe estar en **blanco** o ser **`.`**
   - Si dice `src` o cualquier otra carpeta, cámbialo a `.` o déjalo completamente vacío
5. Guarda los cambios
6. Haz un **Manual Deploy**

### Opción 2: Verificar estructura del repositorio

Asegúrate de que `package.json` esté en la raíz del repositorio:
```
proyecto-inmobiliarias/
├── package.json  ← Debe estar aquí
├── package-lock.json
├── vite.config.ts
├── src/
└── ...
```

## 🎯 Verificación:

Después de corregir, en los logs deberías ver:
```
==> Cloning from https://github.com/...
==> Checking out commit...
==> Running build command 'npm install && npm run build'...
==> Installing dependencies...
```

**NO** deberías ver:
```
npm error path /opt/render/project/src/package.json
```

## 📝 Nota:

Render puede haber detectado automáticamente `src/` como root directory si hay una carpeta `src/` en el repositorio. Necesitas especificar explícitamente que el root es `.` (raíz del repo).

