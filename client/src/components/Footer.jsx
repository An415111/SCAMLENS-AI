import { Link } from 'react-router-dom';
import { Shield } from 'lucide-react';
import BrandLogo from './BrandLogo';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-line mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          <div className="lg:col-span-1">
            <BrandLogo to="/" showTagline />
            <p className="text-sm text-muted mt-4 leading-relaxed">
              An intelligent digital safety platform helping everyday people understand suspicious messages, links, emails, and online offers in plain language.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-ink mb-3.5">
              Product
            </h3>
            <ul className="space-y-2.5 text-sm text-muted">
              <li><Link to="/scanner/message" className="hover:text-brand transition-colors">Message Scanner</Link></li>
              <li><Link to="/scanner/url" className="hover:text-brand transition-colors">URL Safety Checker</Link></li>
              <li><Link to="/scanner/email" className="hover:text-brand transition-colors">Email &amp; Job Analyzer</Link></li>
              <li><Link to="/assistant" className="hover:text-brand transition-colors">AI Safety Assistant</Link></li>
              <li><Link to="/dashboard" className="hover:text-brand transition-colors">Safety Dashboard</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-ink mb-3.5">
              Resources
            </h3>
            <ul className="space-y-2.5 text-sm text-muted">
              <li><Link to="/academy" className="hover:text-brand transition-colors">Scam Awareness Academy</Link></li>
              <li><Link to="/academy?tab=quiz" className="hover:text-brand transition-colors">Interactive Safety Quiz</Link></li>
              <li><Link to="/history" className="hover:text-brand transition-colors">Scan History</Link></li>
              <li><Link to="/about" className="hover:text-brand transition-colors">Privacy &amp; About</Link></li>
              <li><Link to="/about#terms" className="hover:text-brand transition-colors">Terms of Use</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-ink mb-3.5">
              Report Cybercrime
            </h3>
            <p className="text-sm text-muted leading-relaxed">
              If you experience online financial fraud in India, contact your bank immediately through its official app or helpline and report the incident through official government cybercrime reporting channels.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-[10px] bg-canvas border border-line px-3 py-2 text-xs text-muted">
              <Shield className="h-3.5 w-3.5 text-brand shrink-0" />
              <span>Privacy-first &amp; transparent guidance</span>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-line space-y-3">
          <p className="text-xs text-muted leading-relaxed max-w-4xl">
            <strong className="text-ink">Responsible-use disclaimer:</strong> ScamLens AI provides AI-generated guidance to help users recognise potential digital threats. It does not guarantee fraud detection or certify any message, sender or website as safe. Always independently verify important communications.
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-muted">
            <p>© {new Date().getFullYear()} ScamLens AI. Built for the Embarko Student Challenge.</p>
            <div className="flex items-center gap-4">
              <Link to="/about#privacy" className="hover:text-brand transition-colors">Privacy Policy</Link>
              <Link to="/about#terms" className="hover:text-brand transition-colors">Terms of Use</Link>
              <Link to="/about#contact" className="hover:text-brand transition-colors">Contact</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
