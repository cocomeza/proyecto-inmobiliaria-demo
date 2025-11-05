# 📋 Instrucciones para Agregar Campos de Características

## ⚠️ IMPORTANTE: Ejecutar este script PRIMERO

Antes de poder guardar las características adicionales (balcón, garage, patio, etc.) en las propiedades, **debes ejecutar el script SQL en Supabase**.

## Pasos:

### 1. Ir a Supabase Dashboard
1. Abre tu proyecto en [supabase.com](https://supabase.com)
2. Ve a **SQL Editor** (en el menú lateral)

### 2. Ejecutar el Script
1. Abre el archivo `add-property-features.sql`
2. Copia TODO el contenido del archivo
3. Pégalo en el SQL Editor de Supabase
4. Haz clic en **RUN** (o presiona Ctrl+Enter)

### 3. Verificar que se ejecutó correctamente
Deberías ver un mensaje de éxito y una tabla con información sobre las columnas agregadas.

## Si ya ejecutaste el script antes

Si ya ejecutaste el script pero sigues recibiendo errores 400, verifica:

1. **Que las columnas existan**: 
   ```sql
   SELECT column_name, data_type 
   FROM information_schema.columns 
   WHERE table_name = 'properties' 
   AND column_name IN ('balcon', 'garage', 'patio', 'patio_de_invierno', 'living', 'antebano', 'pisos');
   ```

2. **Si las columnas no aparecen**, ejecuta el script nuevamente.

## Qué hace el script

El script agrega las siguientes columnas a la tabla `properties`:
- `balcon` (BOOLEAN)
- `garage` (BOOLEAN)
- `patio` (BOOLEAN)
- `patio_de_invierno` (BOOLEAN)
- `living` (BOOLEAN)
- `antebano` (BOOLEAN)
- `pisos` (INTEGER, 1-10)

Todas las columnas son opcionales (pueden ser NULL) y tienen valores por defecto apropiados.
