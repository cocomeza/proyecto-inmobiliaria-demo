/**
 * Script automático para crear un usuario administrador
 * Lee las credenciales del archivo .env automáticamente
 */

import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';

function loadEnvFile() {
  const envPath = path.join(process.cwd(), '.env');
  if (!fs.existsSync(envPath)) {
    console.error('❌ Error: No se encontró el archivo .env');
    process.exit(1);
  }

  const envContent = fs.readFileSync(envPath, 'utf-8');
  const envVars = {};
  
  envContent.split('\n').forEach(line => {
    const trimmed = line.trim();
    if (trimmed && !trimmed.startsWith('#')) {
      // Manejar tanto "KEY=value" como "KEY:value"
      const match = trimmed.match(/^([^=:]+)[=:](.*)$/);
      if (match) {
        const key = match[1].trim();
        const value = match[2].trim();
        envVars[key] = value;
      }
    }
  });
  
  return envVars;
}

async function createAdmin() {
  console.log('\n🔐 Crear Usuario Administrador\n');

  // Cargar variables del archivo .env
  const envVars = loadEnvFile();

  // Obtener credenciales
  const supabaseUrl = envVars.VITE_SUPABASE_URL || envVars.SUPABASE_URL;
  const serviceRoleKey = envVars.SERVICE_ROLE_KEY || envVars.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl) {
    console.error('❌ Error: No se encontró VITE_SUPABASE_URL o SUPABASE_URL en el .env');
    process.exit(1);
  }

  if (!serviceRoleKey) {
    console.error('❌ Error: No se encontró SERVICE_ROLE_KEY o SUPABASE_SERVICE_ROLE_KEY en el .env');
    process.exit(1);
  }

  // Crear cliente con service_role (tiene permisos de administrador)
  const supabase = createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  });

  // Datos del usuario administrador por defecto
  const email = 'admin@inmobiliaria.com';
  const password = 'admin123456';

  try {
    console.log('⏳ Creando usuario administrador...\n');
    console.log(`Email: ${email}`);
    console.log(`Password: ${password}\n`);

    // Crear usuario usando Admin API
    const { data, error } = await supabase.auth.admin.createUser({
      email: email,
      password: password,
      email_confirm: true, // Confirmar email automáticamente
      user_metadata: {
        role: 'admin'
      }
    });

    if (error) {
      if (error.message.includes('already registered') || error.message.includes('already exists')) {
        console.log('⚠️  El usuario ya existe. No se creó un nuevo usuario.\n');
        console.log('📋 Credenciales existentes:');
        console.log(`   Email: ${email}`);
        console.log(`   Password: ${password}`);
        console.log('\n🔗 Puedes iniciar sesión en: http://localhost:5173/admin/login\n');
        process.exit(0);
      } else {
        console.error('❌ Error:', error.message);
        process.exit(1);
      }
    }

    console.log('✅ Usuario creado exitosamente!\n');
    console.log('📋 Credenciales:');
    console.log(`   Email: ${email}`);
    console.log(`   Password: ${password}`);
    console.log(`   User ID: ${data.user.id}\n`);
    console.log('🔗 Puedes iniciar sesión en: http://localhost:5173/admin/login\n');

  } catch (error) {
    console.error('❌ Error inesperado:', error.message);
    process.exit(1);
  }
}

createAdmin().catch(error => {
  console.error('❌ Error fatal:', error);
  process.exit(1);
});

