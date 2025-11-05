# 🚀 Guía de Deploy en Vercel

Esta guía te ayudará a desplegar tu aplicación inmobiliaria en Vercel.

## 📋 Prerrequisitos

1. **Cuenta en Vercel**: [https://vercel.com](https://vercel.com)
2. **Cuenta en Supabase**: [https://supabase.com](https://supabase.com)
3. **Repositorio Git**: GitHub, GitLab o Bitbucket

## 🔧 Paso 1: Preparar el Proyecto

### 1.1 Verificar que el proyecto compila

```bash
npm run build
```

Si hay errores, corrígelos antes de continuar.

### 1.2 Verificar variables de entorno

Asegúrate de tener estas variables en tu archivo `.env`:

```env
VITE_SUPABASE_URL=tu_url_de_supabase
VITE_SUPABASE_ANON_KEY=tu_clave_anonima_de_supabase
```

## 📤 Paso 2: Subir el Código a Git

1. Inicializa Git (si no lo has hecho):
```bash
git init
git add .
git commit -m "Preparado para deploy en Vercel"
```

2. Crea un repositorio en GitHub/GitLab/Bitbucket
3. Conecta tu repositorio local:
```bash
git remote add origin https://github.com/tu-usuario/tu-repositorio.git
git push -u origin main
```

## 🌐 Paso 3: Deploy en Vercel

### Opción A: Desde el Dashboard de Vercel (Recomendado)

1. Ve a [https://vercel.com/new](https://vercel.com/new)
2. Conecta tu repositorio Git
3. Vercel detectará automáticamente que es un proyecto Vite
4. Configura las variables de entorno:
   - **VITE_SUPABASE_URL**: Tu URL de Supabase
   - **VITE_SUPABASE_ANON_KEY**: Tu clave anónima de Supabase
5. Haz clic en "Deploy"

### Opción B: Desde la CLI

1. Instala Vercel CLI:
```bash
npm i -g vercel
```

2. Inicia sesión:
```bash
vercel login
```

3. Despliega:
```bash
vercel
```

4. Sigue las instrucciones en pantalla

## 🔐 Paso 4: Configurar Variables de Entorno en Vercel

1. Ve a tu proyecto en Vercel Dashboard
2. Ve a **Settings** → **Environment Variables**
3. Agrega las siguientes variables:

| Variable | Valor | Ambiente |
|----------|-------|----------|
| `VITE_SUPABASE_URL` | `https://tu-proyecto.supabase.co` | Production, Preview, Development |
| `VITE_SUPABASE_ANON_KEY` | `tu_clave_anonima` | Production, Preview, Development |

**⚠️ IMPORTANTE**: 
- Las variables deben empezar con `VITE_` para que Vite las incluya en el build
- Selecciona todos los ambientes (Production, Preview, Development)

## ✅ Paso 5: Verificar el Deploy

1. Vercel te dará una URL como: `https://tu-proyecto.vercel.app`
2. Visita la URL y verifica que:
   - La página carga correctamente
   - Las propiedades se muestran
   - Las imágenes cargan
   - El login de admin funciona
   - El mapa se carga

## 🔄 Paso 6: Configurar Dominio Personalizado (Opcional)

1. Ve a **Settings** → **Domains**
2. Agrega tu dominio personalizado
3. Sigue las instrucciones para configurar DNS

## 📝 Notas Importantes

### Variables de Entorno

- **NO** subas el archivo `.env` a Git
- Las variables deben estar en Vercel Dashboard
- Vercel recompila automáticamente cuando cambias variables

### Build y Deploy

- Vercel detecta automáticamente `vite` como framework
- El build se ejecuta con `npm run build`
- El output está en la carpeta `dist/`

### Rutas SPA

- Todas las rutas están configuradas para redirigir a `index.html`
- Esto permite que React Router funcione correctamente

### Supabase Storage

- Asegúrate de que el bucket `property-images` sea público
- Verifica que las políticas de RLS estén configuradas correctamente

## 🐛 Solución de Problemas

### Error: "Module not found"
- Verifica que todas las dependencias estén en `package.json`
- Ejecuta `npm install` localmente para verificar

### Error: "Environment variable not found"
- Verifica que las variables empiecen con `VITE_`
- Reinicia el deploy después de agregar variables

### Imágenes no cargan
- Verifica que el bucket de Supabase sea público
- Revisa las políticas de storage en Supabase

### Rutas no funcionan (404)
- Verifica que `vercel.json` tenga el rewrite correcto
- Asegúrate de que todas las rutas redirijan a `index.html`

## 📚 Recursos

- [Documentación de Vercel](https://vercel.com/docs)
- [Vercel + Vite](https://vercel.com/docs/frameworks/vite)
- [Supabase Docs](https://supabase.com/docs)

## 🎉 ¡Listo!

Tu aplicación debería estar funcionando en Vercel. Cada vez que hagas `git push`, Vercel desplegará automáticamente una nueva versión.
