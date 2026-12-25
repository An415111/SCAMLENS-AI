import { createClient } from '@supabase/supabase-js';

function isValidSupabaseConfig(url, anonKey) {
  const safeUrl = (url || '').trim();
  const safeKey = (anonKey || '').trim();
  return (
    Boolean(safeUrl) &&
    Boolean(safeKey) &&
    safeUrl.startsWith('http') &&
    !safeUrl.includes('your_supabase_project_url') &&
    !safeKey.includes('your_supabase_anon_key')
  );
}

function buildClient(url, anonKey) {
  return createClient(url.trim(), anonKey.trim(), {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  });
}

// 1. Initialize immediately when Vite build-time env vars are present (e.g. local dev)
const buildTimeUrl = (import.meta.env.VITE_SUPABASE_URL || '').trim();
const buildTimeKey = (import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim();
const buildTimeValid = isValidSupabaseConfig(buildTimeUrl, buildTimeKey);

export let isSupabaseConfigured = buildTimeValid;
export let supabase = buildTimeValid ? buildClient(buildTimeUrl, buildTimeKey) : null;

/**
 * 2. Runtime initializer for deployments where env vars are injected into
 * the Node server container (not Vite build time) and exposed via /api/config.
 */
export function initializeSupabase(url, anonKey) {
  if (supabase && isSupabaseConfigured) return supabase;
  if (!isValidSupabaseConfig(url, anonKey)) return null;

  supabase = buildClient(url, anonKey);
  isSupabaseConfigured = true;
  return supabase;
}

export function getSupabaseClient() {
  return supabase;
}

export function getIsSupabaseConfigured() {
  return isSupabaseConfigured;
}
