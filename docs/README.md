# 📚 Documentación del Proyecto

Bienvenido a la documentación completa del proyecto de gestión inmobiliaria. Esta documentación está organizada por categorías para facilitar su navegación.

---

## 📖 Índice

### 🚀 [Inicio Rápido](setup/README.md)
Guías para comenzar con el proyecto:
- [Configuración Inicial](setup/SETUP.md)
- [Variables de Entorno](setup/ENV_SETUP.md)
- [Crear Usuario Administrador](setup/CREAR_ADMIN.md)
- [Guía de Acceso al Admin](setup/GUIA_ACCESO_ADMIN.md)

### 🗄️ [Base de Datos](database/README.md)
Configuración y scripts SQL:
- [Configurar Bucket Público](database/CONFIGURAR-BUCKET-PUBLICO.md)
- [Configurar Storage Manualmente](database/CONFIGURAR_STORAGE_MANUAL.md)
- [Crear Bucket](database/CREAR_BUCKET.md)
- [Agregar Campos a Propiedades](database/INSTRUCCIONES_AGREGAR_CAMPOS.md)
- [Scripts SQL](database/) - Todos los scripts SQL del proyecto

### 🚀 [Despliegue](deployment/README.md)
Guías para desplegar el proyecto:
- [Deploy en Vercel](deployment/DEPLOY_VERCEL.md)
- [Checklist de Deploy](deployment/CHECKLIST_DEPLOY.md)

### 🧪 [Testing y QA](testing/README.md)
Documentación de testing y control de calidad:
- [Guía de Testing](testing/TESTING_GUIDE.md)
- [Reporte QA Completo](testing/QA_TEST_REPORT.md)
- [Bugs Corregidos](testing/BUGS_FIXED.md)
- [Bugs Pendientes](testing/BUGS_TO_FIX.md)
- [Resumen de Correcciones](testing/FIXES_SUMMARY.md)
- [Tests de Rendimiento](testing/performance-test-report.md)

### 🔧 [Desarrollo](development/README.md)
Guías para desarrolladores:
- [Mejoras de Accesibilidad y UX](guides/MEJORAS-ACCESIBILIDAD-UX.md)

### 🆘 [Solución de Problemas](troubleshooting/README.md)
Guías para resolver problemas comunes:
- [Diagnosticar Imágenes](troubleshooting/DIAGNOSTICAR_IMAGENES.md)
- [Diagnóstico Final](troubleshooting/DIAGNOSTICO_FINAL.md)
- [Soluciones de Imágenes](troubleshooting/)
- [Verificar Bucket](troubleshooting/VERIFICAR_BUCKET.md)
- [Verificar Estructura del Bucket](troubleshooting/VERIFICAR_ESTRUCTURA_BUCKET.md)
- [Verificar URLs de Imágenes](troubleshooting/VERIFICAR_URLS_IMAGENES.md)

---

## 🗂️ Estructura de Documentación

```
docs/
├── setup/              # Configuración inicial
├── database/           # Base de datos y SQL
├── deployment/         # Despliegue
├── testing/            # Testing y QA
├── development/        # Desarrollo
├── troubleshooting/    # Solución de problemas
└── guides/             # Guías específicas
```

---

## 🔍 Buscar Documentación

### Por Tarea
- **Empezar desde cero**: [Setup](setup/README.md)
- **Configurar base de datos**: [Database](database/README.md)
- **Desplegar en producción**: [Deployment](deployment/README.md)
- **Escribir tests**: [Testing](testing/README.md)
- **Resolver problemas**: [Troubleshooting](troubleshooting/README.md)

### Por Tipo de Documento
- **Guías paso a paso**: `setup/`, `deployment/`
- **Scripts SQL**: `database/*.sql`
- **Reportes**: `testing/QA_TEST_REPORT.md`
- **Soluciones**: `troubleshooting/`

---

## 📝 Convenciones

- Los archivos `.md` son guías en Markdown
- Los archivos `.sql` son scripts para ejecutar en Supabase
- Los archivos con prefijo `SOLUCION_` son soluciones a problemas específicos
- Los archivos con prefijo `VERIFICAR_` son scripts de diagnóstico

---

## 🆘 ¿Necesitas Ayuda?

1. **Problemas de configuración**: Revisa [Setup](setup/README.md)
2. **Problemas con imágenes**: Revisa [Troubleshooting](troubleshooting/README.md)
3. **Problemas de deploy**: Revisa [Deployment](deployment/README.md)
4. **Bugs o errores**: Revisa [Testing](testing/BUGS_TO_FIX.md)

---

**Última actualización:** $(date)

