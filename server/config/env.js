import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load server/.env first, then root .env as fallback
dotenv.config({ path: path.resolve(__dirname, '../.env') });
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const rawKey = (process.env.GEMINI_API_KEY || '').trim();
const isPlaceholderKey =
  !rawKey ||
  rawKey === 'your_gemini_api_key_here' ||
  rawKey.startsWith('YOUR_');

const rawSupabaseUrl = (
  process.env.VITE_SUPABASE_URL ||
  process.env.SUPABASE_URL ||
  ''
).trim();
const rawSupabaseAnonKey = (
  process.env.VITE_SUPABASE_ANON_KEY ||
  process.env.SUPABASE_ANON_KEY ||
  ''
).trim();

function isSafeSupabaseAnonKey(key) {
  if (!key || key.includes('your_supabase_anon_key')) return false;
  // Extra guardrail: never expose a Supabase service_role JWT to browsers
  const parts = key.split('.');
  if (parts.length === 3) {
    try {
      const payload = JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8'));
      if (payload?.role === 'service_role') {
        console.error(
          '[ScamLens AI] Refusing to expose a service_role key via /api/config. Provide the public anon key only.'
        );
        return false;
      }
    } catch {
      // Non-JWT or publishable key (e.g. sb_publishable_...) — allow if non-secret
    }
  }
  if (key.startsWith('sb_secret_')) {
    console.error(
      '[ScamLens AI] Refusing to expose a secret Supabase key via /api/config. Provide the public anon/publishable key only.'
    );
    return false;
  }
  return true;
}

const isValidSupabaseUrl =
  Boolean(rawSupabaseUrl) &&
  rawSupabaseUrl.startsWith('http') &&
  !rawSupabaseUrl.includes('your_supabase_project_url');
const isValidSupabaseAnonKey = isSafeSupabaseAnonKey(rawSupabaseAnonKey);

export const env = {
  port: Number(process.env.PORT) || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  isProduction: process.env.NODE_ENV === 'production',
  geminiApiKey: isPlaceholderKey ? '' : rawKey,
  geminiModel: (process.env.GEMINI_MODEL || 'gemini-2.5-flash').trim(),
  supabaseUrl: isValidSupabaseUrl && isValidSupabaseAnonKey ? rawSupabaseUrl : '',
  supabaseAnonKey: isValidSupabaseUrl && isValidSupabaseAnonKey ? rawSupabaseAnonKey : '',
  corsOrigins: (process.env.CORS_ORIGIN || 'http://localhost:5173')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean),
};

export function isGeminiConfigured() {
  return Boolean(env.geminiApiKey);
}

export function isSupabasePublicConfigured() {
  return Boolean(env.supabaseUrl && env.supabaseAnonKey);
}
