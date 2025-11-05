# 🗑️ Cómo Eliminar un Proyecto en Netlify

## 📋 Pasos para Eliminar el Proyecto:

### Paso 1: Ir a Site Settings
1. Ve a tu dashboard de Netlify: [app.netlify.com](https://app.netlify.com)
2. Selecciona el proyecto que quieres eliminar (click en el nombre del sitio)

### Paso 2: Ir a Site Settings
1. En la página del proyecto, ve a **"Site settings"** (o **"Site configuration"**)
   - Puede estar en el menú superior o en el sidebar izquierdo
   - O busca "Settings" en la barra de navegación

### Paso 3: Ir a General Settings
1. En el menú de Settings, busca **"General"** o **"Site information"**
2. Scroll hasta el final de la página

### Paso 4: Eliminar el Proyecto
1. Busca la sección **"Danger zone"** o **"Delete site"**
2. Click en **"Delete site"** o **"Delete this site"**
3. Netlify te pedirá confirmación:
   - Escribe el nombre del sitio para confirmar
   - O simplemente confirma la eliminación
4. Click en **"Delete"** o **"Delete site"**

### Paso 5: Confirmación
1. El proyecto será eliminado permanentemente
2. Recibirás una confirmación
3. Volverás al dashboard principal

## ⚠️ IMPORTANTE:
- **Esta acción es PERMANENTE** - No se puede deshacer
- El sitio dejará de estar disponible inmediatamente
- Las variables de entorno también se eliminarán
- El historial de deploys se perderá

## ✅ Después de Eliminar:
Si quieres crear un proyecto nuevo:
1. Click en **"Add new site"**
2. Selecciona **"Import an existing project"**
3. Conecta con GitHub
4. Selecciona tu repositorio
5. **Configura ANTES del deploy:**
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Agrega las variables de entorno
7. Deploy

## 🔍 Si no encuentras la opción:
1. Asegúrate de estar en el proyecto correcto
2. Ve a: `https://app.netlify.com/sites/[nombre-del-proyecto]/settings/general`
3. Scroll hasta el final
4. Busca "Danger zone" o "Delete site"

## 📝 Nota:
Si tienes un plan de pago, eliminar el proyecto no cancela tu suscripción. Debes cancelar la suscripción por separado si es necesario.

