-- ============================================
-- Script para agregar campos de características adicionales
-- a la tabla properties
-- ============================================

-- Agregar columnas para características adicionales
ALTER TABLE properties 
ADD COLUMN IF NOT EXISTS balcon BOOLEAN DEFAULT FALSE,
ADD COLUMN IF NOT EXISTS garage BOOLEAN DEFAULT FALSE,
ADD COLUMN IF NOT EXISTS patio BOOLEAN DEFAULT FALSE,
ADD COLUMN IF NOT EXISTS patio_de_invierno BOOLEAN DEFAULT FALSE,
ADD COLUMN IF NOT EXISTS living BOOLEAN DEFAULT FALSE,
ADD COLUMN IF NOT EXISTS antebano BOOLEAN DEFAULT FALSE,
ADD COLUMN IF NOT EXISTS pisos INTEGER CHECK (pisos IN (1, 2, 3, 4, 5, 6, 7, 8, 9, 10)) DEFAULT NULL;

-- Crear índices para búsquedas rápidas (opcional)
CREATE INDEX IF NOT EXISTS idx_properties_balcon ON properties(balcon) WHERE balcon = TRUE;
CREATE INDEX IF NOT EXISTS idx_properties_garage ON properties(garage) WHERE garage = TRUE;
CREATE INDEX IF NOT EXISTS idx_properties_patio ON properties(patio) WHERE patio = TRUE;
CREATE INDEX IF NOT EXISTS idx_properties_pisos ON properties(pisos);

-- Verificar que las columnas se agregaron correctamente
SELECT 
  column_name, 
  data_type, 
  column_default,
  is_nullable
FROM information_schema.columns
WHERE table_name = 'properties'
  AND column_name IN ('balcon', 'garage', 'patio', 'patio_de_invierno', 'living', 'antebano', 'pisos')
ORDER BY column_name;
