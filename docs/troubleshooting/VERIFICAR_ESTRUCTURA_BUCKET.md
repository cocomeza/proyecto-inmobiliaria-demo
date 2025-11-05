# 🔍 Verificar Estructura del Bucket

Por favor, verifica estos puntos y compárteme la información:

## 1. Nombre Exacto del Bucket

1. Ve a **Supabase Dashboard** → **Storage**
2. ¿Cómo aparece el nombre del bucket exactamente?
   - ¿Es `property-images`?
   - ¿Tiene mayúsculas?
   - ¿Tiene espacios o guiones diferentes?

## 2. Estructura de Carpetas

1. Ve a **Storage** → **[tu-bucket]** → **Files**
2. ¿Dónde están las imágenes?
   - ¿Directamente en el bucket? (ejemplo: `0.7455820900368656.jpg`)
   - ¿En una carpeta `properties/`? (ejemplo: `properties/0.7455820900368656.jpg`)
   - ¿En otra carpeta? (especifica cuál)

## 3. Políticas Configuradas

1. Ve a **Storage** → **[tu-bucket]** → **Policies**
2. ¿Cuántas políticas ves? Deberían ser 4:
   - Public Access for Images (SELECT)
   - Authenticated users can upload images (INSERT)
   - Authenticated users can update images (UPDATE)
   - Authenticated users can delete images (DELETE)

## 4. Probar URL Directamente

1. Copia el nombre exacto de una imagen del bucket
2. Intenta abrir esta URL (ajusta el nombre del archivo):
   ```
   https://kvhmpwtkdxalimshngwd.supabase.co/storage/v1/object/public/property-images/properties/0.7455820900368656.jpg
   ```
   
   Si la imagen está directamente en el bucket (no en carpeta), prueba:
   ```
   https://kvhmpwtkdxalimshngwd.supabase.co/storage/v1/object/public/property-images/0.7455820900368656.jpg
   ```

3. ¿Qué error ves? (403, 404, etc.)

## 5. Configuración del Bucket

1. Ve a **Storage** → **[tu-bucket]** → **Settings**
2. ¿Está marcado como "Public bucket"?
   - Si está marcado: Las políticas pueden no ser necesarias pero deberían funcionar igual
   - Si NO está marcado: DEBES tener las políticas configuradas

---

**Por favor comparte esta información para poder ayudarte mejor.**

