import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff, ArrowRight, CheckCircle2, Info } from 'lucide-react';
import BrandLogo from '../components/BrandLogo';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

function getPasswordChecks(pw) {
  return [
    { label: 'At least 8 characters', ok: pw.length >= 8 },
    { label: 'Contains a letter', ok: /[A-Za-z]/.test(pw) },
    { label: 'Contains a number', ok: /\d/.test(pw) },
  ];
}

export default function RegisterPage() {
  const { signUp, isSupabaseConfigured, loading: authLoading } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [needsConfirmation, setNeedsConfirmation] = useState(false);

  const checks = getPasswordChecks(password);
  const allChecksPass = checks.every((c) => c.ok);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!allChecksPass) {
      setError('Please meet all password strength requirements.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    try {
      const data = await signUp({ fullName, email, password });
      if (data?.session) {
        toast.success('Account created! Welcome to ScamLens AI.');
        navigate('/dashboard', { replace: true });
      } else {
        setNeedsConfirmation(true);
        toast.success('Verification email sent. Please check your inbox.');
      }
    } catch (err) {
      setError(err.message || 'Could not create your account. Please try again.');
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
          <div className="text-center mb-6">
            <div className="flex justify-center mb-4">
              <BrandLogo to="/" size="md" />
            </div>
            <h1 className="text-2xl font-bold text-ink tracking-tight">Create your account</h1>
            <p className="text-sm text-muted mt-1.5">
              Save scan reports privately and track your digital safety over time.
            </p>
          </div>

          {!authLoading && !isSupabaseConfigured && (
            <div className="mb-5 rounded-[12px] border border-[#C9DCFF] bg-brand-light p-3.5 flex items-start gap-2.5 text-xs text-[#2B4B91] leading-relaxed">
              <Info className="h-4 w-4 text-brand shrink-0 mt-0.5" />
              <p>
                Supabase credentials are not configured yet. Set <code className="bg-white/80 px-1 rounded">VITE_SUPABASE_URL</code> and <code className="bg-white/80 px-1 rounded">VITE_SUPABASE_ANON_KEY</code> to activate registration.
              </p>
            </div>
          )}

          {needsConfirmation ? (
            <div className="text-center py-4 space-y-4">
              <div className="h-14 w-14 rounded-2xl bg-mint text-success flex items-center justify-center mx-auto">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <h2 className="text-lg font-semibold text-ink">Check your email</h2>
              <p className="text-sm text-muted leading-relaxed">
                We sent a confirmation link to <strong className="text-ink">{email}</strong>. Click the link to activate your account, then sign in.
              </p>
              <Link to="/login" className="sl-btn-primary w-full">
                Go to Login
              </Link>
            </div>
          ) : (
            <>
              {error && (
                <div className="mb-5 rounded-[12px] border border-[#F7C6C6] bg-[#FEF2F2] px-3.5 py-2.5 text-xs sm:text-sm text-danger">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="reg-name" className="sl-label">
                    Full name
                  </label>
                  <input
                    id="reg-name"
                    type="text"
                    autoComplete="name"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Aarav Sharma"
                    className="sl-input"
                  />
                </div>

                <div>
                  <label htmlFor="reg-email" className="sl-label">
                    Email address
                  </label>
                  <input
                    id="reg-email"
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
                  <label htmlFor="reg-password" className="sl-label">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="reg-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Create a strong password"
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
                  {password.length > 0 && (
                    <div className="mt-2 space-y-1">
                      {checks.map((c) => (
                        <div
                          key={c.label}
                          className={`flex items-center gap-1.5 text-xs ${
                            c.ok ? 'text-success' : 'text-muted'
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              c.ok ? 'bg-success' : 'bg-[#C8CFD9]'
                            }`}
                          />
                          {c.label}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <label htmlFor="reg-confirm" className="sl-label">
                    Confirm password
                  </label>
                  <input
                    id="reg-confirm"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter your password"
                    className="sl-input"
                  />
                </div>

                <button type="submit" disabled={submitting} className="sl-btn-primary w-full py-3 mt-2">
                  {submitting ? 'Creating account…' : 'Create Account'}
                  {!submitting && <ArrowRight className="h-4 w-4" />}
                </button>
              </form>

              <p className="mt-6 pt-5 border-t border-line text-center text-sm text-muted">
                Already have an account?{' '}
                <Link to="/login" className="font-semibold text-brand hover:underline">
                  Sign in
                </Link>
              </p>
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
}
