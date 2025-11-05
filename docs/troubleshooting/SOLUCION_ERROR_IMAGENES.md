# 🔧 Solución: Error al Subir Imágenes (Error 400)

Este documento explica cómo solucionar el error 400 al intentar subir imágenes.

## ❌ Error Común

```
Failed to load resource: the server responded with a status of 400
```

## 🔍 Causas Posibles

1. **Políticas de Storage no configuradas**: Las políticas RLS (Row Level Security) no están correctamente configuradas
2. **Bucket no existe**: El bucket `property-images` no ha sido creado en Supabase Storage
3. **RLS no habilitado**: Row Level Security no está habilitado en la tabla `storage.objects`
4. **Usuario no autenticado**: El usuario no tiene una sesión activa

## ✅ Solución Paso a Paso

### Paso 1: Verificar que el Bucket Existe

1. Ve a tu proyecto en [Supabase Dashboard](https://supabase.com/dashboard)
2. Ve a **Storage** en el menú lateral
3. Verifica que existe un bucket llamado `property-images`
4. Si no existe:
   - Haz clic en **"New bucket"**
   - Nombre: `property-images`
   - **Public bucket**: Desmarcado (NO público)
   - Haz clic en **"Create bucket"**

### Paso 2: Configurar las Políticas de Storage

1. Ve a **SQL Editor** en Supabase Dashboard
2. Copia y pega el contenido completo del archivo `fix-storage-policies.sql`
3. Ejecuta el script completo
4. Verifica que todas las políticas se crearon correctamente

### Paso 3: Verificar Autenticación

1. Asegúrate de estar autenticado en la aplicación:
   - Ve a `http://localhost:5173/admin/login`
   - Inicia sesión con tus credenciales
2. Verifica que la sesión está activa:
   - Abre las DevTools del navegador (F12)
   - Ve a la pestaña **Application** → **Cookies**
   - Busca cookies relacionadas con `supabase`

### Paso 4: Reiniciar la Sesión

Si ya configuraste todo pero sigue sin funcionar:

1. Cierra sesión en la aplicación
2. Inicia sesión nuevamente
3. Intenta subir una imagen de nuevo

## 🧪 Verificar la Configuración

Ejecuta este query en SQL Editor para verificar las políticas:

```sql
SELECT schemaname, tablename, policyname, permissive, roles, cmd
FROM pg_policies
WHERE tablename = 'objects' AND schemaname = 'storage'
ORDER BY policyname;
```

Deberías ver al menos estas 4 políticas:
- `Public Access for Images` (SELECT)
- `Authenticated users can upload images` (INSERT)
- `Authenticated users can update images` (UPDATE)
- `Authenticated users can delete images` (DELETE)

## 🔐 Credenciales de Prueba

Si necesitas verificar que el usuario funciona:
- **Email**: `admin@inmobiliaria.com`
- **Password**: `admin123456`

## 🆘 Si Aún No Funciona

1. **Verifica el nombre del bucket**:
   - En `src/features/admin/api/admin-api.ts`, línea 42, verifica que dice `.from('property-images')`
   - Debe coincidir exactamente con el nombre del bucket en Supabase

2. **Revisa la consola del navegador**:
   - Abre DevTools (F12)
   - Ve a la pestaña **Console**
   - Busca errores más específicos al intentar subir

3. **Verifica las variables de entorno**:
   - Asegúrate de que `.env` tiene las credenciales correctas
   - Reinicia el servidor después de cambiar `.env`

## 📝 Archivos Modificados

- ✅ `src/features/admin/api/admin-api.ts` - Mejorado el manejo de errores
- ✅ `fix-storage-policies.sql` - Script SQL para corregir políticas
- ✅ Este documento de ayuda

## ⚠️ Nota Importante

El error también puede aparecer si:
- El archivo es muy grande (> 50MB por defecto en Supabase)
- El formato del archivo no está permitido
- Hay problemas de red

Si el problema persiste, verifica estos aspectos también.

