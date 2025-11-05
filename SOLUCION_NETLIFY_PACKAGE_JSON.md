# 🔧 Solución: Netlify no encuentra package.json

## ❌ PROBLEMA:
Netlify no encuentra `package.json` en la raíz del repositorio, aunque el archivo SÍ existe localmente y está en el repo.

## ✅ SOLUCIÓN:

### Opción 1: Verificar que package.json esté en GitHub (RECOMENDADO)

1. Ve a tu repositorio en GitHub:
   https://github.com/cocomeza/proyecto-inmobiliarias

2. Verifica que `package.json` esté visible en la raíz del repositorio

3. Si NO está visible, haz un commit y push forzado:
   ```bash
   git add package.json
   git commit -m "fix: Asegurar que package.json esté en la raíz"
   git push origin main
   ```

### Opción 2: Forzar push del package.json

Ejecuta estos comandos para asegurar que esté en GitHub:

```bash
git add package.json
git commit -m "fix: Asegurar package.json en raíz para Netlify"
git push origin main --force-with-lease
```

### Opción 3: Verificar .gitignore

Asegúrate de que `.gitignore` NO esté ignorando `package.json`:

```bash
git check-ignore -v package.json
```

Si muestra algo, `package.json` está siendo ignorado y necesitas quitarlo del `.gitignore`.

### Opción 4: Configurar Base Directory en Netlify

Si `package.json` está en una subcarpeta (aunque no debería), configura:

1. Ve a Netlify → Site settings → Build & deploy
2. En "Base directory", déjalo **VACÍO** o escribe `.` (punto)
3. Build command: `npm run build`
4. Publish directory: `dist`

## 🔍 Verificación:

Después de hacer push, verifica en GitHub:
https://github.com/cocomeza/proyecto-inmobiliarias/blob/main/package.json

Si ves el archivo, entonces el problema es de Netlify. Si no lo ves, necesita ser agregado al repositorio.

## ✅ Comandos Rápidos:

```bash
# Verificar que package.json está en el repo
git ls-files package.json

# Verificar que está en el commit actual
git show HEAD:package.json

# Si no está, agregarlo y hacer push
git add package.json
git commit -m "fix: Agregar package.json a la raíz"
git push origin main
```

