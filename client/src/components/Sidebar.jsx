import { NavLink, Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  MessageSquareWarning,
  Link2,
  MailSearch,
  Bot,
  History,
  GraduationCap,
  Settings,
  LogOut,
  LogIn,
  Shield,
  X,
} from 'lucide-react';
import BrandLogo from './BrandLogo';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { to: '/scanner/message', label: 'Message Scanner', icon: MessageSquareWarning },
  { to: '/scanner/url', label: 'URL Checker', icon: Link2 },
  { to: '/scanner/email', label: 'Email Analyzer', icon: MailSearch },
  { to: '/assistant', label: 'AI Assistant', icon: Bot },
  { to: '/history', label: 'Scan History', icon: History },
  { to: '/academy', label: 'Safety Academy', icon: GraduationCap },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({ onCloseMobile }) {
  const { user, profile, isAuthenticated, signOut } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut();
    toast.info('You have been signed out.');
    navigate('/');
  };

  const displayName =
    profile?.full_name?.trim() ||
    user?.user_metadata?.full_name ||
    (isAuthenticated ? user?.email?.split('@')[0] : 'Guest Visitor');

  return (
    <aside className="flex flex-col h-full bg-white border-r border-line w-[264px]">
      <div className="h-16 px-5 flex items-center justify-between border-b border-line shrink-0">
        <BrandLogo to="/" size="sm" />
        {onCloseMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            className="lg:hidden h-8 w-8 rounded-lg flex items-center justify-center text-muted hover:bg-secondary hover:text-ink"
            aria-label="Close sidebar"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1" aria-label="Workspace navigation">
        <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-muted">
          Workspace
        </p>
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onCloseMobile}
              className={({ isActive }) =>
                `group flex items-center gap-3 rounded-[12px] px-3 py-2.5 text-sm font-medium transition-all duration-150 ${
                  isActive
                    ? 'bg-brand-light text-brand shadow-xs'
                    : 'text-muted hover:bg-secondary/80 hover:text-ink'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    className={`h-[18px] w-[18px] shrink-0 transition-colors ${
                      isActive ? 'text-brand' : 'text-muted group-hover:text-ink'
                    }`}
                  />
                  <span>{item.label}</span>
                </>
              )}
            </NavLink>
          );
        })}

        <div className="pt-4 mt-4 border-t border-line">
          <Link
            to="/about"
            onClick={onCloseMobile}
            className="flex items-center gap-3 rounded-[12px] px-3 py-2.5 text-sm font-medium text-muted hover:bg-secondary/80 hover:text-ink transition-colors"
          >
            <Shield className="h-[18px] w-[18px] shrink-0" />
            <span>Privacy &amp; About</span>
          </Link>
        </div>
      </nav>

      {/* Bottom User Area */}
      <div className="p-3.5 border-t border-line shrink-0">
        {isAuthenticated ? (
          <div className="rounded-[14px] bg-canvas border border-line p-3">
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-full bg-brand text-white text-sm font-bold flex items-center justify-center shrink-0 uppercase">
                {(displayName || 'U').slice(0, 1)}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-ink truncate">{displayName}</p>
                <p className="text-[11px] text-muted truncate">{user?.email}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="mt-3 w-full inline-flex items-center justify-center gap-1.5 rounded-[10px] border border-line bg-white py-1.5 text-xs font-medium text-muted hover:text-danger hover:border-[#F7C6C6] hover:bg-[#FEF5F5] transition-colors"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        ) : (
          <div className="rounded-[14px] bg-brand-light/70 border border-[#D4E2FF] p-3.5">
            <p className="text-xs font-semibold text-ink">Guest Mode Active</p>
            <p className="text-[11.5px] text-muted mt-1 leading-snug">
              Scan freely without an account. Sign in to sync history across devices.
            </p>
            <Link
              to="/login"
              onClick={onCloseMobile}
              className="mt-3 w-full sl-btn-primary py-2 text-xs"
            >
              <LogIn className="h-3.5 w-3.5" />
              Sign In / Create Account
            </Link>
          </div>
        )}
      </div>
    </aside>
  );
}
