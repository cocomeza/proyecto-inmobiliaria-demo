-- ============================================
-- Script para corregir políticas de Storage
-- Ejecutar en Supabase SQL Editor
-- ============================================
-- NOTA: RLS ya está habilitado por defecto en storage.objects
-- No necesitamos ni podemos ejecutar ALTER TABLE

-- 1. Eliminar políticas existentes para evitar conflictos (si existen)
DROP POLICY IF EXISTS "Public Access for Images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can upload images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can update images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can delete images" ON storage.objects;
DROP POLICY IF EXISTS "Public Access" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can upload" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can delete" ON storage.objects;

-- 2. Crear políticas actualizadas

-- Política de lectura pública para imágenes
CREATE POLICY "Public Access for Images"
ON storage.objects FOR SELECT
USING (bucket_id = 'property-images');

-- Política de escritura para usuarios autenticados
CREATE POLICY "Authenticated users can upload images"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'property-images' 
  AND auth.role() = 'authenticated'
);

-- Política de actualización para usuarios autenticados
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

-- Política de eliminación para usuarios autenticados
CREATE POLICY "Authenticated users can delete images"
ON storage.objects FOR DELETE
USING (
  bucket_id = 'property-images' 
  AND auth.role() = 'authenticated'
);

-- 3. Verificar que las políticas se crearon correctamente
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual
FROM pg_policies
WHERE tablename = 'objects' AND schemaname = 'storage'
ORDER BY policyname;

-- ============================================
-- NOTAS IMPORTANTES:
-- ============================================
-- 1. Asegúrate de que el bucket 'property-images' existe en Storage
-- 2. El bucket debe estar configurado como NO público (las políticas SQL manejan el acceso)
-- 3. Si el bucket tiene otro nombre, reemplaza 'property-images' en todas las políticas
-- 4. Después de ejecutar este script, reinicia la sesión en la aplicación

