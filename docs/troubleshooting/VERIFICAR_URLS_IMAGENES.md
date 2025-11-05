# 🔍 Verificar URLs de Imágenes

Si las imágenes no se muestran, sigue estos pasos para diagnosticar el problema:

## 📋 Pasos de Diagnóstico

### 1. Verificar la Consola del Navegador

1. Abre las **DevTools** (F12)
2. Ve a la pestaña **Console**
3. Busca mensajes que digan:
   - "URL de imagen generada:" - debería mostrar la URL completa
   - "Error al cargar imagen:" - si hay un error

### 2. Verificar la URL de la Imagen

1. En la consola, copia la URL que aparece después de "URL de imagen generada:"
2. Debería tener este formato:
   ```
   https://kvhmpwtkdxalimshngwd.supabase.co/storage/v1/object/public/property-images/properties/0.xxx.jpg
   ```
3. Abre esa URL directamente en una nueva pestaña del navegador
4. Si ves la imagen → el problema es en el código
5. Si ves un error 403/400 → el problema son las políticas de storage

### 3. Verificar las Políticas de Storage

Asegúrate de que ejecutaste el script `fix-storage-policies.sql` o configuraste las políticas manualmente.

**Política de lectura pública requerida:**
```sql
CREATE POLICY "Public Access for Images"
ON storage.objects FOR SELECT
USING (bucket_id = 'property-images');
```

### 4. Verificar que el Bucket Existe

1. Ve a Supabase Dashboard → Storage
2. Verifica que existe el bucket `property-images`
3. Haz clic en el bucket
4. Ve a la pestaña **"Files"** y verifica que las imágenes están ahí

## 🔧 Soluciones Comunes

### Problema: Error 403 (Forbidden)

**Solución**: Las políticas de lectura pública no están configuradas correctamente.

1. Ve a Supabase Dashboard → Storage → `property-images` → Policies
2. Verifica que existe la política "Public Access for Images"
3. Si no existe, créala manualmente o ejecuta el script SQL

### Problema: Error 400 (Bad Request)

**Solución**: El bucket no existe o el nombre es incorrecto.

1. Verifica que el bucket se llama exactamente `property-images`
2. Si no existe, créalo desde Storage → New bucket

### Problema: La URL es incorrecta

**Solución**: Verifica que el path del archivo sea correcto.

La URL debe tener este formato:
```
https://[tu-proyecto].supabase.co/storage/v1/object/public/property-images/properties/[nombre-archivo]
```

Si falta `/public/` en la URL, puede ser que el bucket no esté configurado correctamente.

## 📝 Notas

- El bucket NO necesita ser público (Public bucket: false)
- Las políticas SQL manejan el acceso
- Las URLs deben incluir `/public/` para acceso sin autenticación

