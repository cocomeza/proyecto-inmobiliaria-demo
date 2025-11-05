import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// Verificar que las variables de entorno estén definidas
if (!supabaseUrl || !supabaseAnonKey) {
  const errorMessage = `
⚠️ ERROR: Variables de entorno faltantes!

La aplicación necesita estas variables de entorno para funcionar:
- VITE_SUPABASE_URL
- VITE_SUPABASE_ANON_KEY

Si estás en desarrollo local:
  1. Crea un archivo .env en la raíz del proyecto
  2. Agrega:
     VITE_SUPABASE_URL=tu_url_de_supabase
     VITE_SUPABASE_ANON_KEY=tu_clave_anonima

Si estás en producción (Vercel):
  1. Ve a Settings → Environment Variables
  2. Agrega las variables con sus valores
  3. Haz un redeploy

Ver: docs/deployment/CONFIGURAR_VARIABLES_VERCEL.md
  `.trim()

  console.error(errorMessage)
  
  // En producción, mostrar un error más visible
  if (import.meta.env.PROD) {
    document.body.innerHTML = `
      <div style="display: flex; align-items: center; justify-content: center; min-height: 100vh; font-family: system-ui; padding: 20px; background: #f8fafc;">
        <div style="max-width: 600px; text-align: center; background: white; padding: 40px; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
          <h1 style="color: #ef4444; margin-bottom: 20px; font-size: 24px;">⚠️ Error de Configuración</h1>
          <p style="color: #64748b; margin-bottom: 20px; line-height: 1.6;">
            Las variables de entorno no están configuradas correctamente en Vercel.
          </p>
          <p style="color: #64748b; margin-bottom: 20px; line-height: 1.6;">
            Por favor, configura las siguientes variables:
          </p>
          <ul style="text-align: left; color: #64748b; margin-bottom: 20px; line-height: 1.8; list-style: none; padding: 0;">
            <li style="margin-bottom: 10px;"><code style="background: #f1f5f9; padding: 4px 8px; border-radius: 4px; font-size: 14px;">VITE_SUPABASE_URL</code></li>
            <li style="margin-bottom: 10px;"><code style="background: #f1f5f9; padding: 4px 8px; border-radius: 4px; font-size: 14px;">VITE_SUPABASE_ANON_KEY</code></li>
          </ul>
          <p style="color: #64748b; font-size: 14px; margin-top: 20px;">
            Ve a Vercel Dashboard → Settings → Environment Variables
          </p>
        </div>
      </div>
    `
  }
  
  // Lanzar error para que sea más visible
  throw new Error('Variables de entorno de Supabase no configuradas')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
