import { useState, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  MessageSquareWarning,
  Sparkles,
  Trash2,
  AlertCircle,
  Eye,
  Lock,
} from 'lucide-react';
import { analyzeMessageApi } from '../services/api';
import { useScanHistory } from '../context/ScanHistoryContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import ScanningAnimation from '../components/ScanningAnimation';
import AnalysisReport from '../components/AnalysisReport';
import SampleScanModal from '../components/SampleScanModal';

const EXAMPLES = [
  'Congratulations! You won ₹50,000. Click this link immediately to claim your reward.',
  'Your bank account will be blocked today. Verify your details using this link.',
  'Your interview has been scheduled. Please confirm your availability.',
  'You have received a package. Pay the delivery fee through this link.',
];

const MAX_CHARS = 5000;

export default function MessageScannerPage() {
  const { addScan } = useScanHistory();
  const { profile } = useAuth();
  const { toast } = useToast();
  const resultRef = useRef(null);

  const [message, setMessage] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  const [analyzedAt, setAnalyzedAt] = useState(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [sampleModalOpen, setSampleModalOpen] = useState(false);

  const handleAnalyze = async (e) => {
    if (e) e.preventDefault();
    const trimmed = message.trim();
    if (trimmed.length < 5) {
      setError('Please paste a message of at least 5 characters to analyze.');
      return;
    }

    setError('');
    setResult(null);
    setSaved(false);
    setAnalyzing(true);

    try {
      const response = await analyzeMessageApi(trimmed);
      setResult(response.analysis);
      setAnalyzedAt(response.analyzedAt);
      toast.success('Message analysis complete.');
      window.setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } catch (err) {
      setError(err.message || 'Unable to analyze this message right now.');
    } finally {
      setAnalyzing(false);
    }
  };

  const handleSave = async (includeRaw) => {
    if (!result || saved) return;
    setSaving(true);
    try {
      await addScan({
        scanType: 'message',
        analysisResult: result,
        saveRawContent: includeRaw,
        rawContent: includeRaw ? message.trim() : '',
      });
      setSaved(true);
      toast.success(
        includeRaw
          ? 'Report and message saved to your history.'
          : 'Report summary saved (raw message was not stored).'
      );
    } catch (err) {
      toast.error(err.message || 'Could not save this report.');
    } finally {
      setSaving(false);
    }
  };

  const handleClear = () => {
    setMessage('');
    setError('');
    setResult(null);
    setSaved(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-light px-3 py-1 text-xs font-semibold text-brand mb-2.5">
            <MessageSquareWarning className="h-3.5 w-3.5" />
            AI Message Scanner
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight">
            Is This Message Safe?
          </h1>
          <p className="text-sm sm:text-base text-muted mt-1">
            Paste a suspicious message and let our AI identify potential warning signs.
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

      {/* Input Card */}
      <form onSubmit={handleAnalyze} className="sl-card p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <label htmlFor="message-input" className="text-sm font-semibold text-ink">
            Message text
          </label>
          <span className="text-xs text-muted tabular-nums">
            {message.length} / {MAX_CHARS}
          </span>
        </div>

        <textarea
          id="message-input"
          rows={6}
          maxLength={MAX_CHARS}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Paste an SMS, WhatsApp forward, payment request, or suspicious chat message here…"
          className="sl-textarea min-h-[150px]"
        />

        {/* Example Pills */}
        <div>
          <p className="text-xs font-medium text-muted mb-2">Try an example message:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {EXAMPLES.map((example, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setMessage(example);
                  setError('');
                }}
                className="text-left rounded-[11px] border border-line bg-canvas/70 px-3 py-2 text-xs text-muted hover:text-ink hover:bg-secondary/80 hover:border-[#D4DCE7] transition-colors line-clamp-2"
              >
                “{example}”
              </button>
            ))}
          </div>
        </div>

        <div className="pt-3 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs text-muted">
            <Lock className="h-3.5 w-3.5 text-success shrink-0" />
            Raw message text is never saved unless you opt in.
          </span>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleClear}
              disabled={analyzing || (!message && !result)}
              className="sl-btn-secondary py-2.5 px-4"
            >
              <Trash2 className="h-4 w-4" />
              Clear
            </button>
            <button
              type="submit"
              disabled={analyzing || message.trim().length < 5}
              className="sl-btn-primary py-2.5 px-5"
            >
              <Sparkles className="h-4 w-4" />
              {analyzing ? 'Analysing…' : 'Analyse Message'}
            </button>
          </div>
        </div>
      </form>

      {/* Error State */}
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
                <p className="text-xs sm:text-sm text-muted mt-1 leading-relaxed">{error}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSampleModalOpen(true)}
              className="sl-btn-secondary py-2 px-3.5 text-xs shrink-0 self-start sm:self-center"
            >
              View Sample Preview
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Loading / Results */}
      <div ref={resultRef}>
        <AnimatePresence mode="wait">
          {analyzing && <ScanningAnimation key="scanning" label="Analysing message with Gemini AI" />}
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

      <SampleScanModal open={sampleModalOpen} onClose={() => setSampleModalOpen(false)} />
    </div>
  );
}
