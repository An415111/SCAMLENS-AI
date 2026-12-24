import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  MessageSquareWarning,
  Link2,
  MailSearch,
  Briefcase,
  Bot,
  GraduationCap,
  ShieldCheck,
  Languages,
  Lock,
  Sparkles,
  ChevronDown,
  Eye,
  CreditCard,
  Smartphone,
  ShoppingBag,
  KeyRound,
  UserCheck,
  AlertCircle,
  CheckCircle2,
  BookOpen,
} from 'lucide-react';
import HeroIllustration from '../components/HeroIllustration';
import SampleScanModal from '../components/SampleScanModal';
import RiskBadge from '../components/RiskBadge';
import { SAMPLE_SCANS } from '../data/sampleScans';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] },
  }),
};

const FEATURES = [
  {
    icon: MessageSquareWarning,
    title: 'Message Scanner',
    desc: 'Paste SMS, WhatsApp, or social messages to uncover urgency tactics, payment pressure, and suspicious phrases.',
    to: '/scanner/message',
    accent: 'bg-brand-light text-brand',
  },
  {
    icon: Link2,
    title: 'Link Checker',
    desc: 'Inspect URLs safely offline for misleading subdomains, lookalike patterns, shorteners, and IP-based hosts.',
    to: '/scanner/url',
    accent: 'bg-mint text-success',
  },
  {
    icon: MailSearch,
    title: 'Email Analyzer',
    desc: 'Evaluate suspicious emails with plain-language explanations, warning signs, and practical safety next steps.',
    to: '/scanner/email',
    accent: 'bg-[#FEF5E7] text-warning',
  },
  {
    icon: Briefcase,
    title: 'Job Scam Detection',
    desc: 'Spot fake internships, upfront fee demands, and unrealistic offers before sharing money or documents.',
    to: '/scanner/email',
    accent: 'bg-[#FEECEC] text-danger',
  },
  {
    icon: Bot,
    title: 'AI Safety Assistant',
    desc: 'Ask everyday online safety questions in English, Hindi, or Marathi with clear, non-technical answers.',
    to: '/assistant',
    accent: 'bg-brand-light text-brand',
  },
  {
    icon: GraduationCap,
    title: 'Scam Awareness Academy',
    desc: 'Build lasting intuition with interactive guides, fictional examples, and a knowledge-check quiz.',
    to: '/academy',
    accent: 'bg-mint text-success',
  },
];

const STEPS = [
  {
    num: '01',
    title: 'Paste your suspicious content',
    desc: 'Drop in a message, email, internship offer, or unfamiliar URL — no account required to try.',
  },
  {
    num: '02',
    title: 'Let ScamLens AI analyse potential warning signs',
    desc: 'Deterministic URL checks and Gemini-powered language analysis look for common social-engineering patterns.',
  },
  {
    num: '03',
    title: 'Understand the risks and learn what to do next',
    desc: 'Receive a clear report with highlighted phrases, plain explanations, and safe verification actions.',
  },
];

const CATEGORIES = [
  { icon: Smartphone, label: 'SMS & WhatsApp Phishing' },
  { icon: CreditCard, label: 'UPI & Payment Scams' },
  { icon: Briefcase, label: 'Fake Jobs & Internships' },
  { icon: KeyRound, label: 'OTP & Banking Fraud' },
  { icon: ShoppingBag, label: 'Online Shopping Scams' },
  { icon: UserCheck, label: 'Impersonation & Identity Theft' },
  { icon: Link2, label: 'Lookalike & Shortened URLs' },
  { icon: AlertCircle, label: 'Prize & Lottery Traps' },
];

const FAQS = [
  {
    q: 'Do I need an account to scan a message or URL?',
    a: 'No. Visitors can immediately use the Message Scanner, URL Checker, Email Analyzer, AI Safety Assistant, and Safety Academy in guest mode. Creating an account lets you sync scan history and preferences privately.',
  },
  {
    q: 'Does ScamLens AI visit the suspicious URLs I submit?',
    a: 'No. Our URL Safety Checker performs deterministic structural inspection strictly on the URL text offline. It never opens or fetches untrusted websites, and it does not claim to perform live malware or domain-reputation checks.',
  },
  {
    q: 'Is my raw message content stored automatically?',
    a: 'No. ScamLens AI avoids storing raw submitted text by default. When you save a scan to history, only the summary and analysis report are saved unless you explicitly opt in to include the raw text.',
  },
  {
    q: 'If a scan shows Low Risk, does that prove it is 100% safe?',
    a: 'Never. Automated analysis is a helpful heuristic guide, not a guarantee. Always verify unexpected financial requests, links, or job offers independently through official channels.',
  },
  {
    q: 'Which languages does the AI Safety Assistant support?',
    a: 'ScamLens Assistant supports English, Hindi, and Marathi so families, students, and senior citizens can ask safety questions comfortably.',
  },
];

export default function LandingPage() {
  const location = useLocation();
  const [sampleModalOpen, setSampleModalOpen] = useState(false);
  const [previewId, setPreviewId] = useState(SAMPLE_SCANS[0].id);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    if (location.hash) {
      const target = document.querySelector(location.hash);
      if (target) {
        window.setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 80);
      }
    }
  }, [location.hash]);

  const activePreview = SAMPLE_SCANS.find((s) => s.id === previewId) || SAMPLE_SCANS[0];

  return (
    <div className="overflow-x-hidden">
      {/* HERO SECTION */}
      <section className="relative pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28">
        {/* Soft background accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[-10%] h-[420px] w-[420px] rounded-full bg-brand-light/70 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-40 -left-24 h-[340px] w-[340px] rounded-full bg-mint/60 blur-3xl"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            <div className="lg:col-span-6 text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="inline-flex items-center gap-2 rounded-full border border-[#D4E2FF] bg-white px-3.5 py-1.5 text-xs font-semibold text-brand shadow-soft mb-6"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Detect. Understand. Stay Safe.</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold text-ink tracking-[-0.03em] leading-[1.1]"
              >
                Think Before You Click.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.14 }}
                className="mt-5 text-base sm:text-lg text-muted leading-relaxed max-w-xl mx-auto lg:mx-0"
              >
                Your intelligent digital safety companion. Detect suspicious messages, identify potential scams and protect yourself from online threats with AI-powered analysis.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.22 }}
                className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3"
              >
                <Link to="/scanner/message" className="sl-btn-primary w-full sm:w-auto px-6 py-3 text-sm sm:text-base">
                  Scan Something Now
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a href="#features" className="sl-btn-secondary w-full sm:w-auto px-6 py-3 text-sm sm:text-base">
                  Explore Features
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.34 }}
                className="mt-5 flex items-center justify-center lg:justify-start gap-4 text-xs text-muted"
              >
                <button
                  type="button"
                  onClick={() => setSampleModalOpen(true)}
                  className="inline-flex items-center gap-1.5 font-semibold text-brand hover:underline"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Try a Sample Scan
                </button>
                <span aria-hidden="true">•</span>
                <span>No sign-up needed to try</span>
              </motion.div>
            </div>

            <div className="lg:col-span-6">
              <HeroIllustration />
            </div>
          </div>
        </div>
      </section>

      {/* TRUST INDICATORS */}
      <section className="border-y border-line bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: Sparkles, title: 'AI-powered analysis', sub: 'Structured reasoning via Gemini' },
              { icon: BookOpen, title: 'Easy-to-understand explanations', sub: 'Clear, jargon-free guidance' },
              { icon: Languages, title: 'Multilingual support', sub: 'English, Hindi & Marathi assistant' },
              { icon: Lock, title: 'Privacy-conscious scanning', sub: 'Opt-in raw text storage' },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.25 }}
                  variants={fadeUp}
                  custom={idx}
                  className="flex items-center gap-3.5"
                >
                  <span className="h-10 w-10 rounded-[12px] bg-brand-light text-brand flex items-center justify-center shrink-0">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink">{item.title}</p>
                    <p className="text-xs text-muted">{item.sub}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section id="features" className="py-16 sm:py-24 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <span className="inline-flex rounded-full bg-brand-light px-3 py-1 text-xs font-semibold text-brand mb-3">
              Platform Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-ink tracking-tight">
              Everything you need to spot online deception
            </h2>
            <p className="mt-3 text-base text-muted leading-relaxed">
              Practical tools built for students, working professionals, parents, online shoppers, and anyone navigating the web.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <motion.div
                  key={feat.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={fadeUp}
                  custom={idx}
                  whileHover={{ y: -4 }}
                >
                  <Link
                    to={feat.to}
                    className="group sl-card-interactive p-6 h-full flex flex-col justify-between"
                  >
                    <div>
                      <span
                        className={`h-11 w-11 rounded-[13px] flex items-center justify-center mb-4 ${feat.accent}`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="text-lg font-semibold text-ink group-hover:text-brand transition-colors">
                        {feat.title}
                      </h3>
                      <p className="text-sm text-muted mt-2 leading-relaxed">{feat.desc}</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand mt-5">
                      Open tool
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="py-16 sm:py-24 bg-white border-y border-line scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <span className="inline-flex rounded-full bg-mint px-3 py-1 text-xs font-semibold text-success mb-3">
              Simple Workflow
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-ink tracking-tight">
              How ScamLens AI works
            </h2>
            <p className="mt-3 text-base text-muted">
              From doubt to clarity in three straightforward steps — zero cybersecurity jargon required.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STEPS.map((step, idx) => (
              <motion.div
                key={step.num}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                variants={fadeUp}
                custom={idx}
                className="relative rounded-[18px] bg-canvas border border-line p-6 sm:p-7"
              >
                <span className="inline-flex h-10 w-10 rounded-[12px] bg-brand text-white text-sm font-bold items-center justify-center mb-5 shadow-soft">
                  {step.num}
                </span>
                <h3 className="text-lg font-semibold text-ink leading-snug">{step.title}</h3>
                <p className="text-sm text-muted mt-2.5 leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY SCAMLENS + SUPPORTED CATEGORIES */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              variants={fadeUp}
              className="lg:col-span-5"
            >
              <span className="inline-flex rounded-full bg-brand-light px-3 py-1 text-xs font-semibold text-brand mb-3">
                Why ScamLens AI?
              </span>
              <h2 className="text-3xl font-bold text-ink tracking-tight leading-tight">
                Honest, calm guidance built for real people
              </h2>
              <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
                Most security tools either overwhelm users with technical jargon or make unrealistic promises. ScamLens AI focuses on clarity, transparency, and privacy.
              </p>

              <ul className="mt-6 space-y-3.5">
                {[
                  'Explains exact warning phrases instead of showing a mysterious score.',
                  'Separates deterministic URL checks from AI-generated explanations.',
                  'Never pretends a clean scan is a 100% guarantee of safety.',
                  'Never asks you to share OTPs, passwords, or bank credentials.',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-ink">
                    <CheckCircle2 className="h-5 w-5 text-success shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              custom={1}
              className="lg:col-span-7"
            >
              <div className="sl-card p-6 sm:p-8">
                <h3 className="text-base font-semibold text-ink mb-1">
                  Supported Scam Categories
                </h3>
                <p className="text-xs sm:text-sm text-muted mb-5">
                  Designed around everyday digital threats faced by students, families, and professionals.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {CATEGORIES.map((cat) => {
                    const Icon = cat.icon;
                    return (
                      <div
                        key={cat.label}
                        className="flex items-center gap-3 rounded-[12px] border border-line bg-canvas/70 px-4 py-3"
                      >
                        <span className="h-8 w-8 rounded-[9px] bg-white border border-line text-brand flex items-center justify-center shrink-0">
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="text-sm font-medium text-ink">{cat.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* EXAMPLE ANALYSIS PREVIEW */}
      <section className="py-16 sm:py-24 bg-white border-y border-line">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="inline-flex rounded-full bg-brand-light px-3 py-1 text-xs font-semibold text-brand mb-3">
              Illustrative Sample Preview
            </span>
            <h2 className="text-3xl font-bold text-ink tracking-tight">
              See what a ScamLens AI report looks like
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-muted">
              Switch between pre-built examples below. To analyze your own text live, launch any scanner tool.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-6">
            {SAMPLE_SCANS.map((sample) => (
              <button
                key={sample.id}
                type="button"
                onClick={() => setPreviewId(sample.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all ${
                  previewId === sample.id
                    ? 'bg-brand text-white border-brand shadow-soft'
                    : 'bg-canvas text-muted border-line hover:text-ink hover:bg-secondary'
                }`}
              >
                {sample.label}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activePreview.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24 }}
              className="rounded-[20px] border border-line bg-canvas p-5 sm:p-7 shadow-soft"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-line">
                <div className="flex items-center gap-2.5">
                  <RiskBadge level={activePreview.analysis.riskLevel} />
                  <span className="text-xs font-medium text-muted">
                    Heuristic Score: <strong className="text-ink">{activePreview.analysis.riskScore}/100</strong>
                  </span>
                </div>
                <span className="inline-flex rounded-full bg-white border border-line px-2.5 py-0.5 text-[11px] font-medium text-muted">
                  Sample Example (Not a Live Scan)
                </span>
              </div>

              <div className="mt-4 rounded-[12px] bg-white border border-line p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-muted mb-1">
                  Submitted Content
                </p>
                <p className="text-sm text-ink leading-relaxed break-words">
                  {activePreview.submittedContent}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div className="rounded-[12px] bg-white border border-line p-4">
                  <p className="text-xs font-semibold text-ink mb-2">Key Warning Signs</p>
                  <ul className="space-y-2">
                    {activePreview.analysis.indicators.map((ind, i) => (
                      <li key={i} className="text-xs text-muted leading-relaxed">
                        <strong className="text-danger">{ind.title}:</strong> {ind.explanation}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-[12px] bg-white border border-line p-4">
                  <p className="text-xs font-semibold text-ink mb-2">Recommended Next Steps</p>
                  <ul className="space-y-2">
                    {activePreview.analysis.recommendations.slice(0, 3).map((rec, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-muted leading-relaxed">
                        <ShieldCheck className="h-3.5 w-3.5 text-success shrink-0 mt-0.5" />
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setSampleModalOpen(true)}
                  className="text-xs sm:text-sm font-semibold text-brand hover:underline"
                >
                  Open full sample report →
                </button>
                <Link
                  to={
                    activePreview.scanType === 'url'
                      ? '/scanner/url'
                      : activePreview.scanType === 'email'
                      ? '/scanner/email'
                      : '/scanner/message'
                  }
                  className="sl-btn-primary py-2 px-4 text-xs sm:text-sm"
                >
                  Try Live Scanner
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="inline-flex rounded-full bg-brand-light px-3 py-1 text-xs font-semibold text-brand mb-3">
              Common Questions
            </span>
            <h2 className="text-3xl font-bold text-ink tracking-tight">Frequently asked questions</h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="sl-card overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-canvas/50 transition-colors"
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm sm:text-base font-semibold text-ink">{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 text-muted shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-brand' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-4 text-sm text-muted leading-relaxed border-t border-line pt-3">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="pb-20 px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="max-w-5xl mx-auto rounded-[24px] bg-gradient-to-br from-brand to-[#3662C9] p-8 sm:p-12 text-center text-white shadow-elevated relative overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-white/10 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-mint/20 blur-2xl"
          />
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Stay one step ahead of online scams.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-brand-light leading-relaxed">
              Check suspicious messages, links, and job offers with calm, plain-language explanations before taking action.
            </p>
            <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                to="/scanner/message"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-[12px] bg-white px-6 py-3 text-sm font-semibold text-brand shadow-soft hover:bg-brand-light transition-colors"
              >
                Scan Something Now
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/academy"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-[12px] border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
              >
                Explore Safety Academy
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      <SampleScanModal open={sampleModalOpen} onClose={() => setSampleModalOpen(false)} />
    </div>
  );
}
