/**
 * Script para crear un usuario administrador en Supabase
 * 
 * Uso:
 * 1. Obtén tu SERVICE_ROLE_KEY de Supabase (Settings → API → service_role key)
 * 2. Ejecuta: node scripts/create-admin.js
 * 
 * O configura las variables de entorno antes de ejecutar:
 * SUPABASE_URL=tu_url
 * SUPABASE_SERVICE_ROLE_KEY=tu_service_role_key
 */

import { createClient } from '@supabase/supabase-js';
import readline from 'readline';
import fs from 'fs';
import path from 'path';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(query) {
  return new Promise(resolve => rl.question(query, resolve));
}

function loadEnvFile() {
  const envPath = path.join(process.cwd(), '.env');
  if (fs.existsSync(envPath)) {
    const envContent = fs.readFileSync(envPath, 'utf-8');
    const envVars = {};
    envContent.split('\n').forEach(line => {
      const trimmed = line.trim();
      if (trimmed && !trimmed.startsWith('#')) {
        const match = trimmed.match(/^([^=]+)=(.*)$/);
        if (match) {
          const key = match[1].trim();
          const value = match[2].trim();
          envVars[key] = value;
        }
      }
    });
    return envVars;
  }
  return {};
}

async function createAdmin() {
  console.log('\n🔐 Crear Usuario Administrador\n');
  console.log('Este script creará un usuario administrador en tu proyecto de Supabase.\n');

  // Cargar variables del archivo .env
  const envVars = loadEnvFile();

  // Obtener credenciales (de variables de entorno, .env, o prompt)
  const supabaseUrl = process.env.SUPABASE_URL 
    || process.env.VITE_SUPABASE_URL 
    || envVars.SUPABASE_URL 
    || envVars.VITE_SUPABASE_URL
    || await question('URL de Supabase: ');
    
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY 
    || envVars.SUPABASE_SERVICE_ROLE_KEY
    || envVars.SERVICE_ROLE_KEY
    || await question('SERVICE_ROLE_KEY de Supabase: ');
  
  if (!supabaseUrl || !serviceRoleKey) {
    console.error('❌ Error: Se requieren SUPABASE_URL y SUPABASE_SERVICE_ROLE_KEY');
    process.exit(1);
  }

  // Crear cliente con service_role (tiene permisos de administrador)
  const supabase = createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  });

  // Obtener datos del usuario
  console.log('\n📝 Ingresa los datos del usuario administrador:\n');
  const email = await question('Email: ');
  const password = await question('Contraseña (mínimo 6 caracteres): ');

  if (!email || !password) {
    console.error('❌ Error: Email y contraseña son requeridos');
    rl.close();
    process.exit(1);
  }

  if (password.length < 6) {
    console.error('❌ Error: La contraseña debe tener al menos 6 caracteres');
    rl.close();
    process.exit(1);
  }

  try {
    console.log('\n⏳ Creando usuario...\n');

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
      if (error.message.includes('already registered')) {
        console.error('❌ Error: Este email ya está registrado');
        console.log('\n💡 Sugerencia: Usa otro email o ve a Supabase Dashboard para resetear la contraseña');
      } else {
        console.error('❌ Error:', error.message);
      }
      rl.close();
      process.exit(1);
    }

    console.log('✅ Usuario creado exitosamente!\n');
    console.log('📋 Credenciales:');
    console.log(`   Email: ${email}`);
    console.log(`   Password: ${password.replace(/./g, '•')}`);
    console.log(`   User ID: ${data.user.id}\n`);
    console.log('🔗 Puedes iniciar sesión en: http://localhost:5173/admin/login\n');

  } catch (error) {
    console.error('❌ Error inesperado:', error.message);
    rl.close();
    process.exit(1);
  }

  rl.close();
}

createAdmin().catch(error => {
  console.error('❌ Error fatal:', error);
  process.exit(1);
});

