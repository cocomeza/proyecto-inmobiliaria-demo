-- ============================================
-- Script para políticas de Storage con Bucket PÚBLICO
-- Ejecutar en Supabase SQL Editor
-- ============================================
-- NOTA: Este script es para cuando el bucket está marcado como PÚBLICO
-- Si el bucket es público, NO necesitas la política de SELECT
-- ============================================

-- 1. Eliminar políticas existentes para evitar conflictos (si existen)
DROP POLICY IF EXISTS "Public Access for Images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can upload images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can update images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can delete images" ON storage.objects;
DROP POLICY IF EXISTS "Public Access" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can upload" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can delete" ON storage.objects;

-- 2. Crear políticas de escritura (SOLO necesarias si el bucket es público)
-- NOTA: La lectura (SELECT) no necesita política si el bucket es público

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
-- PASOS IMPORTANTES:
-- ============================================
-- 1. Ve a Storage → Buckets en Supabase Dashboard
-- 2. Haz clic en el bucket 'property-images'
-- 3. Marca la casilla "Public bucket" ✅
-- 4. Guarda los cambios
-- 5. Ejecuta este script SQL
-- 6. Recarga tu aplicación
-- ============================================

