import { useState, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Link2,
  ShieldCheck,
  Trash2,
  AlertCircle,
  Lock,
  Eye,
} from 'lucide-react';
import { analyzeUrlApi } from '../services/api';
import { useScanHistory } from '../context/ScanHistoryContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import ScanningAnimation from '../components/ScanningAnimation';
import AnalysisReport from '../components/AnalysisReport';
import SampleScanModal from '../components/SampleScanModal';

const EXAMPLE_URLS = [
  'https://hdfc-netbanking.account-verify.support/login',
  'http://198.51.100.42/secure-bank-update/kyc',
  'https://bit.ly/3example-reward',
  'https://www.wikipedia.org/wiki/Phishing',
];

export default function UrlCheckerPage() {
  const { addScan } = useScanHistory();
  const { profile } = useAuth();
  const { toast } = useToast();
  const resultRef = useRef(null);

  const [urlInput, setUrlInput] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState('');
  const [payload, setPayload] = useState(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [sampleModalOpen, setSampleModalOpen] = useState(false);

  const handleAnalyze = async (e) => {
    if (e) e.preventDefault();
    const trimmed = urlInput.trim();
    if (trimmed.length < 4) {
      setError('Please enter a URL to inspect.');
      return;
    }

    setError('');
    setPayload(null);
    setSaved(false);
    setAnalyzing(true);

    try {
      const response = await analyzeUrlApi(trimmed);
      setPayload(response);
      toast.success('URL structural inspection complete.');
      window.setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } catch (err) {
      setError(err.message || 'Could not inspect that URL.');
    } finally {
      setAnalyzing(false);
    }
  };

  const handleSave = async (includeRaw) => {
    if (!payload?.analysis || saved) return;
    setSaving(true);
    try {
      await addScan({
        scanType: 'url',
        analysisResult: payload.analysis,
        saveRawContent: includeRaw,
        rawContent: includeRaw ? urlInput.trim() : '',
      });
      setSaved(true);
      toast.success('URL inspection report saved to history.');
    } catch (err) {
      toast.error(err.message || 'Could not save this report.');
    } finally {
      setSaving(false);
    }
  };

  const handleClear = () => {
    setUrlInput('');
    setError('');
    setPayload(null);
    setSaved(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-mint px-3 py-1 text-xs font-semibold text-success mb-2.5">
            <Link2 className="h-3.5 w-3.5" />
            URL Safety Checker
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight">
            Inspect a Link Safely Before Opening
          </h1>
          <p className="text-sm sm:text-base text-muted mt-1">
            ScamLens AI checks URL structure offline for lookalike tricks, misleading subdomains, shorteners, and IP hosts.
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

      {/* Transparency Note */}
      <div className="rounded-[14px] border border-[#D4E2FF] bg-brand-light/70 px-4 py-3 flex items-start gap-3">
        <Lock className="h-4 w-4 text-brand shrink-0 mt-0.5" />
        <p className="text-xs sm:text-sm text-[#2E4C92] leading-relaxed">
          <strong>Safe offline inspection:</strong> We never visit, open, or send requests to submitted URLs, and we do not claim to check live malware databases, WHOIS records, or website contents.
        </p>
      </div>

      {/* Input Card */}
      <form onSubmit={handleAnalyze} className="sl-card p-5 sm:p-6 space-y-4">
        <div>
          <label htmlFor="url-input" className="sl-label">
            Paste suspicious URL
          </label>
          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              id="url-input"
              type="text"
              inputMode="url"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="e.g. https://example-verify.xyz/login"
              className="sl-input font-mono text-xs sm:text-sm"
            />
            <button
              type="submit"
              disabled={analyzing || urlInput.trim().length < 4}
              className="sl-btn-primary py-3 px-6 shrink-0"
            >
              <ShieldCheck className="h-4 w-4" />
              {analyzing ? 'Analysing…' : 'Analyse URL'}
            </button>
          </div>
        </div>

        <div>
          <p className="text-xs font-medium text-muted mb-2">Example URLs to test:</p>
          <div className="flex flex-wrap gap-2">
            {EXAMPLE_URLS.map((ex) => (
              <button
                key={ex}
                type="button"
                onClick={() => {
                  setUrlInput(ex);
                  setError('');
                }}
                className="rounded-[10px] border border-line bg-canvas px-3 py-1.5 text-[11.5px] font-mono text-muted hover:text-ink hover:bg-secondary transition-colors break-all text-left"
              >
                {ex}
              </button>
            ))}
          </div>
        </div>

        <div className="pt-2 border-t border-line flex justify-end">
          <button
            type="button"
            onClick={handleClear}
            disabled={analyzing || (!urlInput && !payload)}
            className="sl-btn-secondary py-2 px-4 text-xs sm:text-sm"
          >
            <Trash2 className="h-4 w-4" />
            Clear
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
            className="rounded-[16px] border border-[#F7C6C6] bg-[#FEF4F4] p-4 flex items-start gap-3"
          >
            <AlertCircle className="h-5 w-5 text-danger shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-ink">Invalid URL or request error</p>
              <p className="text-xs sm:text-sm text-muted mt-0.5">{error}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Loading / Results */}
      <div ref={resultRef}>
        <AnimatePresence mode="wait">
          {analyzing && <ScanningAnimation key="scanning" label="Inspecting URL structure safely" />}
          {!analyzing && payload?.analysis && (
            <AnalysisReport
              key="report"
              report={payload.analysis}
              analyzedAt={payload.analyzedAt}
              technicalAnalysis={payload.technicalAnalysis}
              aiAvailable={payload.aiAvailable}
              aiStatusMessage={payload.aiStatusMessage}
              onScanAnother={() => {
                setPayload(null);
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
