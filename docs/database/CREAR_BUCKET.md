# 🪣 Crear Bucket de Storage en Supabase

El error "Bucket not found" indica que el bucket `property-images` no existe. Sigue estos pasos para crearlo:

## 📋 Pasos para Crear el Bucket

### Paso 1: Acceder a Storage

1. Ve a tu proyecto en [Supabase Dashboard](https://supabase.com/dashboard)
2. Selecciona tu proyecto
3. En el menú lateral, haz clic en **"Storage"**

### Paso 2: Crear el Bucket

1. En la página de Storage, haz clic en el botón **"New bucket"** (o "Crear bucket")
2. Completa el formulario:
   - **Name**: `property-images` (⚠️ **DEBE ser exactamente este nombre**, sin espacios, todo en minúsculas)
   - **Public bucket**: ❌ **DESMARCAR** (NO debe ser público)
   - **File size limit**: Puedes dejarlo vacío o poner un límite (ej: 52428800 para 50MB)
   - **Allowed MIME types**: Puedes dejarlo vacío o especificar tipos permitidos (ej: `image/jpeg,image/png,image/webp`)
3. Haz clic en **"Create bucket"** (o "Crear")

### Paso 3: Verificar que el Bucket Existe

1. Deberías ver el bucket `property-images` en la lista de buckets
2. Haz clic en el bucket para verificar que está creado correctamente

### Paso 4: Configurar las Políticas

Después de crear el bucket, necesitas configurar las políticas:

#### Opción A: Usar el Script SQL (Recomendado)

1. Ve a **SQL Editor** en Supabase Dashboard
2. Copia y pega el contenido del archivo `fix-storage-policies.sql`
3. Ejecuta el script completo

#### Opción B: Configurar Manualmente desde el Dashboard

1. Haz clic en el bucket `property-images`
2. Ve a la pestaña **"Policies"**
3. Sigue las instrucciones en `CONFIGURAR_STORAGE_MANUAL.md`

### Paso 5: Reiniciar la Sesión

1. Cierra sesión en la aplicación (`http://localhost:5173/admin/login`)
2. Vuelve a iniciar sesión
3. Intenta subir una imagen nuevamente

## ✅ Verificación

Después de crear el bucket, deberías poder:
- ✅ Ver el bucket en la lista de Storage
- ✅ Subir imágenes desde la aplicación
- ✅ Ver las imágenes subidas

## 🆘 Solución de Problemas

### El bucket no aparece en la lista

- Verifica que el nombre sea exactamente `property-images` (sin espacios, sin mayúsculas)
- Refresca la página del Dashboard
- Verifica que estás en el proyecto correcto

### Aún recibo el error "Bucket not found"

1. Verifica que el nombre del bucket sea exactamente `property-images`
2. Revisa en `src/features/admin/api/admin-api.ts` que dice `.from('property-images')`
3. Asegúrate de que el bucket existe en el proyecto correcto de Supabase
4. Verifica que las variables de entorno `.env` apuntan al proyecto correcto

### Error al crear el bucket

- El nombre del bucket debe ser único en tu proyecto
- No puede contener espacios ni caracteres especiales
- Solo letras minúsculas, números y guiones

## 📝 Notas Importantes

- ⚠️ El nombre del bucket **DEBE ser exactamente** `property-images` (tal como está en el código)
- ⚠️ El bucket debe ser **NO público** (las políticas SQL manejarán el acceso)
- ⚠️ Después de crear el bucket, **siempre** configura las políticas antes de usar

