import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, Mail } from 'lucide-react';
import BrandLogo from '../components/BrandLogo';
import { useAuth } from '../context/AuthContext';

export default function ForgotPasswordPage() {
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }
    setSubmitting(true);
    try {
      await resetPassword(email);
      setSent(true);
    } catch (err) {
      setError(err.message || 'Unable to send reset email.');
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
            <h1 className="text-2xl font-bold text-ink tracking-tight">Reset your password</h1>
            <p className="text-sm text-muted mt-1.5">
              Enter your registered email and we will send a password reset link.
            </p>
          </div>

          {sent ? (
            <div className="text-center py-3 space-y-4">
              <div className="h-14 w-14 rounded-2xl bg-mint text-success flex items-center justify-center mx-auto">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <p className="text-sm text-muted leading-relaxed">
                If an account exists for <strong className="text-ink">{email}</strong>, a password reset link has been sent.
              </p>
              <Link to="/login" className="sl-btn-primary w-full">
                Back to Login
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="rounded-[12px] border border-[#F7C6C6] bg-[#FEF2F2] px-3.5 py-2.5 text-xs sm:text-sm text-danger">
                  {error}
                </div>
              )}

              <div>
                <label htmlFor="reset-email" className="sl-label">
                  Email address
                </label>
                <div className="relative">
                  <Mail className="h-4 w-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="reset-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="sl-input pl-10"
                  />
                </div>
              </div>

              <button type="submit" disabled={submitting} className="sl-btn-primary w-full py-3">
                {submitting ? 'Sending link…' : 'Send Reset Link'}
              </button>
            </form>
          )}

          <div className="mt-6 text-center">
            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-brand transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Return to sign in
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
