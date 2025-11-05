# ⚡ Inicio Rápido

Guía rápida para comenzar con el proyecto en 5 minutos.

---

## 🚀 Pasos Rápidos

### 1. Instalar Dependencias
```bash
npm install
```

### 2. Configurar Variables de Entorno
Crea un archivo `.env`:
```env
VITE_SUPABASE_URL=tu_url
VITE_SUPABASE_ANON_KEY=tu_key
```

### 3. Configurar Supabase
1. Ejecuta `docs/database/supabase-setup.sql` en Supabase
2. Crea bucket `property-images` en Storage
3. Ejecuta `docs/database/fix-storage-policies-public-bucket.sql`

### 4. Crear Usuario Admin
```bash
npm run create-admin
```

### 5. Iniciar Desarrollo
```bash
npm run dev
```

---

## 📚 Documentación Completa

Para más detalles, consulta:
- [Documentación Completa](docs/README.md)
- [Setup Detallado](docs/setup/SETUP.md)
- [Configuración de Base de Datos](docs/database/README.md)

---

## 🆘 Problemas?

Revisa [Solución de Problemas](docs/troubleshooting/README.md)

---

**¡Listo para comenzar! 🎉**

