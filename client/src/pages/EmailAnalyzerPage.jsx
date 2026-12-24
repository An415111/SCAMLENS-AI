import { useState, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  MailSearch,
  Sparkles,
  Trash2,
  AlertCircle,
  CheckCircle2,
  Briefcase,
  Eye,
} from 'lucide-react';
import { analyzeEmailApi } from '../services/api';
import { useScanHistory } from '../context/ScanHistoryContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import ScanningAnimation from '../components/ScanningAnimation';
import AnalysisReport from '../components/AnalysisReport';
import SampleScanModal from '../components/SampleScanModal';

const EXAMPLES = [
  {
    label: 'Paid Internship Offer',
    sender: 'hr.careers.india@gmail.com',
    subject: 'Immediate Selection – Remote Software Intern',
    content:
      'Congratulations! You have been selected directly without an interview for a remote Software Intern role paying ₹45,000/month. Please pay a refundable ₹2,500 laptop registration fee via UPI within 24 hours to confirm your seat.',
  },
  {
    label: 'Work-From-Home Task Offer',
    sender: 'recruiter-team@outlook.com',
    subject: 'Part-time online task opportunity',
    content:
      'Hello! Earn ₹3,000 to ₹5,000 daily working just 2 hours from your phone liking videos and rating hotels. Contact our HR manager on Telegram immediately to activate your account.',
  },
  {
    label: 'Standard Interview Invite',
    sender: 'talent@example-tech.com',
    subject: 'Interview invitation – Frontend Intern',
    content:
      'Hi, thank you for applying to the Frontend Intern role via our careers page. We would like to schedule a 30-minute video interview next Tuesday. Please reply with two time slots that work for you.',
  },
];

const BEFORE_ACCEPT_CHECKLIST = [
  {
    title: 'Confirm the official domain',
    desc: 'Check that the sender’s email domain matches the company’s genuine website rather than a free webmail address.',
  },
  {
    title: 'Never pay upfront fees',
    desc: 'Genuine employers do not ask for registration charges, refundable laptop deposits, or training payments before onboarding.',
  },
  {
    title: 'Verify through careers pages',
    desc: 'Find the role independently on the organization’s official website or contact HR through a published phone number.',
  },
  {
    title: 'Watch for instant-hire pressure',
    desc: 'Be cautious of offers promising high pay with zero interview or tight 24-hour acceptance deadlines.',
  },
  {
    title: 'Protect personal IDs early',
    desc: 'Avoid sending Aadhaar, PAN, bank account, or selfie uploads until you have confirmed the employer is genuine.',
  },
  {
    title: 'Consult your network',
    desc: 'Share suspicious letters with a college placement cell, professor, or trusted professional before replying.',
  },
];

export default function EmailAnalyzerPage() {
  const { addScan } = useScanHistory();
  const { profile } = useAuth();
  const { toast } = useToast();
  const resultRef = useRef(null);

  const [sender, setSender] = useState('');
  const [subject, setSubject] = useState('');
  const [content, setContent] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  const [analyzedAt, setAnalyzedAt] = useState(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [sampleModalOpen, setSampleModalOpen] = useState(false);

  const handleAnalyze = async (e) => {
    if (e) e.preventDefault();
    if (content.trim().length < 10) {
      setError('Please paste an email or job offer of at least 10 characters.');
      return;
    }

    setError('');
    setResult(null);
    setSaved(false);
    setAnalyzing(true);

    try {
      const response = await analyzeEmailApi({
        content: content.trim(),
        sender: sender.trim(),
        subject: subject.trim(),
      });
      setResult(response.analysis);
      setAnalyzedAt(response.analyzedAt);
      toast.success('Email & job offer analysis complete.');
      window.setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } catch (err) {
      setError(err.message || 'Unable to analyze this email right now.');
    } finally {
      setAnalyzing(false);
    }
  };

  const handleSave = async (includeRaw) => {
    if (!result || saved) return;
    setSaving(true);
    try {
      const rawCombined = [
        sender ? `From: ${sender}` : '',
        subject ? `Subject: ${subject}` : '',
        content,
      ]
        .filter(Boolean)
        .join('\n');

      await addScan({
        scanType: 'email',
        analysisResult: result,
        saveRawContent: includeRaw,
        rawContent: includeRaw ? rawCombined : '',
      });
      setSaved(true);
      toast.success('Report saved to your scan history.');
    } catch (err) {
      toast.error(err.message || 'Could not save report.');
    } finally {
      setSaving(false);
    }
  };

  const handleClear = () => {
    setSender('');
    setSubject('');
    setContent('');
    setError('');
    setResult(null);
    setSaved(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF5E7] px-3 py-1 text-xs font-semibold text-[#B8721D] mb-2.5">
            <MailSearch className="h-3.5 w-3.5" />
            Email &amp; Job Offer Analyzer
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight">
            Check Recruitment Emails &amp; Offers
          </h1>
          <p className="text-sm sm:text-base text-muted mt-1">
            Built for students and job seekers to spot upfront fees, fake hiring steps, and impersonation red flags.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setSampleModalOpen(true)}
          className="sl-btn-secondary py-2 px-3.5 text-xs sm:text-sm self-start sm:self-auto"
        >
          <Eye className="h-4 w-4" />
          Try Sample Preview
        </button>
      </div>

      {/* Form Card */}
      <form onSubmit={handleAnalyze} className="sl-card p-5 sm:p-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="email-sender" className="sl-label">
              Sender email or contact <span className="text-muted font-normal">(optional)</span>
            </label>
            <input
              id="email-sender"
              type="text"
              value={sender}
              onChange={(e) => setSender(e.target.value)}
              placeholder="e.g. hr.company@gmail.com"
              className="sl-input"
            />
          </div>
          <div>
            <label htmlFor="email-subject" className="sl-label">
              Email subject <span className="text-muted font-normal">(optional)</span>
            </label>
            <input
              id="email-subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g. Internship Offer Letter"
              className="sl-input"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label htmlFor="email-content" className="text-sm font-medium text-ink">
              Email body, offer letter, or job advertisement
            </label>
            <span className="text-xs text-muted tabular-nums">{content.length} / 8000</span>
          </div>
          <textarea
            id="email-content"
            rows={7}
            maxLength={8000}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Paste the recruitment email, internship offer, interview invitation, or work-from-home message here…"
            className="sl-textarea min-h-[160px]"
          />
        </div>

        <div>
          <p className="text-xs font-medium text-muted mb-2">Try an example:</p>
          <div className="flex flex-wrap gap-2">
            {EXAMPLES.map((ex) => (
              <button
                key={ex.label}
                type="button"
                onClick={() => {
                  setSender(ex.sender);
                  setSubject(ex.subject);
                  setContent(ex.content);
                  setError('');
                }}
                className="rounded-[10px] border border-line bg-canvas px-3.5 py-1.5 text-xs font-medium text-ink hover:bg-secondary transition-colors"
              >
                {ex.label}
              </button>
            ))}
          </div>
        </div>

        <div className="pt-3 border-t border-line flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={handleClear}
            disabled={analyzing || (!content && !sender && !subject && !result)}
            className="sl-btn-secondary py-2.5 px-4"
          >
            <Trash2 className="h-4 w-4" />
            Clear
          </button>
          <button
            type="submit"
            disabled={analyzing || content.trim().length < 10}
            className="sl-btn-primary py-2.5 px-5"
          >
            <Sparkles className="h-4 w-4" />
            {analyzing ? 'Analysing…' : 'Analyse Email / Offer'}
          </button>
        </div>
      </form>

      {/* Error */}
      <AnimatePresence>
        {error && !analyzing && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="rounded-[16px] border border-[#F7C6C6] bg-[#FEF4F4] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-danger shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-ink">Analysis unavailable</p>
                <p className="text-xs sm:text-sm text-muted mt-1">{error}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSampleModalOpen(true)}
              className="sl-btn-secondary py-2 px-3.5 text-xs shrink-0"
            >
              View Sample Preview
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Loading / Report */}
      <div ref={resultRef}>
        <AnimatePresence mode="wait">
          {analyzing && <ScanningAnimation key="scanning" label="Reviewing email & recruitment signals" />}
          {!analyzing && result && (
            <AnalysisReport
              key="report"
              report={result}
              analyzedAt={analyzedAt}
              onScanAnother={() => {
                setResult(null);
                setSaved(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onSaveToHistory={handleSave}
              saving={saving}
              saved={saved}
              defaultSaveRawContent={Boolean(profile?.save_raw_content_default)}
            />
          )}
        </AnimatePresence>
      </div>

      {/* Dedicated Section: Before You Accept an Offer */}
      <section className="sl-card p-5 sm:p-7">
        <div className="flex items-center gap-3 mb-5">
          <span className="h-10 w-10 rounded-[12px] bg-brand-light text-brand flex items-center justify-center shrink-0">
            <Briefcase className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-lg font-bold text-ink">Before You Accept an Offer</h2>
            <p className="text-xs sm:text-sm text-muted">
              Practical verification habits every student and job seeker should follow.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {BEFORE_ACCEPT_CHECKLIST.map((item) => (
            <div key={item.title} className="rounded-[14px] bg-canvas border border-line p-4">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-semibold text-ink">{item.title}</h3>
                  <p className="text-xs text-muted mt-1 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <SampleScanModal open={sampleModalOpen} onClose={() => setSampleModalOpen(false)} />
    </div>
  );
}
