import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff, ArrowRight, ShieldCheck, Info } from 'lucide-react';
import BrandLogo from '../components/BrandLogo';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function LoginPage() {
  const { signIn, isSupabaseConfigured, loading: authLoading } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || '/dashboard';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password) {
      setError('Please enter both your email address and password.');
      return;
    }

    setSubmitting(true);
    try {
      await signIn({ email, password });
      toast.success('Welcome back to ScamLens AI.');
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err.message || 'Unable to sign in. Please check your credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="w-full max-w-md"
      >
        <div className="sl-card p-7 sm:p-8 shadow-card">
          <div className="text-center mb-7">
            <div className="flex justify-center mb-4">
              <BrandLogo to="/" size="md" />
            </div>
            <h1 className="text-2xl font-bold text-ink tracking-tight">Welcome back</h1>
            <p className="text-sm text-muted mt-1.5">
              Sign in to access your safety dashboard and scan history.
            </p>
          </div>

          {!authLoading && !isSupabaseConfigured && (
            <div className="mb-5 rounded-[12px] border border-[#C9DCFF] bg-brand-light p-3.5 flex items-start gap-2.5 text-xs text-[#2B4B91] leading-relaxed">
              <Info className="h-4 w-4 text-brand shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Supabase Auth not configured yet</p>
                <p className="mt-0.5">
                  Configure <code className="bg-white/80 px-1 rounded">VITE_SUPABASE_URL</code> and{' '}
                  <code className="bg-white/80 px-1 rounded">VITE_SUPABASE_ANON_KEY</code> to enable live accounts. You can still try all scanners in Guest Mode.
                </p>
              </div>
            </div>
          )}

          {error && (
            <div className="mb-5 rounded-[12px] border border-[#F7C6C6] bg-[#FEF2F2] px-3.5 py-2.5 text-xs sm:text-sm text-danger">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="login-email" className="sl-label">
                Email address
              </label>
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="sl-input"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="login-password" className="text-sm font-medium text-ink">
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  className="text-xs font-medium text-brand hover:underline"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="sl-input pr-11"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-ink p-1"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={submitting} className="sl-btn-primary w-full py-3 mt-2">
              {submitting ? 'Signing in…' : 'Sign In'}
              {!submitting && <ArrowRight className="h-4 w-4" />}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-line space-y-3 text-center">
            <p className="text-sm text-muted">
              New to ScamLens AI?{' '}
              <Link to="/register" className="font-semibold text-brand hover:underline">
                Create an account
              </Link>
            </p>
            <Link
              to="/scanner/message"
              className="inline-flex items-center justify-center gap-1.5 text-xs font-medium text-muted hover:text-ink transition-colors"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-success" />
              Try the scanner without creating an account
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
