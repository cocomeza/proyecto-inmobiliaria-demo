-- ============================================
-- Script de configuración de Supabase
-- Para la aplicación de gestión inmobiliaria
-- ============================================

-- 1. Crear tabla properties
CREATE TABLE IF NOT EXISTS properties (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  price NUMERIC(10, 2) NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('casa', 'apartamento', 'terreno', 'local')),
  status TEXT NOT NULL CHECK (status IN ('disponible', 'reservado', 'vendido', 'alquilado')),
  address TEXT NOT NULL,
  bedrooms INTEGER,
  bathrooms INTEGER,
  images TEXT[] DEFAULT '{}',
  featured BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Crear índices para búsquedas rápidas
CREATE INDEX IF NOT EXISTS idx_properties_type ON properties(type);
CREATE INDEX IF NOT EXISTS idx_properties_status ON properties(status);
CREATE INDEX IF NOT EXISTS idx_properties_price ON properties(price);
CREATE INDEX IF NOT EXISTS idx_properties_featured ON properties(featured);
CREATE INDEX IF NOT EXISTS idx_properties_created_at ON properties(created_at DESC);

-- Índice para búsqueda de texto completo (opcional)
CREATE INDEX IF NOT EXISTS idx_properties_search ON properties USING GIN (
  to_tsvector('spanish', title || ' ' || description || ' ' || COALESCE(address, ''))
);

-- 3. Habilitar Row Level Security
ALTER TABLE properties ENABLE ROW LEVEL SECURITY;

-- 4. Políticas de seguridad
-- Eliminar políticas existentes si las hay
DROP POLICY IF EXISTS "Allow public read access" ON properties;
DROP POLICY IF EXISTS "Allow authenticated insert" ON properties;
DROP POLICY IF EXISTS "Allow authenticated update" ON properties;
DROP POLICY IF EXISTS "Allow authenticated delete" ON properties;

-- Política para lectura pública (todos pueden leer)
CREATE POLICY "Allow public read access"
  ON properties FOR SELECT
  USING (true);

-- Política para inserción solo para usuarios autenticados
CREATE POLICY "Allow authenticated insert"
  ON properties FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

-- Política para actualización solo para usuarios autenticados
CREATE POLICY "Allow authenticated update"
  ON properties FOR UPDATE
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- Política para eliminación solo para usuarios autenticados
CREATE POLICY "Allow authenticated delete"
  ON properties FOR DELETE
  USING (auth.role() = 'authenticated');

-- 5. Crear bucket de storage (esto debe hacerse manualmente en el dashboard)
-- Ve a Storage → Create Bucket → nombre: "property-images" → Public: No

-- 6. Políticas de Storage (ejecutar después de crear el bucket)
-- NOTA: Reemplaza 'property-images' con el nombre real de tu bucket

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

-- 7. Función para obtener propiedades con filtros (opcional - para optimización futura)
CREATE OR REPLACE FUNCTION search_properties(
  p_type TEXT DEFAULT NULL,
  p_status TEXT DEFAULT NULL,
  p_min_price NUMERIC DEFAULT NULL,
  p_max_price NUMERIC DEFAULT NULL,
  p_bedrooms INTEGER DEFAULT NULL,
  p_bathrooms INTEGER DEFAULT NULL,
  p_search TEXT DEFAULT NULL,
  p_featured BOOLEAN DEFAULT NULL
)
RETURNS TABLE (
  id UUID,
  title TEXT,
  description TEXT,
  price NUMERIC,
  type TEXT,
  status TEXT,
  address TEXT,
  bedrooms INTEGER,
  bathrooms INTEGER,
  images TEXT[],
  featured BOOLEAN,
  created_at TIMESTAMP WITH TIME ZONE
)
LANGUAGE plpgsql
AS $$
BEGIN
  RETURN QUERY
  SELECT *
  FROM properties
  WHERE (p_type IS NULL OR type = p_type)
    AND (p_status IS NULL OR status = p_status)
    AND (p_min_price IS NULL OR price >= p_min_price)
    AND (p_max_price IS NULL OR price <= p_max_price)
    AND (p_bedrooms IS NULL OR bedrooms = p_bedrooms)
    AND (p_bathrooms IS NULL OR bathrooms = p_bathrooms)
    AND (p_search IS NULL OR 
         title ILIKE '%' || p_search || '%' OR 
         description ILIKE '%' || p_search || '%' OR
         address ILIKE '%' || p_search || '%')
    AND (p_featured IS NULL OR featured = p_featured)
  ORDER BY created_at DESC;
END;
$$;

-- 8. Datos de ejemplo (opcional - descomentar para agregar propiedades de prueba)
/*
INSERT INTO properties (title, description, price, type, status, address, bedrooms, bathrooms, images, featured) VALUES
('Casa moderna en el centro', 'Hermosa casa con todas las comodidades modernas. Amplia cocina, jardín y garaje para dos coches.', 350000, 'casa', 'disponible', 'Calle Principal 123, Madrid', 4, 3, ARRAY[]::TEXT[], true),
('Apartamento luminoso', 'Apartamento muy luminoso con balcón y vistas. Ideal para parejas o pequeños.', 180000, 'apartamento', 'disponible', 'Avenida del Sol 45, Barcelona', 2, 1, ARRAY[]::TEXT[], true),
('Terreno urbanizable', 'Gran terreno con posibilidad de construcción. Excelente ubicación y bien comunicado.', 95000, 'terreno', 'disponible', 'Carretera Nacional Km 12, Valencia', NULL, NULL, ARRAY[]::TEXT[], false);
*/

-- Verificar la configuración
SELECT 'Tabla properties creada correctamente' AS status;
SELECT COUNT(*) AS total_properties FROM properties;

