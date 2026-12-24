-- =========================================================
-- ScamLens AI — Row Level Security (RLS) Policies
-- Run this script AFTER supabase/schema.sql
-- =========================================================

-- Enable RLS on both tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.scan_history ENABLE ROW LEVEL SECURITY;

-- Force RLS even for table owners in non-superuser contexts
ALTER TABLE public.profiles FORCE ROW LEVEL SECURITY;
ALTER TABLE public.scan_history FORCE ROW LEVEL SECURITY;

-- ---------------------------------------------------------
-- Profiles Policies
-- Users can ONLY read, insert, update, or delete their own profile.
-- ---------------------------------------------------------
DROP POLICY IF EXISTS "Users can view own profile" ON public.profiles;
CREATE POLICY "Users can view own profile"
  ON public.profiles
  FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users can insert own profile" ON public.profiles;
CREATE POLICY "Users can insert own profile"
  ON public.profiles
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
CREATE POLICY "Users can update own profile"
  ON public.profiles
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "Users can delete own profile" ON public.profiles;
CREATE POLICY "Users can delete own profile"
  ON public.profiles
  FOR DELETE
  TO authenticated
  USING (auth.uid() = id);

-- ---------------------------------------------------------
-- Scan History Policies
-- Users can ONLY view, insert, or delete their own scan records.
-- ---------------------------------------------------------
DROP POLICY IF EXISTS "Users can view own scans" ON public.scan_history;
CREATE POLICY "Users can view own scans"
  ON public.scan_history
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert own scans" ON public.scan_history;
CREATE POLICY "Users can insert own scans"
  ON public.scan_history
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own scans" ON public.scan_history;
CREATE POLICY "Users can update own scans"
  ON public.scan_history
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete own scans" ON public.scan_history;
CREATE POLICY "Users can delete own scans"
  ON public.scan_history
  FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- ---------------------------------------------------------
-- Verify no anonymous access is granted
-- ---------------------------------------------------------
REVOKE ALL ON public.profiles FROM anon;
REVOKE ALL ON public.scan_history FROM anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.profiles TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.scan_history TO authenticated;
