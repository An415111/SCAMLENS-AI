import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'Features', to: '/#features' },
    { label: 'How It Works', to: '/#how-it-works' },
    { label: 'Safety Academy', to: '/academy' },
    { label: 'About', to: '/about' },
  ];

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'bg-white/92 backdrop-blur-md border-b border-line shadow-soft'
          : 'bg-canvas/85 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <BrandLogo to="/" />

        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary navigation">
          {navLinks.map((item) => {
            const isActive =
              item.to === '/'
                ? location.pathname === '/' && !location.hash
                : !item.to.includes('#') && location.pathname === item.to;
            return (
              <Link
                key={item.label}
                to={item.to}
                className={`px-3.5 py-2 rounded-[10px] text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-brand bg-brand-light/70'
                    : 'text-muted hover:text-ink hover:bg-secondary/70'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-2.5">
          {isAuthenticated ? (
            <Link to="/dashboard" className="sl-btn-primary py-2 px-4">
              Open Dashboard
              <ArrowRight className="h-4 w-4" />
            </Link>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-2 rounded-[10px] text-sm font-semibold text-ink hover:bg-secondary/80 transition-colors"
              >
                Login
              </Link>
              <Link to="/register" className="sl-btn-primary py-2 px-4">
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="lg:hidden h-10 w-10 rounded-[10px] border border-line bg-white flex items-center justify-center text-ink hover:bg-secondary transition-colors"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="lg:hidden overflow-hidden bg-white border-b border-line shadow-card"
          >
            <div className="px-4 py-4 space-y-1.5">
              {navLinks.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  className="block px-3.5 py-2.5 rounded-[10px] text-sm font-medium text-ink hover:bg-secondary transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-3 mt-2 border-t border-line flex flex-col gap-2">
                {isAuthenticated ? (
                  <Link to="/dashboard" className="sl-btn-primary w-full">
                    Open Dashboard
                  </Link>
                ) : (
                  <>
                    <Link to="/login" className="sl-btn-secondary w-full">
                      Login
                    </Link>
                    <Link to="/register" className="sl-btn-primary w-full">
                      Get Started
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
