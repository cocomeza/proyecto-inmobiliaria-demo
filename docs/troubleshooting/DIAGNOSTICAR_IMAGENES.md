# 🔍 Diagnóstico: Imágenes no se Visualizan

Si la imagen se sube correctamente pero no se visualiza, sigue estos pasos:

## ✅ Paso 1: Verificar que la URL se guarda correctamente

1. Abre las **DevTools** del navegador (F12)
2. Ve a la pestaña **Console**
3. Sube una imagen y busca el mensaje: `"URL de imagen generada:"`
4. Copia esa URL
5. Abre una nueva pestaña y pega la URL directamente
6. ¿Qué ves?
   - ✅ **Si ves la imagen**: El problema está en cómo se muestra en el componente
   - ❌ **Si ves un error 403/400**: El problema son las políticas de Storage
   - ❌ **Si ves un error 404**: La imagen no se subió correctamente

## ✅ Paso 2: Verificar las Políticas de Storage

**CRÍTICO**: Debes tener una política que permita lectura pública.

1. Ve a **Supabase Dashboard** → **Storage** → **property-images** → **Policies**
2. Verifica que existe esta política:
   - **Nombre**: `Public Access for Images`
   - **Operación**: `SELECT`
   - **Definición**: `(bucket_id = 'property-images')`
3. Si **NO existe**, ejecuta este script en SQL Editor:

```sql
CREATE POLICY "Public Access for Images"
ON storage.objects FOR SELECT
USING (bucket_id = 'property-images');
```

## ✅ Paso 3: Verificar la URL en la Base de Datos

1. Ve a **Supabase Dashboard** → **Table Editor** → **properties**
2. Selecciona la propiedad que tiene imágenes
3. Revisa el campo `images` (debería ser un array)
4. Copia la primera URL del array
5. Ábrela directamente en el navegador

## ✅ Paso 4: Verificar el Formato de la URL

La URL correcta debería verse así:
```
https://kvhmpwtkdxalimshngwd.supabase.co/storage/v1/object/public/property-images/properties/0.xxx.jpg
```

**Elementos importantes:**
- ✅ Debe incluir `/public/` en la ruta
- ✅ Debe terminar con la extensión correcta (.jpg, .png, etc.)
- ✅ El path debe incluir `properties/` antes del nombre del archivo

## 🔧 Soluciones Comunes

### Problema: Error 403 Forbidden

**Solución**: Las políticas de Storage no están configuradas.

```sql
-- Ejecuta esto en SQL Editor:
CREATE POLICY "Public Access for Images"
ON storage.objects FOR SELECT
USING (bucket_id = 'property-images');
```

### Problema: Error 400 Bad Request

**Solución**: 
1. Verifica que el bucket existe: Storage → verifica que `property-images` está ahí
2. Verifica que las imágenes están en el bucket: Storage → property-images → Files

### Problema: La URL no incluye `/public/`

**Solución**: Esto puede pasar si el bucket no tiene políticas públicas. Asegúrate de ejecutar el script de políticas.

## 📋 Checklist Final

- [ ] Las políticas de Storage están configuradas (SELECT público)
- [ ] El bucket `property-images` existe
- [ ] Las imágenes están en el bucket (Storage → property-images → Files)
- [ ] La URL generada incluye `/public/`
- [ ] La URL funciona cuando la abres directamente en el navegador
- [ ] El campo `images` en la base de datos contiene las URLs correctas

## 🆘 Si Nada Funciona

1. Abre la consola del navegador (F12)
2. Busca errores en la pestaña **Console**
3. Ve a la pestaña **Network**
4. Filtra por "img" o "image"
5. Intenta cargar la página donde deberían aparecer las imágenes
6. Revisa las peticiones que fallan y comparte:
   - El código de estado (403, 400, 404, etc.)
   - La URL que está intentando cargar
   - El mensaje de error

