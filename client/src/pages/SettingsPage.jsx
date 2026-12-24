import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  User,
  Globe2,
  Bell,
  Shield,
  Trash2,
  LogOut,
  Save,
  Info,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useScanHistory } from '../context/ScanHistoryContext';
import { useToast } from '../context/ToastContext';
import ConfirmModal from '../components/ConfirmModal';

export default function SettingsPage() {
  const {
    user,
    profile,
    isAuthenticated,
    isSupabaseConfigured,
    updateProfile,
    signOut,
    deleteAccountData,
  } = useAuth();
  const { refreshHistory } = useScanHistory();
  const { toast } = useToast();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState(profile?.full_name || '');
  const [preferredLanguage, setPreferredLanguage] = useState(profile?.preferred_language || 'en');
  const [emailAlerts, setEmailAlerts] = useState(profile?.email_alerts ?? true);
  const [safetyTips, setSafetyTips] = useState(profile?.safety_tips ?? true);
  const [autoSaveHistory, setAutoSaveHistory] = useState(profile?.auto_save_history ?? true);
  const [saveRawDefault, setSaveRawDefault] = useState(profile?.save_raw_content_default ?? false);
  const [saving, setSaving] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (profile) {
      setFullName(profile.full_name || '');
      setPreferredLanguage(profile.preferred_language || 'en');
      setEmailAlerts(profile.email_alerts ?? true);
      setSafetyTips(profile.safety_tips ?? true);
      setAutoSaveHistory(profile.auto_save_history ?? true);
      setSaveRawDefault(profile.save_raw_content_default ?? false);
    }
  }, [profile]);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateProfile({
        full_name: fullName.trim(),
        preferred_language: preferredLanguage,
        email_alerts: emailAlerts,
        safety_tips: safetyTips,
        auto_save_history: autoSaveHistory,
        save_raw_content_default: saveRawDefault,
      });
      toast.success('Your preferences have been saved.');
    } catch (err) {
      toast.error(err.message || 'Could not update settings.');
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    await signOut();
    toast.info('Signed out successfully.');
    navigate('/');
  };

  const handleDeleteAccountData = async () => {
    setDeleting(true);
    try {
      await deleteAccountData();
      await refreshHistory();
      toast.success(
        isAuthenticated
          ? 'Your profile and scan history data were purged.'
          : 'Your local guest preferences and scan history were cleared.'
      );
      setDeleteModalOpen(false);
      navigate('/');
    } catch (err) {
      toast.error(err.message || 'Could not delete account data.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight">
          Profile &amp; Settings
        </h1>
        <p className="text-sm sm:text-base text-muted mt-1">
          Manage your account details, assistant language, notification choices, and privacy controls.
        </p>
      </div>

      {!isAuthenticated && (
        <div className="rounded-[14px] border border-[#D4E2FF] bg-brand-light/70 px-4 py-3 flex items-start gap-3">
          <Info className="h-4 w-4 text-brand shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-[#2E4C92] leading-relaxed">
            {isSupabaseConfigured
              ? 'You are in Guest Mode. Settings are stored locally in this browser until you sign in.'
              : 'Supabase Auth is not configured yet. Changes below are stored locally in this browser.'}
          </p>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-5">
        {/* Profile */}
        <section className="sl-card p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="h-9 w-9 rounded-[11px] bg-brand-light text-brand flex items-center justify-center">
              <User className="h-4 w-4" />
            </span>
            <h2 className="text-base font-semibold text-ink">Profile Information</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="pref-name" className="sl-label">
                Full name
              </label>
              <input
                id="pref-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your name"
                className="sl-input"
              />
            </div>
            <div>
              <label htmlFor="pref-email" className="sl-label">
                Email address
              </label>
              <input
                id="pref-email"
                type="email"
                disabled
                value={user?.email || 'Guest Visitor'}
                className="sl-input bg-canvas text-muted cursor-not-allowed"
              />
            </div>
          </div>
        </section>

        {/* Language */}
        <section className="sl-card p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="h-9 w-9 rounded-[11px] bg-mint text-success flex items-center justify-center">
              <Globe2 className="h-4 w-4" />
            </span>
            <h2 className="text-base font-semibold text-ink">Preferred Assistant Language</h2>
          </div>
          <select
            value={preferredLanguage}
            onChange={(e) => setPreferredLanguage(e.target.value)}
            className="sl-input sm:max-w-xs"
            aria-label="Preferred language"
          >
            <option value="en">English</option>
            <option value="hi">Hindi (हिन्दी)</option>
            <option value="mr">Marathi (मराठी)</option>
          </select>
        </section>

        {/* Notifications */}
        <section className="sl-card p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="h-9 w-9 rounded-[11px] bg-[#FEF5E7] text-warning flex items-center justify-center">
              <Bell className="h-4 w-4" />
            </span>
            <h2 className="text-base font-semibold text-ink">Notification Preferences</h2>
          </div>

          <div className="space-y-3">
            {[
              {
                id: 'emailAlerts',
                label: 'Safety advisories & account alerts',
                desc: 'Receive important reminders about account sign-in or high-risk guidance.',
                checked: emailAlerts,
                onChange: setEmailAlerts,
              },
              {
                id: 'safetyTips',
                label: 'Daily digital safety tips',
                desc: 'Show bite-sized educational safety tips inside the dashboard.',
                checked: safetyTips,
                onChange: setSafetyTips,
              },
            ].map((item) => (
              <label
                key={item.id}
                className="flex items-start justify-between gap-4 rounded-[12px] border border-line bg-canvas/50 p-3.5 cursor-pointer"
              >
                <div>
                  <p className="text-sm font-medium text-ink">{item.label}</p>
                  <p className="text-xs text-muted mt-0.5">{item.desc}</p>
                </div>
                <input
                  type="checkbox"
                  checked={item.checked}
                  onChange={(e) => item.onChange(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-[#C8CFD9] text-brand focus:ring-brand"
                />
              </label>
            ))}
          </div>
        </section>

        {/* Privacy */}
        <section className="sl-card p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="h-9 w-9 rounded-[11px] bg-brand-light text-brand flex items-center justify-center">
              <Shield className="h-4 w-4" />
            </span>
            <h2 className="text-base font-semibold text-ink">Privacy Settings</h2>
          </div>

          <div className="space-y-3">
            <label className="flex items-start justify-between gap-4 rounded-[12px] border border-line bg-canvas/50 p-3.5 cursor-pointer">
              <div>
                <p className="text-sm font-medium text-ink">Default opt-in for saving raw message content</p>
                <p className="text-xs text-muted mt-0.5">
                  Recommended: keep OFF. You can still opt in individually on any scan report.
                </p>
              </div>
              <input
                type="checkbox"
                checked={saveRawDefault}
                onChange={(e) => setSaveRawDefault(e.target.checked)}
                className="mt-1 h-4 w-4 rounded border-[#C8CFD9] text-brand focus:ring-brand"
              />
            </label>
            <label className="flex items-start justify-between gap-4 rounded-[12px] border border-line bg-canvas/50 p-3.5 cursor-pointer">
              <div>
                <p className="text-sm font-medium text-ink">Enable quick history saving</p>
                <p className="text-xs text-muted mt-0.5">
                  Controls whether the Save to History workflow remembers your preference.
                </p>
              </div>
              <input
                type="checkbox"
                checked={autoSaveHistory}
                onChange={(e) => setAutoSaveHistory(e.target.checked)}
                className="mt-1 h-4 w-4 rounded border-[#C8CFD9] text-brand focus:ring-brand"
              />
            </label>
          </div>
        </section>

        <div className="flex justify-end">
          <button type="submit" disabled={saving} className="sl-btn-primary px-6 py-2.5">
            <Save className="h-4 w-4" />
            {saving ? 'Saving…' : 'Save Preferences'}
          </button>
        </div>
      </form>

      {/* Account Actions */}
      <section className="sl-card p-5 sm:p-6 border-[#F5D6D6] space-y-4">
        <h2 className="text-base font-semibold text-ink">Account Actions</h2>
        <div className="flex flex-wrap items-center gap-3">
          {isAuthenticated && (
            <button type="button" onClick={handleLogout} className="sl-btn-secondary">
              <LogOut className="h-4 w-4" />
              Log Out
            </button>
          )}
          <button
            type="button"
            onClick={() => setDeleteModalOpen(true)}
            className="inline-flex items-center gap-2 rounded-[12px] border border-[#F7C6C6] bg-[#FEF4F4] px-4 py-2.5 text-sm font-semibold text-danger hover:bg-[#FDE9E9] transition-colors"
          >
            <Trash2 className="h-4 w-4" />
            {isAuthenticated ? 'Delete Account Data' : 'Clear All Local Data'}
          </button>
        </div>
        <p className="text-xs text-muted leading-relaxed">
          Deleting account data permanently removes your saved profile and scan history records.
        </p>
      </section>

      <ConfirmModal
        open={deleteModalOpen}
        title={isAuthenticated ? 'Delete your ScamLens AI data?' : 'Clear all local guest data?'}
        description="This permanently removes your profile preferences and all saved scan history records. This cannot be undone."
        confirmLabel="Yes, Delete Data"
        loading={deleting}
        onConfirm={handleDeleteAccountData}
        onCancel={() => setDeleteModalOpen(false)}
      />
    </div>
  );
}
