# 🔍 Verificar Configuración del Bucket

Si el bucket existe pero aún recibes "Bucket not found", verifica estos puntos:

## ✅ Verificación 1: Nombre Exacto del Bucket

1. Ve a **Supabase Dashboard** → **Storage**
2. Verifica que el bucket se llama **exactamente** `property-images`:
   - ✅ Sin espacios
   - ✅ Todo en minúsculas
   - ✅ Sin guiones adicionales
   - ✅ Sin caracteres especiales

3. **Si el nombre es diferente** (por ejemplo `property_images`, `Property-Images`, etc.):
   - Opción A: Renombrar el bucket a `property-images`
   - Opción B: Actualizar el código para usar el nombre correcto

## ✅ Verificación 2: Configuración del Bucket

1. Haz clic en el bucket `property-images`
2. Ve a **Settings** o **Configuración**
3. Verifica:
   - **Public bucket**: Debe estar **DESMARCADO** (NO público)
   - El nombre del bucket es correcto

## ✅ Verificación 3: Políticas de Storage

1. Ve a **Storage** → **property-images** → **Policies**
2. Debe existir esta política:
   - **Nombre**: `Public Access for Images`
   - **Operación**: `SELECT`
   - **Target roles**: `public` o `anon`

3. Si **NO existe**, ejecuta en SQL Editor:

```sql
CREATE POLICY "Public Access for Images"
ON storage.objects FOR SELECT
USING (bucket_id = 'property-images');
```

## ✅ Verificación 4: Las Imágenes Están en el Lugar Correcto

1. Ve a **Storage** → **property-images** → **Files**
2. Verifica que las imágenes están directamente en el bucket
3. O si están en una carpeta `properties/`, verifica el path completo

## ✅ Verificación 5: Formato de la URL

La URL debería tener este formato exacto:
```
https://[proyecto].supabase.co/storage/v1/object/public/property-images/properties/[archivo].jpg
```

Si falta `/public/` o el path es diferente, puede causar el error.

## 🔧 Si Nada Funciona

Prueba con una URL firmada (signed URL) en lugar de URL pública. Esto requiere cambios en el código.

