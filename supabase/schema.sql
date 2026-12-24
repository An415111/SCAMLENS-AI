-- =========================================================
-- ScamLens AI — Supabase PostgreSQL Database Schema
-- Run this script first in the Supabase SQL Editor,
-- followed by supabase/policies.sql
-- =========================================================

-- Enable pgcrypto for gen_random_uuid() if not already enabled
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ---------------------------------------------------------
-- 1. Profiles Table
-- ---------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL DEFAULT '',
  email TEXT NOT NULL DEFAULT '',
  preferred_language TEXT NOT NULL DEFAULT 'en' CHECK (preferred_language IN ('en', 'hi', 'mr')),
  email_alerts BOOLEAN NOT NULL DEFAULT TRUE,
  safety_tips BOOLEAN NOT NULL DEFAULT TRUE,
  auto_save_history BOOLEAN NOT NULL DEFAULT TRUE,
  save_raw_content_default BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ---------------------------------------------------------
-- 2. Scan History Table
-- Raw submitted content is NEVER stored by default.
-- Users must explicitly opt in per scan (raw_content stays NULL otherwise).
-- ---------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.scan_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  scan_type TEXT NOT NULL CHECK (scan_type IN ('message', 'url', 'email')),
  risk_level TEXT NOT NULL CHECK (risk_level IN ('low', 'medium', 'high', 'critical')),
  risk_score INTEGER NOT NULL CHECK (risk_score >= 0 AND risk_score <= 100),
  summary TEXT NOT NULL DEFAULT '',
  analysis_result JSONB NOT NULL DEFAULT '{}'::jsonb,
  content_saved BOOLEAN NOT NULL DEFAULT FALSE,
  raw_content TEXT DEFAULT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Helpful indexes for user dashboards & filtering
CREATE INDEX IF NOT EXISTS idx_scan_history_user_created
  ON public.scan_history (user_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_scan_history_user_type
  ON public.scan_history (user_id, scan_type);

CREATE INDEX IF NOT EXISTS idx_scan_history_user_risk
  ON public.scan_history (user_id, risk_level);

-- ---------------------------------------------------------
-- 3. Automatic updated_at Trigger for Profiles
-- ---------------------------------------------------------
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS set_profiles_updated_at ON public.profiles;
CREATE TRIGGER set_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

-- ---------------------------------------------------------
-- 4. Automatic Profile Creation on User Registration
-- ---------------------------------------------------------
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, email)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    COALESCE(NEW.email, '')
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- ---------------------------------------------------------
-- 5. User-Initiated Data Deletion Function
-- Allows an authenticated user to purge their profile and scan history.
-- Note: Deleting the auth.users row itself requires a server-side
-- admin call or Supabase Edge Function with service_role privileges.
-- ---------------------------------------------------------
CREATE OR REPLACE FUNCTION public.delete_user_data()
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  current_uid UUID;
BEGIN
  current_uid := auth.uid();
  IF current_uid IS NULL THEN
    RAISE EXCEPTION 'Not authenticated';
  END IF;

  DELETE FROM public.scan_history WHERE user_id = current_uid;
  DELETE FROM public.profiles WHERE id = current_uid;
END;
$$;

REVOKE ALL ON FUNCTION public.delete_user_data() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.delete_user_data() TO authenticated;
