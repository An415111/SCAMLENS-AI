import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ShieldAlert,
  ShieldCheck,
  Activity,
  Clock,
  MessageSquareWarning,
  Link2,
  MailSearch,
  Bot,
  Lightbulb,
  ArrowRight,
  Info,
  BarChart3,
} from 'lucide-react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  AreaChart,
  Area,
} from 'recharts';
import StatCard from '../components/StatCard';
import RiskBadge from '../components/RiskBadge';
import EmptyState from '../components/EmptyState';
import { SkeletonCard } from '../components/LoadingSkeleton';
import { useScanHistory } from '../context/ScanHistoryContext';
import { useAuth } from '../context/AuthContext';
import { formatRelativeDate, getScanTypeLabel } from '../utils/formatters';
import { getTipOfTheDay } from '../data/safetyTips';

const RISK_COLORS = {
  low: '#239B68',
  medium: '#E89A39',
  high: '#E05252',
  critical: '#B83333',
};

export default function DashboardPage() {
  const { records, loading } = useScanHistory();
  const { isAuthenticated, isSupabaseConfigured } = useAuth();
  const tip = getTipOfTheDay();

  const stats = useMemo(() => {
    const total = records.length;
    const highRisk = records.filter(
      (r) => r.risk_level === 'high' || r.risk_level === 'critical'
    ).length;
    const safeResults = records.filter((r) => r.risk_level === 'low').length;
    const latest = records[0]?.created_at
      ? formatRelativeDate(records[0].created_at)
      : 'None yet';
    return { total, highRisk, safeResults, latest };
  }, [records]);

  const riskDistribution = useMemo(() => {
    const counts = { low: 0, medium: 0, high: 0, critical: 0 };
    records.forEach((r) => {
      const k = String(r.risk_level || 'low').toLowerCase();
      if (k in counts) counts[k] += 1;
    });
    return [
      { name: 'Low Risk', value: counts.low, color: RISK_COLORS.low },
      { name: 'Medium Risk', value: counts.medium, color: RISK_COLORS.medium },
      { name: 'High Risk', value: counts.high, color: RISK_COLORS.high },
      { name: 'Critical Risk', value: counts.critical, color: RISK_COLORS.critical },
    ].filter((item) => item.value > 0);
  }, [records]);

  const categoryDistribution = useMemo(() => {
    const counts = { message: 0, url: 0, email: 0 };
    records.forEach((r) => {
      const k = String(r.scan_type || 'message').toLowerCase();
      if (k in counts) counts[k] += 1;
    });
    return [
      { category: 'Messages', count: counts.message },
      { category: 'URLs', count: counts.url },
      { category: 'Emails / Jobs', count: counts.email },
    ];
  }, [records]);

  const weeklyActivity = useMemo(() => {
    const days = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 6; i >= 0; i -= 1) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const key = d.toISOString().slice(0, 10);
      days.push({
        key,
        label: d.toLocaleDateString(undefined, { weekday: 'short' }),
        scans: 0,
      });
    }

    const indexByKey = new Map(days.map((d, i) => [d.key, i]));
    records.forEach((r) => {
      if (!r.created_at) return;
      const key = new Date(r.created_at).toISOString().slice(0, 10);
      const idx = indexByKey.get(key);
      if (idx !== undefined) days[idx].scans += 1;
    });
    return days;
  }, [records]);

  const recentScans = records.slice(0, 5);

  const quickActions = [
    {
      label: 'Scan a Message',
      desc: 'SMS, WhatsApp & chat alerts',
      to: '/scanner/message',
      icon: MessageSquareWarning,
      cls: 'bg-brand-light text-brand',
    },
    {
      label: 'Check a URL',
      desc: 'Offline structural inspection',
      to: '/scanner/url',
      icon: Link2,
      cls: 'bg-mint text-success',
    },
    {
      label: 'Analyse an Email',
      desc: 'Job offers & recruitment mail',
      to: '/scanner/email',
      icon: MailSearch,
      cls: 'bg-[#FEF5E7] text-warning',
    },
    {
      label: 'Ask AI Assistant',
      desc: 'English, Hindi & Marathi help',
      to: '/assistant',
      icon: Bot,
      cls: 'bg-brand-light text-brand',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight">
            Your Digital Safety Dashboard
          </h1>
          <p className="text-sm sm:text-base text-muted mt-1">
            Stay informed. Stay protected. Make smarter online decisions.
          </p>
        </div>
        <Link to="/scanner/message" className="sl-btn-primary self-start sm:self-auto">
          New Scan
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Guest / Config Notice */}
      {!isAuthenticated && (
        <div className="rounded-[14px] border border-[#D4E2FF] bg-brand-light/70 px-4 py-3 flex items-start gap-3">
          <Info className="h-4 w-4 text-brand shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-[#2E4C92] leading-relaxed">
            {isSupabaseConfigured
              ? 'You are viewing saved local scans. Sign in to sync your dashboard securely with your account.'
              : 'Showing your real local session scans (Guest Mode). Configure Supabase credentials in .env to enable cloud sync and user accounts.'}
          </p>
        </div>
      )}

      {/* Stat Cards */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <SkeletonCard lines={2} />
          <SkeletonCard lines={2} />
          <SkeletonCard lines={2} />
          <SkeletonCard lines={2} />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Total Scans"
            value={stats.total}
            subtitle="Calculated from your saved history"
            icon={Activity}
            iconBg="bg-brand-light text-brand"
            delay={0}
          />
          <StatCard
            title="High-Risk Findings"
            value={stats.highRisk}
            subtitle="High or critical risk reports"
            icon={ShieldAlert}
            iconBg="bg-[#FEECEC] text-danger"
            delay={0.05}
          />
          <StatCard
            title="Safe Results"
            value={stats.safeResults}
            subtitle="Low-risk reports (always stay vigilant)"
            icon={ShieldCheck}
            iconBg="bg-mint text-success"
            delay={0.1}
          />
          <StatCard
            title="Recent Activity"
            value={stats.latest}
            isNumber={false}
            subtitle={records.length ? 'Latest recorded scan' : 'Run a scan to get started'}
            icon={Clock}
            iconBg="bg-[#FEF5E7] text-warning"
            delay={0.15}
          />
        </div>
      )}

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {quickActions.map((action, idx) => {
          const Icon = action.icon;
          return (
            <motion.div
              key={action.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 + idx * 0.04 }}
              whileHover={{ y: -2 }}
            >
              <Link
                to={action.to}
                className="sl-card-interactive p-4 flex items-center gap-3.5 h-full"
              >
                <span className={`h-10 w-10 rounded-[12px] flex items-center justify-center shrink-0 ${action.cls}`}>
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-ink truncate">{action.label}</p>
                  <p className="text-xs text-muted truncate">{action.desc}</p>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>

      {/* Charts Row */}
      {records.length === 0 && !loading ? (
        <div className="sl-card p-6">
          <EmptyState
            icon={BarChart3}
            title="Your analytics will appear here"
            description="ScamLens AI never displays fabricated statistics. Run a message, URL, or email scan and save it to history to see live charts of your activity."
            action={
              <div className="flex flex-wrap justify-center gap-2.5">
                <Link to="/scanner/message" className="sl-btn-primary">
                  Scan a Message
                </Link>
                <Link to="/scanner/url" className="sl-btn-secondary">
                  Check a URL
                </Link>
              </div>
            }
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Weekly Activity */}
          <div className="sl-card p-5 lg:col-span-2">
            <h2 className="text-sm font-semibold text-ink">Weekly Scan Activity</h2>
            <p className="text-xs text-muted mt-0.5 mb-4">Number of saved scans over the past 7 days</p>
            <div className="h-60 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={weeklyActivity} margin={{ top: 8, right: 12, left: -18, bottom: 0 }}>
                  <defs>
                    <linearGradient id="slBlueGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4778E8" stopOpacity={0.22} />
                      <stop offset="95%" stopColor="#4778E8" stopOpacity={0.01} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E8EBF0" vertical={false} />
                  <XAxis dataKey="label" tick={{ fontSize: 12, fill: '#737B89' }} axisLine={false} tickLine={false} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: '#737B89' }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      borderRadius: '12px',
                      border: '1px solid #E8EBF0',
                      boxShadow: '0 8px 24px rgba(32,36,44,0.08)',
                      fontSize: '12px',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="scans"
                    name="Scans"
                    stroke="#4778E8"
                    strokeWidth={2.4}
                    fillOpacity={1}
                    fill="url(#slBlueGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Risk Distribution */}
          <div className="sl-card p-5">
            <h2 className="text-sm font-semibold text-ink">Risk Distribution</h2>
            <p className="text-xs text-muted mt-0.5 mb-4">Breakdown by assessment level</p>
            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={riskDistribution}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={48}
                    outerRadius={76}
                    paddingAngle={3}
                  >
                    {riskDistribution.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      borderRadius: '12px',
                      border: '1px solid #E8EBF0',
                      fontSize: '12px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-wrap justify-center gap-x-3 gap-y-1.5 mt-2">
              {riskDistribution.map((item) => (
                <span key={item.name} className="inline-flex items-center gap-1.5 text-xs text-muted">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  {item.name} ({item.value})
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Bottom Grid: Category Chart / Recent Activity + Tip */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Recent Activity */}
        <div className="sl-card p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-semibold text-ink">Recent Scan Activity</h2>
              <p className="text-xs text-muted mt-0.5">Your latest saved assessments</p>
            </div>
            <Link to="/history" className="text-xs font-semibold text-brand hover:underline">
              View all
            </Link>
          </div>

          {recentScans.length === 0 ? (
            <div className="rounded-[12px] border border-dashed border-line bg-canvas/60 p-6 text-center text-sm text-muted">
              No saved scans yet. Try scanning a message, link, or job offer.
            </div>
          ) : (
            <div className="divide-y divide-line">
              {recentScans.map((item) => (
                <div key={item.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-semibold text-ink">
                        {getScanTypeLabel(item.scan_type)}
                      </span>
                      <span className="text-[11px] text-muted">
                        {formatRelativeDate(item.created_at)}
                      </span>
                    </div>
                    <p className="text-xs text-muted mt-1 line-clamp-1">{item.summary}</p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-xs font-semibold text-ink tabular-nums">
                      {item.risk_score}/100
                    </span>
                    <RiskBadge level={item.risk_level} size="sm" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {records.length > 0 && (
            <div className="mt-6 pt-5 border-t border-line">
              <h3 className="text-xs font-semibold text-ink mb-3">Scan Category Distribution</h3>
              <div className="h-44 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={categoryDistribution} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E8EBF0" vertical={false} />
                    <XAxis dataKey="category" tick={{ fontSize: 12, fill: '#737B89' }} axisLine={false} tickLine={false} />
                    <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: '#737B89' }} axisLine={false} tickLine={false} />
                    <Tooltip
                      contentStyle={{
                        borderRadius: '12px',
                        border: '1px solid #E8EBF0',
                        fontSize: '12px',
                      }}
                    />
                    <Bar dataKey="count" name="Scans" fill="#4778E8" radius={[8, 8, 0, 0]} maxBarSize={54} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}
        </div>

        {/* Tip of the Day */}
        <div className="space-y-5">
          <div className="sl-card p-5 bg-gradient-to-br from-white to-mint/40">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="h-9 w-9 rounded-[11px] bg-mint text-success flex items-center justify-center">
                <Lightbulb className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-success">
                  Safety Tip of the Day
                </p>
                <p className="text-[11px] text-muted">{tip.category}</p>
              </div>
            </div>
            <h3 className="text-base font-semibold text-ink leading-snug">{tip.title}</h3>
            <p className="text-sm text-muted mt-2 leading-relaxed">{tip.body}</p>
            <Link
              to="/academy"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-brand hover:underline"
            >
              Visit Safety Academy
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="sl-card p-5">
            <h3 className="text-sm font-semibold text-ink">Quick Reminder</h3>
            <p className="text-xs text-muted mt-1.5 leading-relaxed">
              ScamLens AI offers heuristic safety analysis to help you make informed decisions. It never guarantees that a message, sender, or link is completely safe.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
