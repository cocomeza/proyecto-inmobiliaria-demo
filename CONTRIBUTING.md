# 🤝 Guía de Contribución

¡Gracias por tu interés en contribuir al proyecto! Esta guía te ayudará a entender cómo contribuir de manera efectiva.

---

**Desarrollado por [Botón Creativo](https://botoncreativo.onrender.com/)**

---

## 📋 Tabla de Contenidos

1. [Código de Conducta](#código-de-conducta)
2. [Cómo Contribuir](#cómo-contribuir)
3. [Proceso de Desarrollo](#proceso-de-desarrollo)
4. [Estándares de Código](#estándares-de-código)
5. [Commits](#commits)
6. [Pull Requests](#pull-requests)

---

## 📜 Código de Conducta

Este proyecto sigue un código de conducta. Al participar, se espera que mantengas este código. Por favor, reporta comportamientos inaceptables.

---

## 🚀 Cómo Contribuir

### Reportar Bugs

1. **Verifica que el bug no haya sido reportado** - Revisa [Bugs Pendientes](docs/testing/BUGS_TO_FIX.md)
2. **Abre un issue** - Describe el problema claramente:
   - Descripción del bug
   - Pasos para reproducir
   - Comportamiento esperado
   - Comportamiento actual
   - Screenshots si aplica
   - Versión del navegador/OS

### Sugerir Mejoras

1. **Abre un issue** con la etiqueta `enhancement`
2. Describe la mejora propuesta
3. Explica por qué sería útil
4. Si es posible, proporciona ejemplos

### Contribuir Código

1. **Fork el repositorio**
2. **Crea una rama** (`git checkout -b feature/AmazingFeature`)
3. **Haz tus cambios**
4. **Agrega tests** si es necesario
5. **Asegúrate de que todos los tests pasen** (`npm run test`)
6. **Commit tus cambios** (`git commit -m 'Add some AmazingFeature'`)
7. **Push a la rama** (`git push origin feature/AmazingFeature`)
8. **Abre un Pull Request**

---

## 💻 Proceso de Desarrollo

### Setup del Entorno

1. **Fork y clona el repositorio**
```bash
git clone https://github.com/tu-usuario/proyecto-inmobiliaria.git
cd proyecto-inmobiliaria
```

2. **Instala dependencias**
```bash
npm install
```

3. **Configura variables de entorno**
```bash
cp .env.example .env
# Edita .env con tus credenciales
```

4. **Inicia el servidor de desarrollo**
```bash
npm run dev
```

### Estructura de Ramas

- `main` - Código de producción
- `develop` - Desarrollo activo
- `feature/nombre-feature` - Nuevas características
- `bugfix/nombre-bug` - Correcciones de bugs
- `hotfix/nombre-hotfix` - Correcciones urgentes

---

## 📝 Estándares de Código

### TypeScript

- Usa TypeScript para todo el código nuevo
- Define tipos explícitos cuando sea necesario
- Evita `any` cuando sea posible
- Usa interfaces para objetos complejos

### React

- Usa componentes funcionales con hooks
- Sigue las convenciones de nombres:
  - Componentes: PascalCase (`PropertyCard`)
  - Hooks: camelCase con prefijo `use` (`useProperties`)
  - Utilidades: camelCase (`formatPrice`)

### Estilos

- Usa Tailwind CSS para estilos
- Sigue el sistema de diseño existente
- Mantén consistencia con componentes similares

### Accesibilidad

- Agrega `aria-label` a elementos interactivos
- Usa semántica HTML correcta
- Asegura navegación por teclado
- Mantén contraste de colores WCAG AA

---

## 📦 Commits

### Formato de Commits

Usa commits descriptivos y claros:

```
feat: agregar comparador de propiedades
fix: corregir validación de teléfono
docs: actualizar README
refactor: reorganizar componentes
test: agregar tests de rendimiento
chore: actualizar dependencias
```

### Tipos de Commits

- `feat`: Nueva funcionalidad
- `fix`: Corrección de bug
- `docs`: Cambios en documentación
- `style`: Cambios de formato (no afectan código)
- `refactor`: Refactorización de código
- `test`: Agregar o modificar tests
- `chore`: Tareas de mantenimiento

---

## 🔍 Pull Requests

### Antes de Enviar

- [ ] El código sigue los estándares del proyecto
- [ ] Los tests pasan (`npm run test`)
- [ ] Los tests E2E pasan (`npm run test:e2e`)
- [ ] No hay errores de linter (`npm run lint`)
- [ ] La documentación está actualizada
- [ ] Los commits siguen el formato correcto

### Proceso de Revisión

1. Un mantenedor revisará tu PR
2. Puede haber solicitudes de cambios
3. Una vez aprobado, se mergeará

---

## 🧪 Testing

### Agregar Tests

- Agrega tests para nuevas funcionalidades
- Actualiza tests cuando cambies comportamiento existente
- Mantén cobertura de código > 80%

### Ejecutar Tests

```bash
# Tests unitarios
npm run test

# Tests E2E
npm run test:e2e

# Tests de rendimiento
npm run test:performance
```

---

## 📚 Documentación

### Actualizar Documentación

- Actualiza el README si agregas nuevas características
- Agrega documentación en `docs/` si es necesario
- Mantén ejemplos actualizados

---

## 🐛 Encontraste un Bug?

1. **Verifica** que no esté ya reportado
2. **Revisa** [Solución de Problemas](docs/troubleshooting/README.md)
3. **Abre un issue** con detalles completos

---

## 💡 Ideas y Sugerencias

Las ideas y sugerencias son bienvenidas. Abre un issue con la etiqueta `enhancement` y describe tu idea.

---

## ❓ Preguntas?

Si tienes preguntas, puedes:
- Abrir un issue con la etiqueta `question`
- Revisar la documentación en `docs/`

---

**¡Gracias por contribuir! 🎉**

