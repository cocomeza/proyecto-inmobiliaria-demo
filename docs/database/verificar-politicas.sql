-- ============================================
-- Script de Verificación de Políticas
-- Ejecuta esto para ver qué políticas existen
-- ============================================

-- Ver todas las políticas de storage
SELECT 
  schemaname,
  tablename,
  policyname,
  permissive,
  roles,
  cmd,
  qual
FROM pg_policies
WHERE tablename = 'objects' 
  AND schemaname = 'storage'
ORDER BY policyname;

-- Verificar si existe la política pública
SELECT 
  policyname,
  cmd,
  qual
FROM pg_policies
WHERE tablename = 'objects' 
  AND schemaname = 'storage'
  AND policyname = 'Public Access for Images';

