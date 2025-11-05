/**
 * Logger utility que solo loguea en desarrollo
 * Reemplaza console.log para evitar logs en producción
 */

const isDevelopment = import.meta.env.DEV || process.env.NODE_ENV === 'development'

export const logger = {
  log: (...args: any[]) => {
    if (isDevelopment) {
      console.log(...args)
    }
  },
  
  error: (...args: any[]) => {
    // Los errores siempre se loguean, pero en producción podrían enviarse a un servicio
    if (isDevelopment) {
      console.error(...args)
    } else {
      // En producción, enviar a servicio de logging (Sentry, LogRocket, etc.)
      // Ejemplo: Sentry.captureException(args[0])
      console.error(...args) // Por ahora mantenemos para debugging
    }
  },
  
  warn: (...args: any[]) => {
    if (isDevelopment) {
      console.warn(...args)
    }
  },
  
  info: (...args: any[]) => {
    if (isDevelopment) {
      console.info(...args)
    }
  },
  
  debug: (...args: any[]) => {
    if (isDevelopment) {
      console.debug(...args)
    }
  },
}

