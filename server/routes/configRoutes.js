import { Router } from 'express';
import { env, isSupabasePublicConfigured } from '../config/env.js';

const router = Router();

/**
 * Serves strictly PUBLIC browser-safe configuration at runtime so deployments
 * that inject secrets into the Node container (instead of Vite build time)
 * can initialize Supabase Auth without hardcoding credentials in client source.
 *
 * NEVER return private keys (e.g. GEMINI_API_KEY or Supabase service_role).
 */
router.get('/', (_req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json({
    supabaseConfigured: isSupabasePublicConfigured(),
    supabaseUrl: env.supabaseUrl || null,
    supabaseAnonKey: env.supabaseAnonKey || null,
  });
});

export default router;
