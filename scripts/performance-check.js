#!/usr/bin/env node

/**
 * Script para verificar métricas de rendimiento
 * Ejecuta: node scripts/performance-check.js
 */

const { performance } = require('perf_hooks')

console.log('📊 Verificando métricas de rendimiento...\n')

// Simular verificación de métricas
const metrics = {
  pageLoad: performance.now(),
  memoryUsage: process.memoryUsage(),
}

console.log('✅ Métricas de rendimiento:')
console.log(`- Tiempo de ejecución: ${metrics.pageLoad.toFixed(2)} ms`)
console.log(`- Uso de memoria: ${(metrics.memoryUsage.heapUsed / 1024 / 1024).toFixed(2)} MB`)
console.log(`- Memoria total: ${(metrics.memoryUsage.heapTotal / 1024 / 1024).toFixed(2)} MB`)

console.log('\n💡 Para pruebas completas de rendimiento:')
console.log('1. Ejecuta: npm run test:e2e performance.spec.ts')
console.log('2. Abre el PerformanceMonitor en desarrollo')
console.log('3. Usa Lighthouse en Chrome DevTools')

