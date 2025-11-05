# 🔧 Solución Inmediata: Imágenes no se Cargan

La URL parece correcta pero la imagen no se carga. Esto **definitivamente** es un problema de políticas de Storage.

## ⚡ Solución Rápida (5 minutos)

### Paso 1: Verificar el Error Específico

1. Abre esta URL en tu navegador (debe ser una de tus imágenes):
   ```
   https://kvhmpwtkdxalimshngwd.supabase.co/storage/v1/object/public/property-images/properties/0.8378598706814443.jpg
   ```

2. ¿Qué ves?
   - **Error 403 Forbidden** → Las políticas no están configuradas
   - **Error 404 Not Found** → La imagen no existe en el bucket
   - **La imagen se muestra** → El problema está en otro lugar

### Paso 2: Ejecutar el Script SQL (CRÍTICO)

Ve a **Supabase Dashboard** → **SQL Editor** y ejecuta este script completo:

```sql
-- ============================================
-- SOLUCIÓN: Políticas de Storage para Imágenes
-- ============================================

-- 1. Eliminar políticas existentes que puedan estar causando conflicto
DROP POLICY IF EXISTS "Public Access for Images" ON storage.objects;
DROP POLICY IF EXISTS "Public Access" ON storage.objects;
DROP POLICY IF EXISTS "Allow public read access" ON storage.objects;

-- 2. Crear política de lectura pública (CRÍTICO)
CREATE POLICY "Public Access for Images"
ON storage.objects FOR SELECT
USING (bucket_id = 'property-images');

-- 3. Verificar que se creó correctamente
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual
FROM pg_policies
WHERE tablename = 'objects' 
  AND schemaname = 'storage'
  AND policyname = 'Public Access for Images';
```

### Paso 3: Verificar que el Bucket Existe

1. Ve a **Supabase Dashboard** → **Storage**
2. Verifica que existe el bucket `property-images`
3. Haz clic en el bucket
4. Ve a la pestaña **Files** y verifica que las imágenes están ahí

### Paso 4: Probar Nuevamente

1. Después de ejecutar el script SQL, **espera 10 segundos**
2. Recarga la página donde deberían aparecer las imágenes
3. Las imágenes deberían cargar ahora

## 🔍 Si Aún No Funciona

### Verificar las Políticas Manualmente

1. Ve a **Supabase Dashboard** → **Storage** → **property-images** → **Policies**
2. Deberías ver una política llamada **"Public Access for Images"**
3. La operación debe ser **SELECT**
4. La definición debe ser: `(bucket_id = 'property-images')`

### Verificar que las Imágenes Están en el Bucket

1. Ve a **Storage** → **property-images** → **Files**
2. Busca archivos con nombres como `0.8378598706814443.jpg`
3. Si **NO existen**, las imágenes no se subieron correctamente
4. Si **SÍ existen**, el problema es solo de políticas

## 📋 Checklist Final

- [ ] Ejecuté el script SQL en SQL Editor
- [ ] Verifiqué que la política "Public Access for Images" existe
- [ ] Verifiqué que el bucket `property-images` existe
- [ ] Verifiqué que las imágenes están en el bucket (Files)
- [ ] Esperé 10 segundos después de crear la política
- [ ] Recargué la página

## ⚠️ Nota Importante

Si el bucket es **NO público** (que es lo correcto), **debes** tener una política SQL que permita SELECT público. Sin esta política, aunque el bucket exista, las imágenes no serán accesibles públicamente.

