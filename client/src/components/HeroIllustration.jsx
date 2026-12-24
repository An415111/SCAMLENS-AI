import { motion } from 'framer-motion';
import {
  ShieldCheck,
  AlertTriangle,
  Sparkles,
  CheckCircle2,
  Activity,
  Lock,
} from 'lucide-react';

export default function HeroIllustration() {
  return (
    <div className="relative w-full max-w-[520px] mx-auto pt-6 pb-8 px-2 sm:px-6">
      {/* Subtle decorative backdrop glow */}
      <div
        aria-hidden="true"
        className="absolute inset-4 rounded-[36px] bg-gradient-to-br from-brand-light via-white to-mint/70 blur-xl opacity-90"
      />

      {/* Main Mock Scanner Window */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 sl-card shadow-elevated p-5 sm:p-6 overflow-hidden"
      >
        {/* Window Header */}
        <div className="flex items-center justify-between pb-4 border-b border-line">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#F1C1C1]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#F5DDB3]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#BCE9D4]" />
            <span className="ml-2 text-xs font-semibold text-muted">ScamLens Inspector</span>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-mint px-2.5 py-0.5 text-[11px] font-semibold text-success">
            <Lock className="h-3 w-3" />
            Private
          </span>
        </div>

        {/* Sample Message Being Analyzed */}
        <div className="mt-4 relative rounded-[14px] bg-canvas border border-line p-4 overflow-hidden">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-muted mb-1.5">
            Submitted Message
          </p>
          <p className="text-xs sm:text-[13px] text-ink leading-relaxed">
            “Your bank account will be{' '}
            <span className="rounded bg-[#FEECEC] px-1 py-0.5 font-medium text-danger">
              blocked today
            </span>
            . Verify your KYC immediately using{' '}
            <span className="rounded bg-[#FEF5E7] px-1 py-0.5 font-medium text-[#B8721D]">
              http://kyc-update.xyz
            </span>
            .”
          </p>

          {/* Subtle Animated Scan Line */}
          <motion.div
            aria-hidden="true"
            className="absolute inset-x-0 h-8 bg-gradient-to-b from-transparent via-brand/10 to-transparent pointer-events-none"
            animate={{ top: ['-25%', '115%'] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>

        {/* Mock Result Strip */}
        <div className="mt-4 grid grid-cols-3 gap-3">
          <div className="col-span-2 rounded-[14px] border border-[#F7C6C6] bg-[#FEF5F5] p-3.5">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-danger shrink-0" />
              <span className="text-xs font-bold text-danger">High Risk Detected</span>
            </div>
            <p className="text-[11.5px] text-muted mt-1 leading-snug">
              Urgent suspension threat + unverified link pattern.
            </p>
          </div>
          <div className="rounded-[14px] border border-line bg-white p-3 flex flex-col items-center justify-center">
            <span className="text-xl font-bold text-ink tabular-nums">86</span>
            <span className="text-[10px] font-medium text-muted">Heuristic Score</span>
          </div>
        </div>

        {/* Indicator Pills */}
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-brand-light px-2.5 py-1 text-[11px] font-medium text-brand">
            Urgency tactic
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF5E7] px-2.5 py-1 text-[11px] font-medium text-[#B8721D]">
            Unencrypted HTTP
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-mint px-2.5 py-1 text-[11px] font-medium text-success">
            2 actions suggested
          </span>
        </div>
      </motion.div>

      {/* Floating Card 1: AI Analysis */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0, y: [0, -6, 0] }}
        transition={{
          opacity: { duration: 0.45, delay: 0.35 },
          x: { duration: 0.45, delay: 0.35 },
          y: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="hidden sm:flex absolute -left-4 top-12 z-20 sl-card shadow-card px-3.5 py-2.5 items-center gap-2.5"
      >
        <span className="h-8 w-8 rounded-[10px] bg-brand-light text-brand flex items-center justify-center">
          <Sparkles className="h-4 w-4" />
        </span>
        <div>
          <p className="text-xs font-semibold text-ink leading-tight">AI Analysis</p>
          <p className="text-[10.5px] text-muted">Plain-language breakdown</p>
        </div>
      </motion.div>

      {/* Floating Card 2: Risk Indicators */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0, y: [0, 6, 0] }}
        transition={{
          opacity: { duration: 0.45, delay: 0.45 },
          x: { duration: 0.45, delay: 0.45 },
          y: { duration: 5.5, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="hidden sm:flex absolute -right-4 top-24 z-20 sl-card shadow-card px-3.5 py-2.5 items-center gap-2.5"
      >
        <span className="h-8 w-8 rounded-[10px] bg-[#FEF5E7] text-warning flex items-center justify-center">
          <AlertTriangle className="h-4 w-4" />
        </span>
        <div>
          <p className="text-xs font-semibold text-ink leading-tight">Risk Indicators</p>
          <p className="text-[10.5px] text-muted">Highlighted phrases</p>
        </div>
      </motion.div>

      {/* Floating Card 3: Safety Recommendation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: [0, -5, 0] }}
        transition={{
          opacity: { duration: 0.45, delay: 0.55 },
          y: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="hidden sm:flex absolute -left-2 bottom-2 z-20 sl-card shadow-card px-3.5 py-2.5 items-center gap-2.5"
      >
        <span className="h-8 w-8 rounded-[10px] bg-mint text-success flex items-center justify-center">
          <CheckCircle2 className="h-4 w-4" />
        </span>
        <div>
          <p className="text-xs font-semibold text-ink leading-tight">Safety Recommendation</p>
          <p className="text-[10.5px] text-muted">Clear next steps</p>
        </div>
      </motion.div>

      {/* Floating Card 4: Real-time Feedback */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: [0, 5, 0] }}
        transition={{
          opacity: { duration: 0.45, delay: 0.65 },
          y: { duration: 4.8, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="hidden sm:flex absolute right-0 -bottom-1 z-20 sl-card shadow-card px-3.5 py-2.5 items-center gap-2.5"
      >
        <span className="h-8 w-8 rounded-[10px] bg-brand text-white flex items-center justify-center">
          <Activity className="h-4 w-4" />
        </span>
        <div>
          <p className="text-xs font-semibold text-ink leading-tight">Real-time Feedback</p>
          <p className="text-[10.5px] text-muted">Instant structured report</p>
        </div>
      </motion.div>

      {/* Mobile compact pill summary */}
      <div className="sm:hidden mt-4 grid grid-cols-2 gap-2.5">
        {[
          { icon: Sparkles, text: 'AI Analysis', cls: 'text-brand bg-brand-light' },
          { icon: AlertTriangle, text: 'Risk Indicators', cls: 'text-warning bg-[#FEF5E7]' },
          { icon: ShieldCheck, text: 'Safety Steps', cls: 'text-success bg-mint' },
          { icon: Activity, text: 'Real-time Feedback', cls: 'text-brand bg-brand-light' },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.text} className="sl-card px-3 py-2 flex items-center gap-2">
              <span className={`h-6 w-6 rounded-lg flex items-center justify-center shrink-0 ${item.cls}`}>
                <Icon className="h-3.5 w-3.5" />
              </span>
              <span className="text-[11.5px] font-medium text-ink">{item.text}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
