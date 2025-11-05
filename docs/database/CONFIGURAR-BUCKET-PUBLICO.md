# Configurar Bucket como Público

## Pasos para hacer el bucket público:

1. **Ve a Supabase Dashboard** → Storage → Buckets
2. **Haz clic en el bucket `property-images`** (o créalo si no existe)
3. **Habilita la opción "Public bucket"** (marca la casilla)
4. **Guarda los cambios**

## Ventajas de un bucket público:

- ✅ Las URLs públicas funcionan directamente sin necesidad de políticas de SELECT
- ✅ Más simple de configurar
- ✅ Mejor rendimiento (no necesita verificar políticas)

## Consideraciones de seguridad:

- ⚠️ Cualquier persona con la URL puede acceder a las imágenes
- ⚠️ Asegúrate de que solo los usuarios autenticados puedan subir imágenes (políticas de INSERT)
- ✅ Las políticas de INSERT, UPDATE y DELETE siguen siendo necesarias para proteger la escritura

## Políticas recomendadas (si el bucket es público):

Si el bucket es público, NO necesitas la política de SELECT, pero SÍ necesitas las políticas de escritura:

```sql
-- Eliminar la política de SELECT (no es necesaria si el bucket es público)
DROP POLICY IF EXISTS "Public Access for Images" ON storage.objects;

-- Mantener las políticas de escritura para usuarios autenticados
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
```

## Después de configurar:

1. Recarga la aplicación
2. Las imágenes deberían cargarse correctamente
3. Si ya tienes imágenes subidas, deberían funcionar automáticamente

