# 🗄️ Base de Datos

Esta sección contiene toda la documentación relacionada con la base de datos y el almacenamiento.

## 📋 Guías Disponibles

1. **[Configurar Bucket Público](CONFIGURAR-BUCKET-PUBLICO.md)** - Configurar bucket público para imágenes
2. **[Configurar Storage Manualmente](CONFIGURAR_STORAGE_MANUAL.md)** - Configuración manual del storage
3. **[Crear Bucket](CREAR_BUCKET.md)** - Crear bucket de almacenamiento
4. **[Agregar Campos a Propiedades](INSTRUCCIONES_AGREGAR_CAMPOS.md)** - Agregar nuevos campos a la tabla

## 📜 Scripts SQL

### Scripts de Configuración
- `supabase-setup.sql` - Configuración inicial de la base de datos
- `add-property-features.sql` - Agregar características opcionales a propiedades

### Scripts de Storage
- `fix-storage-policies.sql` - Corregir políticas de storage
- `fix-storage-policies-public-bucket.sql` - Políticas para bucket público
- `verificar-politicas.sql` - Verificar políticas existentes

## 🎯 Orden Recomendado

1. Ejecuta `supabase-setup.sql` para crear la estructura base
2. Ejecuta `add-property-features.sql` para agregar características opcionales
3. Configura el bucket siguiendo [Crear Bucket](CREAR_BUCKET.md)
4. Ejecuta los scripts de políticas según tu configuración

