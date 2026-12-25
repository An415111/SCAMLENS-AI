import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  getSupabaseClient,
  getIsSupabaseConfigured,
  initializeSupabase,
} from '../config/supabase';
import { fetchPublicConfig } from '../services/api';

const AuthContext = createContext(null);

const GUEST_PREFS_KEY = 'scamlens_guest_prefs_v1';

const defaultPrefs = {
  full_name: '',
  preferred_language: 'en',
  email_alerts: true,
  safety_tips: true,
  auto_save_history: true,
  save_raw_content_default: false,
};

function readGuestPrefs() {
  try {
    const raw = localStorage.getItem(GUEST_PREFS_KEY);
    return raw ? { ...defaultPrefs, ...JSON.parse(raw) } : defaultPrefs;
  } catch {
    return defaultPrefs;
  }
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [user, setUser] = useState(null);
  const [supabaseReady, setSupabaseReady] = useState(() => getIsSupabaseConfigured());
  const [profile, setProfile] = useState(() =>
    getIsSupabaseConfigured() ? null : readGuestPrefs()
  );
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(null);

  const loadProfile = useCallback(async (authUser) => {
    const supabase = getSupabaseClient();
    if (!supabase || !authUser) {
      setProfile(readGuestPrefs());
      return;
    }

    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', authUser.id)
        .maybeSingle();

      if (error) {
        console.warn('Could not load profile:', error.message);
        setProfile({
          ...defaultPrefs,
          id: authUser.id,
          full_name: authUser.user_metadata?.full_name || '',
          email: authUser.email || '',
        });
        return;
      }

      if (data) {
        setProfile(data);
      } else {
        // Fallback profile creation if trigger hasn't fired
        const newProfile = {
          id: authUser.id,
          full_name: authUser.user_metadata?.full_name || '',
          email: authUser.email || '',
          preferred_language: 'en',
        };
        const { data: inserted } = await supabase
          .from('profiles')
          .upsert([newProfile])
          .select()
          .maybeSingle();
        setProfile(inserted || { ...defaultPrefs, ...newProfile });
      }
    } catch {
      setProfile({
        ...defaultPrefs,
        id: authUser.id,
        full_name: authUser.user_metadata?.full_name || '',
        email: authUser.email || '',
      });
    }
  }, []);

  useEffect(() => {
    let mounted = true;
    let subscription = null;

    async function bootstrapAuth() {
      let client = getSupabaseClient();

      // If Vite build-time env vars were unavailable (e.g. Embarko runtime secrets),
      // fetch strictly public Supabase config from our backend /api/config endpoint.
      if (!client || !getIsSupabaseConfigured()) {
        try {
          const config = await fetchPublicConfig();
          if (config?.supabaseUrl && config?.supabaseAnonKey) {
            client = initializeSupabase(config.supabaseUrl, config.supabaseAnonKey);
          }
        } catch {
          // Backend unreachable or config unavailable — fall back gracefully to Guest Mode
        }
      }

      if (!mounted) return;

      const configured = Boolean(client && getIsSupabaseConfigured());
      setSupabaseReady(configured);

      if (!configured || !client) {
        setProfile(readGuestPrefs());
        setLoading(false);
        return;
      }

      try {
        const { data, error } = await client.auth.getSession();
        if (!mounted) return;
        if (error) setAuthError(error.message);
        const currentSession = data?.session || null;
        setSession(currentSession);
        setUser(currentSession?.user || null);
        if (currentSession?.user) {
          await loadProfile(currentSession.user);
        } else {
          setProfile(readGuestPrefs());
        }
      } finally {
        if (mounted) setLoading(false);
      }

      const authListener = client.auth.onAuthStateChange((_event, nextSession) => {
        if (!mounted) return;
        setSession(nextSession);
        setUser(nextSession?.user || null);
        if (nextSession?.user) {
          loadProfile(nextSession.user);
        } else {
          setProfile(readGuestPrefs());
        }
      });
      subscription = authListener?.data?.subscription || null;
    }

    bootstrapAuth();

    return () => {
      mounted = false;
      subscription?.unsubscribe();
    };
  }, [loadProfile]);

  const signUp = async ({ fullName, email, password }) => {
    const supabase = getSupabaseClient();
    if (!supabaseReady || !supabase) {
      throw new Error(
        'Supabase authentication is not configured yet. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to enable user accounts.'
      );
    }
    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: { full_name: fullName.trim() },
        emailRedirectTo: `${window.location.origin}/login`,
      },
    });
    if (error) throw new Error(error.message);
    return data;
  };

  const signIn = async ({ email, password }) => {
    const supabase = getSupabaseClient();
    if (!supabaseReady || !supabase) {
      throw new Error(
        'Supabase authentication is not configured yet. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to enable login.'
      );
    }
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (error) throw new Error(error.message);
    return data;
  };

  const signOut = async () => {
    const supabase = getSupabaseClient();
    if (supabaseReady && supabase) {
      await supabase.auth.signOut();
    }
    setSession(null);
    setUser(null);
    setProfile(readGuestPrefs());
  };

  const resetPassword = async (email) => {
    const supabase = getSupabaseClient();
    if (!supabaseReady || !supabase) {
      throw new Error(
        'Password reset requires Supabase to be configured in your environment variables.'
      );
    }
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/settings`,
    });
    if (error) throw new Error(error.message);
    return true;
  };

  const updateProfile = async (updates) => {
    const supabase = getSupabaseClient();
    if (supabaseReady && supabase && user) {
      const payload = {
        full_name: updates.full_name,
        preferred_language: updates.preferred_language,
        email_alerts: updates.email_alerts,
        safety_tips: updates.safety_tips,
        auto_save_history: updates.auto_save_history,
        save_raw_content_default: updates.save_raw_content_default,
      };
      const { data, error } = await supabase
        .from('profiles')
        .update(payload)
        .eq('id', user.id)
        .select()
        .single();
      if (error) throw new Error(error.message);
      setProfile(data);
      return data;
    }

    const merged = { ...(profile || defaultPrefs), ...updates };
    try {
      localStorage.setItem(GUEST_PREFS_KEY, JSON.stringify(merged));
    } catch {
      // Ignore quota errors
    }
    setProfile(merged);
    return merged;
  };

  const deleteAccountData = async () => {
    const supabase = getSupabaseClient();
    if (supabaseReady && supabase && user) {
      const { error } = await supabase.rpc('delete_user_data');
      if (error) {
        // Fallback: delete scan history and profile directly under RLS
        await supabase.from('scan_history').delete().eq('user_id', user.id);
        await supabase.from('profiles').delete().eq('id', user.id);
      }
      await signOut();
      return true;
    }
    try {
      localStorage.removeItem(GUEST_PREFS_KEY);
      localStorage.removeItem('scamlens_guest_scan_history_v1');
    } catch {
      // Ignore
    }
    setProfile(defaultPrefs);
    return true;
  };

  return (
    <AuthContext.Provider
      value={{
        session,
        user,
        profile,
        loading,
        authError,
        isAuthenticated: Boolean(user),
        isSupabaseConfigured: supabaseReady,
        signUp,
        signIn,
        signOut,
        resetPassword,
        updateProfile,
        deleteAccountData,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
