import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, SearchX } from 'lucide-react';
import BrandLogo from '../components/BrandLogo';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-canvas flex flex-col items-center justify-center px-4 text-center">
      <div className="mb-8">
        <BrandLogo to="/" size="md" />
      </div>
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="sl-card p-8 sm:p-10 max-w-md w-full shadow-card"
      >
        <div className="h-14 w-14 rounded-2xl bg-brand-light text-brand flex items-center justify-center mx-auto mb-5">
          <SearchX className="h-7 w-7" />
        </div>
        <p className="text-xs font-bold uppercase tracking-wider text-brand">404 Error</p>
        <h1 className="text-2xl font-bold text-ink mt-1.5">Page not found</h1>
        <p className="text-sm text-muted mt-2 leading-relaxed">
          The page you are looking for doesn’t exist or may have been moved.
        </p>
        <div className="mt-6 flex flex-col sm:flex-row gap-2.5 justify-center">
          <Link to="/" className="sl-btn-primary">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <Link to="/scanner/message" className="sl-btn-secondary">
            Open Scanner
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
