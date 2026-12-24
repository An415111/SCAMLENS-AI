import { motion } from 'framer-motion';
import { Shield, Lock, Eye, AlertTriangle, Mail, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function PrivacyAboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-light px-3 py-1 text-xs font-semibold text-brand mb-3">
          <Shield className="h-3.5 w-3.5" />
          About &amp; Transparency
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-ink tracking-tight">
          Built for clarity, privacy, and everyday safety.
        </h1>
        <p className="text-base text-muted mt-3 leading-relaxed">
          ScamLens AI was designed for the Embarko Student Challenge to make digital threat awareness accessible to students, working professionals, parents, senior citizens, and online shoppers—without technical jargon.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          {
            icon: Lock,
            title: 'Privacy by Default',
            desc: 'Raw message content is never stored automatically. You choose explicitly whether to include raw text when saving a report.',
          },
          {
            icon: Eye,
            title: 'Offline URL Inspection',
            desc: 'Our URL checker parses structure locally on the server and never visits or fetches suspicious websites.',
          },
          {
            icon: Globe,
            title: 'Multilingual Guidance',
            desc: 'ScamLens Assistant communicates clearly in English, Hindi, and Marathi for broader digital safety access.',
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.title} className="sl-card p-5">
              <span className="h-10 w-10 rounded-[12px] bg-brand-light text-brand flex items-center justify-center mb-3">
                <Icon className="h-5 w-5" />
              </span>
              <h2 className="text-sm font-semibold text-ink">{card.title}</h2>
              <p className="text-xs text-muted mt-1.5 leading-relaxed">{card.desc}</p>
            </div>
          );
        })}
      </div>

      <section id="privacy" className="sl-card p-6 sm:p-8 space-y-4 scroll-mt-24">
        <h2 className="text-xl font-bold text-ink">Privacy Policy Summary</h2>
        <ul className="space-y-3 text-sm text-muted leading-relaxed">
          <li>
            <strong className="text-ink">What happens when you scan:</strong> Submitted text is sent to our backend API to perform analysis (and to Google Gemini when configured). We validate inputs, enforce request size limits, and never ask for passwords, OTPs, or payment details.
          </li>
          <li>
            <strong className="text-ink">What gets saved in Scan History:</strong> By default, only the scan type, timestamp, heuristic risk level, score, summary, and structured analysis report are saved. Raw text is stored only if you explicitly enable the opt-in checkbox.
          </li>
          <li>
            <strong className="text-ink">Access control:</strong> Authenticated users’ profiles and scan history are protected in Supabase PostgreSQL using Row Level Security (RLS), restricting access strictly to the record owner.
          </li>
          <li>
            <strong className="text-ink">Your control:</strong> You may delete individual records, clear your entire scan history, or purge your stored account data at any time from Settings.
          </li>
        </ul>
      </section>

      <section id="terms" className="sl-card p-6 sm:p-8 space-y-4 scroll-mt-24">
        <div className="flex items-center gap-2.5">
          <AlertTriangle className="h-5 w-5 text-warning" />
          <h2 className="text-xl font-bold text-ink">Terms of Use &amp; Limitations</h2>
        </div>
        <p className="text-sm text-muted leading-relaxed">
          ScamLens AI provides AI-generated heuristic guidance to help users recognize potential digital threats. It does <strong className="text-ink">not</strong> guarantee fraud detection, certify any message, sender, or website as safe, or provide legal, financial, or law-enforcement advice.
        </p>
        <p className="text-sm text-muted leading-relaxed">
          If you suspect or experience online financial fraud in India, promptly contact your bank through its official mobile app or published helpline and report the incident through official government cybercrime reporting channels.
        </p>
      </section>

      <section id="contact" className="sl-card p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 scroll-mt-24">
        <div className="flex items-start gap-3">
          <span className="h-10 w-10 rounded-[12px] bg-mint text-success flex items-center justify-center shrink-0">
            <Mail className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-base font-bold text-ink">Contact &amp; Project Info</h2>
            <p className="text-sm text-muted mt-1 leading-relaxed">
              ScamLens AI is a student-built digital safety application created for the Embarko Student Challenge.
            </p>
          </div>
        </div>
        <Link to="/scanner/message" className="sl-btn-primary shrink-0">
          Open Scanner
        </Link>
      </section>
    </div>
  );
}
