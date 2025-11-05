# 🆘 Solución de Problemas de Deploy en Vercel

## Error 404 NOT FOUND

### Síntoma
El deploy aparece como "Ready" pero muestra un error 404 al acceder al sitio.

### Causas Comunes

1. **Configuración incorrecta de `vercel.json`**
   - Las rutas no están configuradas correctamente para SPA
   - Falta el rewrite de todas las rutas a `index.html`

2. **Errores de TypeScript en el build**
   - El build falla pero Vercel no lo detecta correctamente
   - Verifica los logs de build en Vercel

3. **Variables de entorno faltantes**
   - Las variables `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` no están configuradas

### Soluciones

#### 1. Verificar `vercel.json`

Asegúrate de que `vercel.json` tenga esta estructura:

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

#### 2. Verificar Build Local

Ejecuta el build localmente antes de hacer push:

```bash
npm run build
```

Si hay errores, corrígelos antes de desplegar.

#### 3. Configurar Variables de Entorno en Vercel

1. Ve a tu proyecto en Vercel
2. Settings → Environment Variables
3. Agrega:
   - `VITE_SUPABASE_URL` = tu URL de Supabase
   - `VITE_SUPABASE_ANON_KEY` = tu clave anónima

#### 4. Verificar Logs de Build

En Vercel, ve a:
- Deployment → Build Logs
- Busca errores de TypeScript o de compilación

## Error: Build Failed

### Soluciones

1. **Verificar versión de Node.js**
   - Vercel usa Node.js 18.x por defecto
   - Asegúrate de que tu proyecto sea compatible

2. **Limpiar cache de Vercel**
   - En Settings → General → Clear Build Cache
   - Haz un nuevo deploy

3. **Verificar dependencias**
   - Asegúrate de que `package.json` tenga todas las dependencias
   - Ejecuta `npm install` localmente para verificar

## Error: Runtime Error

### Soluciones

1. **Verificar variables de entorno**
   - Asegúrate de que todas las variables estén configuradas
   - Verifica que los nombres coincidan exactamente (case-sensitive)

2. **Verificar configuración de Supabase**
   - Asegúrate de que las políticas RLS estén configuradas
   - Verifica que el bucket de storage sea público si es necesario

## Checklist de Deploy

Antes de hacer deploy, verifica:

- [ ] `npm run build` funciona localmente sin errores
- [ ] `vercel.json` está configurado correctamente
- [ ] Variables de entorno están configuradas en Vercel
- [ ] `.env` no está en el repositorio (está en `.gitignore`)
- [ ] Todas las dependencias están en `package.json`
- [ ] No hay errores de TypeScript

## Recursos

- [Documentación de Vercel](https://vercel.com/docs)
- [Configuración de Vercel para React](https://vercel.com/docs/frameworks/react)
- [Guía de Deploy](DEPLOY_VERCEL.md)

