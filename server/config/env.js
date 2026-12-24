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

export const env = {
  port: Number(process.env.PORT) || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  isProduction: process.env.NODE_ENV === 'production',
  geminiApiKey: isPlaceholderKey ? '' : rawKey,
  geminiModel: (process.env.GEMINI_MODEL || 'gemini-2.5-flash').trim(),
  corsOrigins: (process.env.CORS_ORIGIN || 'http://localhost:5173')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean),
};

export function isGeminiConfigured() {
  return Boolean(env.geminiApiKey);
}
