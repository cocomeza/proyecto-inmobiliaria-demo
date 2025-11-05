# 🔧 Solución DEFINITIVA: Root Directory en Render

## ⚠️ Error Actual:
```
npm error path /opt/render/project/src/package.json
npm error enoent Could not read package.json
```

## 🎯 Problema:
Render está configurado para buscar en `/src/` cuando debe buscar en la raíz (`.`).

## ✅ SOLUCIÓN PASO A PASO:

### Paso 1: Acceder a Settings
1. Ve a [render.com](https://render.com) y entra a tu cuenta
2. En el Dashboard, encuentra tu proyecto **"proyecto-inmobiliaria"**
3. Click en el nombre del proyecto para abrirlo
4. En el menú lateral izquierdo, click en **"Settings"**

### Paso 2: Configurar Root Directory (CRÍTICO)
1. En la página de Settings, baja hasta la sección **"Build & Deploy"**
2. Busca el campo **"Root Directory"**
3. **IMPORTANTE:** 
   - Si dice `src` → Cámbialo a `.` (punto)
   - Si dice cualquier otra cosa → Cámbialo a `.` (punto)
   - Si está vacío → Déjalo así (o pon `.`)
4. **El Root Directory DEBE estar vacío o ser `.`** (punto)

### Paso 3: Verificar Build Command
En la misma sección, verifica que:
- **Build Command:** `npm install && npm run build`
- **Publish Directory:** `dist`

### Paso 4: Guardar Cambios
1. Scroll hasta abajo de la página
2. Click en **"Save Changes"** (o el botón de guardar)

### Paso 5: Hacer Deploy Manual
1. En el menú lateral, click en **"Manual Deploy"**
2. Selecciona **"Deploy latest commit"**
3. Click en **"Deploy"**
4. Espera a que termine el build

## ✅ Verificación:

Después del deploy, deberías ver en los logs:
```
==> Running build command 'npm install && npm run build'...
==> Installing dependencies...
==> Building...
✓ built successfully
```

**NO deberías ver:**
```
npm error path /opt/render/project/src/package.json
```

## 📸 Ubicación Visual:

```
Render Dashboard
├── Tu Proyecto (proyecto-inmobiliaria)
│   ├── Settings ← Click aquí
│   │   ├── Build & Deploy ← Esta sección
│   │   │   ├── Root Directory: . ← Debe estar aquí
│   │   │   ├── Build Command: npm install && npm run build
│   │   │   └── Publish Directory: dist
```

## 🔍 Si No Encuentras "Root Directory":

1. Asegúrate de estar en **"Settings"** (no en "Environment" o "Redirects")
2. Busca la sección **"Build & Deploy"**
3. Si no ves "Root Directory", puede estar en una sección expandible
4. Busca cualquier campo que diga "Directory" o "Path"

## ⚠️ Si Aún No Funciona:

1. **Elimina el proyecto y créalo de nuevo:**
   - Settings → Delete Service
   - Crea un nuevo Static Site
   - Durante la creación, asegúrate de que el Root Directory esté vacío

2. **O verifica la estructura del repo:**
   - Asegúrate de que `package.json` esté en la raíz del repositorio
   - No debe estar dentro de ninguna carpeta

## 📝 Nota Final:

El `render.yaml` puede no estar siendo leído por Render para Static Sites. Es mejor configurarlo manualmente en la UI.

