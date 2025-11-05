# ✅ Solución Final: Imágenes en Bucket pero No se Visualizan

Si el bucket existe y las imágenes están ahí, pero aún ves "Bucket not found", el problema son las **políticas de Storage**.

## 🔧 Solución Paso a Paso

### Paso 1: Ejecutar Script SQL Completo

Ve a **Supabase Dashboard** → **SQL Editor** y ejecuta este script **COMPLETO**:

```sql
-- ============================================
-- SOLUCIÓN: Políticas de Storage COMPLETAS
-- ============================================

-- 1. Eliminar políticas existentes que puedan causar conflicto
DROP POLICY IF EXISTS "Public Access for Images" ON storage.objects;
DROP POLICY IF EXISTS "Public Access" ON storage.objects;
DROP POLICY IF EXISTS "Allow public read access" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can upload images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can update images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can delete images" ON storage.objects;

-- 2. Crear política de lectura pública (CRÍTICO)
CREATE POLICY "Public Access for Images"
ON storage.objects FOR SELECT
USING (bucket_id = 'property-images');

-- 3. Política de escritura para usuarios autenticados
CREATE POLICY "Authenticated users can upload images"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'property-images' 
  AND auth.role() = 'authenticated'
);

-- 4. Política de actualización para usuarios autenticados
CREATE POLICY "Authenticated users can update images"
ON storage.objects FOR UPDATE
USING (
  bucket_id = 'property-images' 
  AND auth.role() = 'authenticated'
)
WITH CHECK (
  bucket_id = 'property-images' 
  AND auth.role() = 'authenticated'
);

-- 5. Política de eliminación para usuarios autenticados
CREATE POLICY "Authenticated users can delete images"
ON storage.objects FOR DELETE
USING (
  bucket_id = 'property-images' 
  AND auth.role() = 'authenticated'
);

-- 6. Verificar que las políticas se crearon
SELECT schemaname, tablename, policyname, permissive, roles, cmd
FROM pg_policies
WHERE tablename = 'objects' 
  AND schemaname = 'storage'
  AND bucket_id = 'property-images'
ORDER BY policyname;
```

### Paso 2: Verificar las Políticas en el Dashboard

1. Ve a **Supabase Dashboard** → **Storage** → **property-images** → **Policies**
2. Debes ver **4 políticas**:
   - ✅ `Public Access for Images` (SELECT)
   - ✅ `Authenticated users can upload images` (INSERT)
   - ✅ `Authenticated users can update images` (UPDATE)
   - ✅ `Authenticated users can delete images` (DELETE)

### Paso 3: Verificar el Nombre del Bucket

1. Ve a **Storage** en Supabase Dashboard
2. Verifica que el bucket se llama **exactamente** `property-images`
3. Si tiene otro nombre (con guiones, mayúsculas, espacios), puedes:
   - Opción A: Renombrar el bucket a `property-images`
   - Opción B: Actualizar todas las políticas para usar el nombre correcto

### Paso 4: Esperar y Recargar

1. Después de ejecutar el script SQL, **espera 15-20 segundos**
2. Recarga completamente la página donde deberían aparecer las imágenes (Ctrl+F5)
3. Intenta abrir una URL de imagen directamente en el navegador

### Paso 5: Verificar una URL Directamente

Abre esta URL en tu navegador:
```
https://kvhmpwtkdxalimshngwd.supabase.co/storage/v1/object/public/property-images/properties/[nombre-archivo].jpg
```

Reemplaza `[nombre-archivo]` con el nombre real de una imagen que esté en el bucket.

**Qué deberías ver:**
- ✅ **Si ves la imagen**: Las políticas están funcionando, el problema puede estar en el código
- ❌ **Si ves 403**: La política de SELECT no está funcionando, vuelve a ejecutar el script
- ❌ **Si ves 404**: El nombre del archivo o la ruta no es correcta

## 🔍 Verificación Adicional

### Verificar que las Imágenes Están en la Ruta Correcta

1. Ve a **Storage** → **property-images** → **Files**
2. Las imágenes deben estar en una carpeta llamada `properties/`
3. Si están directamente en el bucket (sin carpeta), el código necesita ajuste

### Si las Imágenes Están Directamente en el Bucket (sin carpeta `properties/`)

Si las imágenes están directamente en el bucket y NO en una carpeta `properties/`, necesitas ajustar el código. Las URLs generadas esperan el path `properties/[archivo]`, pero las imágenes están en `[archivo]`.

## 📋 Checklist Final

- [ ] Ejecuté el script SQL completo
- [ ] Verifiqué que las 4 políticas existen en Storage → Policies
- [ ] Verifiqué que el bucket se llama exactamente `property-images`
- [ ] Esperé 15-20 segundos después de ejecutar el script
- [ ] Recargué la página completamente (Ctrl+F5)
- [ ] Probé abrir una URL de imagen directamente en el navegador
- [ ] Verifiqué que las imágenes están en la carpeta `properties/` dentro del bucket

## ⚠️ Si Aún No Funciona

Comparte:
1. El resultado de abrir la URL de imagen directamente en el navegador
2. Una captura de pantalla de Storage → property-images → Policies
3. Una captura de pantalla de Storage → property-images → Files (mostrando la estructura de carpetas)

