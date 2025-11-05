# 🔧 Configurar Storage Manualmente (Alternativa)

Si el script SQL no funciona debido a permisos, puedes configurar las políticas de Storage manualmente desde el Dashboard de Supabase.

## 📋 Pasos Manuales

### Paso 1: Verificar/Crear el Bucket

1. Ve a tu proyecto en [Supabase Dashboard](https://supabase.com/dashboard)
2. Ve a **Storage** en el menú lateral
3. Verifica que existe un bucket llamado `property-images`
4. Si no existe:
   - Haz clic en **"New bucket"**
   - **Name**: `property-images`
   - **Public bucket**: ❌ Desmarcado (NO público)
   - Haz clic en **"Create bucket"**

### Paso 2: Configurar Políticas desde el Dashboard

1. En la página de Storage, haz clic en el bucket `property-images`
2. Ve a la pestaña **"Policies"**
3. Haz clic en **"New Policy"**

#### Política 1: Lectura Pública (SELECT)

- **Policy Name**: `Public Access for Images`
- **Allowed Operation**: `SELECT`
- **Policy Definition**: 
  ```sql
  (bucket_id = 'property-images')
  ```
- Haz clic en **"Save"**

#### Política 2: Subida para Autenticados (INSERT)

- Haz clic en **"New Policy"** nuevamente
- **Policy Name**: `Authenticated users can upload images`
- **Allowed Operation**: `INSERT`
- **Policy Definition**:
  ```sql
  (bucket_id = 'property-images' AND auth.role() = 'authenticated')
  ```
- Haz clic en **"Save"**

#### Política 3: Actualización para Autenticados (UPDATE)

- Haz clic en **"New Policy"** nuevamente
- **Policy Name**: `Authenticated users can update images`
- **Allowed Operation**: `UPDATE`
- **Policy Definition** (Using):
  ```sql
  (bucket_id = 'property-images' AND auth.role() = 'authenticated')
  ```
- **With Check**:
  ```sql
  (bucket_id = 'property-images' AND auth.role() = 'authenticated')
  ```
- Haz clic en **"Save"**

#### Política 4: Eliminación para Autenticados (DELETE)

- Haz clic en **"New Policy"** nuevamente
- **Policy Name**: `Authenticated users can delete images`
- **Allowed Operation**: `DELETE`
- **Policy Definition**:
  ```sql
  (bucket_id = 'property-images' AND auth.role() = 'authenticated')
  ```
- Haz clic en **"Save"**

### Paso 3: Verificar las Políticas

Después de crear todas las políticas, deberías ver 4 políticas en la lista:
- ✅ `Public Access for Images` (SELECT)
- ✅ `Authenticated users can upload images` (INSERT)
- ✅ `Authenticated users can update images` (UPDATE)
- ✅ `Authenticated users can delete images` (DELETE)

### Paso 4: Reiniciar Sesión

1. Cierra sesión en la aplicación (`http://localhost:5173/admin/login`)
2. Vuelve a iniciar sesión
3. Intenta subir una imagen nuevamente

## 🎯 Resumen de Políticas

| Operación | Política | Condición |
|-----------|---------|-----------|
| SELECT | `Public Access for Images` | `bucket_id = 'property-images'` |
| INSERT | `Authenticated users can upload images` | `bucket_id = 'property-images' AND auth.role() = 'authenticated'` |
| UPDATE | `Authenticated users can update images` | `bucket_id = 'property-images' AND auth.role() = 'authenticated'` |
| DELETE | `Authenticated users can delete images` | `bucket_id = 'property-images' AND auth.role() = 'authenticated'` |

## ✅ Verificación Final

Si todo está configurado correctamente:
- ✅ Las imágenes se pueden ver públicamente (SELECT)
- ✅ Solo usuarios autenticados pueden subir (INSERT)
- ✅ Solo usuarios autenticados pueden actualizar (UPDATE)
- ✅ Solo usuarios autenticados pueden eliminar (DELETE)

## 🆘 Si Aún No Funciona

1. Verifica que el nombre del bucket es exactamente `property-images` (sin espacios, sin mayúsculas)
2. Verifica que estás autenticado en la aplicación
3. Revisa la consola del navegador para errores específicos
4. Asegúrate de que las políticas están guardadas correctamente en el Dashboard

