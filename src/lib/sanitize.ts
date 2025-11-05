/**
 * Utilidades para sanitizar inputs de usuario
 * Previene XSS y problemas de formato
 */

/**
 * Sanitiza texto para WhatsApp (elimina markdown que puede causar problemas)
 */
export function sanitizeForWhatsApp(text: string): string {
  if (!text) return ''
  
  // Eliminar caracteres de markdown de WhatsApp que pueden causar problemas
  return text
    .replace(/[*_~`]/g, '') // Eliminar markdown
    .replace(/[<>]/g, '') // Eliminar HTML tags básicos
    .trim()
}

/**
 * Sanitiza texto general (elimina HTML y scripts)
 */
export function sanitizeText(text: string): string {
  if (!text) return ''
  
  // Eliminar tags HTML
  const div = document.createElement('div')
  div.textContent = text
  return div.textContent || div.innerText || ''
}

/**
 * Valida y sanitiza teléfono
 */
export function sanitizePhone(phone: string): string {
  if (!phone) return ''
  
  // Solo mantener números, espacios, +, -, (, )
  return phone.replace(/[^\d\s\+\-\(\)]/g, '')
}

/**
 * Valida formato de teléfono
 */
export function isValidPhone(phone: string): boolean {
  if (!phone) return false
  
  // Eliminar espacios y caracteres especiales para validación
  const cleaned = phone.replace(/[\s\+\-\(\)]/g, '')
  
  // Debe tener entre 9 y 15 dígitos (estándar internacional)
  return /^\d{9,15}$/.test(cleaned)
}

