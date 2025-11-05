# 🔐 Guía de Acceso al Panel de Administración

## ✅ **Cómo acceder al panel admin**

### Opción 1: Desde la navegación
1. En cualquier página pública, haz clic en el botón **"Admin"** en la barra de navegación superior
2. Serás redirigido a `/admin/login`

### Opción 2: URL directa
1. Abre tu navegador
2. Ve a: `http://localhost:5173/admin/login`
3. O simplemente: `http://localhost:5173/admin` (redirige automáticamente al login)

## 📋 **Rutas del Panel Admin**

- **`/admin/login`** - Página de login
- **`/admin/propiedades`** - Listado de propiedades (requiere login)
- **`/admin/propiedades/nueva`** - Crear nueva propiedad (requiere login)
- **`/admin/propiedades/:id/editar`** - Editar propiedad (requiere login)

## 🔑 **Credenciales de prueba**

Para usar el panel, necesitas crear un usuario en Supabase:

1. Ve a tu proyecto de Supabase → **Authentication** → **Users**
2. Haz clic en **"Add user"** o **"Create user"**
3. Ingresa:
   - **Email**: Tu email
   - **Password**: Tu contraseña (mínimo 6 caracteres)
4. Guarda las credenciales
5. Usa esas credenciales para iniciar sesión en `/admin/login`

## 🛡️ **Protección de rutas**

- Todas las rutas `/admin/propiedades/*` están protegidas
- Si intentas acceder sin estar autenticado, serás redirigido a `/admin/login`
- Solo usuarios autenticados pueden ver y gestionar propiedades

## 🔄 **Flujo de trabajo**

1. **Iniciar sesión**: Ve a `/admin/login` e ingresa tus credenciales
2. **Gestionar propiedades**: Accede a `/admin/propiedades` después del login
3. **Crear propiedad**: Haz clic en "Nueva Propiedad"
4. **Editar propiedad**: Haz clic en el icono de editar sobre cualquier propiedad
5. **Eliminar propiedad**: Haz clic en el icono de eliminar (con confirmación)
6. **Cerrar sesión**: Usa el botón "Cerrar sesión" en el sidebar del admin

## ⚠️ **Solución de problemas**

### No puedo acceder a `/admin/login`
- Verifica que el servidor esté corriendo: `npm run dev`
- Asegúrate de estar en `http://localhost:5173/admin/login`
- Revisa la consola del navegador para errores

### El login no funciona
- Verifica que las variables de entorno de Supabase estén configuradas
- Verifica que el usuario existe en Supabase Authentication
- Revisa la consola del navegador para errores específicos

### Me redirige constantemente al login
- Verifica que las credenciales sean correctas
- Revisa que la autenticación esté habilitada en Supabase
- Limpia las cookies del navegador

## 📝 **Notas**

- El panel admin está completamente funcional con CRUD
- Las imágenes se suben a Supabase Storage
- Todos los cambios se guardan en la base de datos en tiempo real

