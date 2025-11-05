#!/bin/bash
set -e

# Cambiar a la raíz del proyecto explícitamente
cd "$(dirname "$0")"

# Instalar dependencias
npm install

# Build
npm run build

echo "Build completado exitosamente"

