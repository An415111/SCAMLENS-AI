import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  CheckCircle2,
  Copy,
  Check,
  Download,
  BookmarkPlus,
  RotateCcw,
  ShieldAlert,
  Info,
  HelpCircle,
  Lock,
  Globe,
  ClipboardCheck,
} from 'lucide-react';
import RiskBadge from './RiskBadge';
import RiskScoreGauge from './RiskScoreGauge';
import InfoTooltip from './InfoTooltip';
import { formatDateTime, formatReportAsText, getRiskMeta, getScanTypeLabel } from '../utils/formatters';
import { downloadReportAsPdf } from '../utils/pdfExport';
import { useToast } from '../context/ToastContext';

export default function AnalysisReport({
  report,
  analyzedAt,
  technicalAnalysis = null,
  isSamplePreview = false,
  aiAvailable = true,
  aiStatusMessage = '',
  onScanAnother,
  onSaveToHistory,
  saving = false,
  saved = false,
  defaultSaveRawContent = false,
}) {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);
  const [saveRawOptIn, setSaveRawOptIn] = useState(defaultSaveRawContent);

  if (!report) return null;

  const riskMeta = getRiskMeta(report.riskLevel);
  const indicators = Array.isArray(report.indicators) ? report.indicators : [];
  const positiveIndicators = Array.isArray(report.positiveIndicators) ? report.positiveIndicators : [];
  const recommendations = Array.isArray(report.recommendations) ? report.recommendations : [];
  const recruiterQuestions = Array.isArray(report.recruiterQuestions) ? report.recruiterQuestions : [];
  const verificationChecklist = Array.isArray(report.offerVerificationChecklist)
    ? report.offerVerificationChecklist
    : [];

  const handleCopy = async () => {
    try {
      const text = formatReportAsText(report, analyzedAt, technicalAnalysis);
      await navigator.clipboard.writeText(text);
      setCopied(true);
      toast.success('Analysis report copied to your clipboard.');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Could not copy automatically. Please select and copy the text.');
    }
  };

  const handleDownloadPdf = () => {
    try {
      downloadReportAsPdf(report, analyzedAt, technicalAnalysis);
      toast.success('PDF report downloaded.');
    } catch {
      toast.error('Could not generate the PDF report.');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="space-y-5"
    >
      {/* Sample Preview Banner */}
      {isSamplePreview && (
        <div className="rounded-[14px] border border-[#C9DCFF] bg-brand-light px-4 py-3 flex items-start gap-3">
          <Info className="h-4 w-4 text-brand shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-[#2E4C92] leading-relaxed">
            <span className="font-semibold">Sample Preview Mode:</span> This is an illustrative example report to show how ScamLens AI presents findings — not a live AI scan result.
          </p>
        </div>
      )}

      {/* Partial AI Availability Banner (URL deterministic fallback) */}
      {!isSamplePreview && !aiAvailable && aiStatusMessage && (
        <div className="rounded-[14px] border border-[#F5DFB8] bg-[#FEF5E7] px-4 py-3 flex items-start gap-3">
          <AlertTriangle className="h-4 w-4 text-warning shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-[#8B5614] leading-relaxed">{aiStatusMessage}</p>
        </div>
      )}

      {/* Overview Card */}
      <div className="sl-card p-5 sm:p-7">
        <div className="flex flex-col md:flex-row md:items-center gap-6">
          <div className="flex justify-center md:justify-start shrink-0">
            <RiskScoreGauge score={report.riskScore} level={report.riskLevel} size={146} />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <RiskBadge level={report.riskLevel} size="lg" animate />
              <span className="inline-flex items-center rounded-full bg-secondary px-3 py-1 text-xs font-medium text-muted">
                {getScanTypeLabel(report.scanType)}
              </span>
              {analyzedAt && (
                <span className="text-xs text-muted">{formatDateTime(analyzedAt)}</span>
              )}
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-ink mt-3 leading-snug">
              {report.summary}
            </h3>

            {/* Animated Risk Bar */}
            <div className="mt-4">
              <div className="flex items-center justify-between text-xs text-muted mb-1.5">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  Heuristic Risk Meter
                  <InfoTooltip text="This 0–100 score is an AI-generated heuristic indicator based on detected patterns—not a verified probability of fraud." />
                </span>
                <span className="font-semibold text-ink tabular-nums">{report.riskScore} / 100</span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-secondary overflow-hidden">
                <motion.div
                  className={`h-full rounded-full ${riskMeta.barClass}`}
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.max(2, Math.min(100, Number(report.riskScore) || 0))}%` }}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
              <p className="text-[11.5px] text-muted mt-1.5">
                This score is a heuristic assessment, not a verified probability of fraud or guarantee of safety.
              </p>
            </div>
          </div>
        </div>

        {/* Action Toolbar */}
        <div className="mt-6 pt-5 border-t border-line flex flex-wrap items-center gap-2.5 justify-between">
          <div className="flex flex-wrap items-center gap-2.5">
            {onScanAnother && (
              <button type="button" onClick={onScanAnother} className="sl-btn-secondary py-2 px-3.5 text-xs sm:text-sm">
                <RotateCcw className="h-4 w-4" />
                Scan Another
              </button>
            )}
            <button type="button" onClick={handleCopy} className="sl-btn-secondary py-2 px-3.5 text-xs sm:text-sm">
              {copied ? <Check className="h-4 w-4 text-success" /> : <Copy className="h-4 w-4" />}
              {copied ? 'Copied' : 'Copy Report'}
            </button>
            <button type="button" onClick={handleDownloadPdf} className="sl-btn-secondary py-2 px-3.5 text-xs sm:text-sm">
              <Download className="h-4 w-4" />
              Download PDF
            </button>
          </div>

          {onSaveToHistory && !isSamplePreview && (
            <div className="flex flex-wrap items-center gap-3">
              {!saved && (
                <label className="inline-flex items-center gap-2 text-xs text-muted cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={saveRawOptIn}
                    onChange={(e) => setSaveRawOptIn(e.target.checked)}
                    className="h-3.5 w-3.5 rounded border-[#C8CFD9] text-brand focus:ring-brand"
                  />
                  Include raw text (opt-in)
                </label>
              )}
              <button
                type="button"
                disabled={saving || saved}
                onClick={() => onSaveToHistory(saveRawOptIn)}
                className={saved ? 'sl-btn-subtle py-2 px-3.5 text-xs sm:text-sm cursor-default' : 'sl-btn-primary py-2 px-4 text-xs sm:text-sm'}
              >
                {saved ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 text-success" />
                    Saved to History
                  </>
                ) : (
                  <>
                    <BookmarkPlus className="h-4 w-4" />
                    {saving ? 'Saving…' : 'Save to History'}
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Extracted URL Technical Observations (URL Checker only) */}
      {technicalAnalysis?.parsedInfo && (
        <div className="sl-card p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3 flex-wrap mb-4">
            <div className="flex items-center gap-2.5">
              <span className="h-8 w-8 rounded-[10px] bg-brand-light text-brand flex items-center justify-center">
                <Globe className="h-4 w-4" />
              </span>
              <div>
                <h4 className="text-sm font-semibold text-ink">
                  Technical URL Observations (Deterministic Offline Checks)
                </h4>
                <p className="text-xs text-muted">
                  Extracted purely from the URL text — the website was never visited.
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1 text-[11px] font-medium text-muted">
              <Lock className="h-3 w-3" />
              No External Fetch
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
            {[
              { label: 'Registered Domain', value: technicalAnalysis.parsedInfo.registeredDomain },
              { label: 'Protocol', value: technicalAnalysis.parsedInfo.protocol },
              { label: 'Subdomains', value: technicalAnalysis.parsedInfo.subdomains },
              { label: 'Top-Level Domain', value: technicalAnalysis.parsedInfo.tld },
              { label: 'URL Length', value: `${technicalAnalysis.parsedInfo.totalLength} chars` },
              { label: 'Shortened Link', value: technicalAnalysis.parsedInfo.isShortened ? 'Yes' : 'No' },
              { label: 'IP-Based Host', value: technicalAnalysis.parsedInfo.isIpBased ? 'Yes' : 'No' },
              { label: 'Punycode (xn--)', value: technicalAnalysis.parsedInfo.hasPunycode ? 'Detected' : 'None' },
            ].map((item) => (
              <div key={item.label} className="rounded-[12px] bg-canvas border border-line p-3">
                <p className="text-[11px] font-medium text-muted">{item.label}</p>
                <p className="text-xs sm:text-sm font-semibold text-ink mt-1 break-all">
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          {technicalAnalysis.technicalChecks?.length > 0 && (
            <div className="space-y-2">
              {technicalAnalysis.technicalChecks.map((check) => (
                <div
                  key={check.id}
                  className={`rounded-[12px] border px-3.5 py-2.5 flex items-start gap-2.5 ${
                    check.status === 'pass'
                      ? 'bg-[#F4FBF8] border-[#CDEEDF]'
                      : 'bg-[#FEF9F3] border-[#F6E4CC]'
                  }`}
                >
                  {check.status === 'pass' ? (
                    <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="h-4 w-4 text-warning shrink-0 mt-0.5" />
                  )}
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-semibold text-ink">
                      {check.label}
                      {check.evidence && (
                        <code className="ml-2 rounded bg-white border border-line px-1.5 py-0.5 text-[11px] font-medium text-ink">
                          {check.evidence}
                        </code>
                      )}
                    </p>
                    <p className="text-xs text-muted mt-0.5 leading-relaxed">{check.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Suspicious Indicators */}
      <div className="sl-card p-5 sm:p-6">
        <div className="flex items-center gap-2.5 mb-4">
          <span className="h-8 w-8 rounded-[10px] bg-[#FEF0F0] text-danger flex items-center justify-center">
            <ShieldAlert className="h-4 w-4" />
          </span>
          <div>
            <h4 className="text-sm font-semibold text-ink">
              Suspicious Indicators ({indicators.length})
            </h4>
            <p className="text-xs text-muted">
              Specific warning signs identified in the submitted content
            </p>
          </div>
        </div>

        {indicators.length === 0 ? (
          <div className="rounded-[12px] bg-canvas border border-line p-4 text-sm text-muted leading-relaxed">
            No clear warning indicators were detected in this submission. Keep in mind that absence of warning signs does <span className="font-semibold text-ink">not</span> guarantee the message, sender, or link is safe.
          </div>
        ) : (
          <div className="space-y-3">
            {indicators.map((ind, idx) => {
              const sevMeta = getRiskMeta(ind.severity || 'medium');
              return (
                <motion.div
                  key={`${ind.title}-${idx}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: idx * 0.06 }}
                  className="rounded-[14px] border border-line bg-canvas/60 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h5 className="text-sm font-semibold text-ink">{ind.title}</h5>
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${sevMeta.bgClass} ${sevMeta.textClass} ${sevMeta.borderClass}`}
                    >
                      {sevMeta.shortLabel} concern
                    </span>
                  </div>

                  {ind.evidence && (
                    <div className="mt-2.5 rounded-[10px] bg-white border border-line px-3 py-2">
                      <span className="text-[11px] font-medium text-muted uppercase tracking-wide">
                        Detected phrase
                      </span>
                      <p className="text-xs sm:text-sm font-medium text-[#B83B3B] mt-0.5 break-words">
                        “{ind.evidence}”
                      </p>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3 text-xs leading-relaxed">
                    <div>
                      <span className="font-semibold text-ink">Why it matters: </span>
                      <span className="text-muted">{ind.whyItMatters || ind.explanation}</span>
                    </div>
                    {ind.watchOutFor && (
                      <div>
                        <span className="font-semibold text-ink">What to be careful about: </span>
                        <span className="text-muted">{ind.watchOutFor}</span>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Positive Indicators + Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="sl-card p-5 sm:p-6">
          <div className="flex items-center gap-2.5 mb-3">
            <span className="h-8 w-8 rounded-[10px] bg-mint text-success flex items-center justify-center">
              <CheckCircle2 className="h-4 w-4" />
            </span>
            <h4 className="text-sm font-semibold text-ink">Reassuring Signs</h4>
          </div>
          {positiveIndicators.length > 0 ? (
            <ul className="space-y-2.5">
              {positiveIndicators.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-ink/90 leading-relaxed">
                  <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted leading-relaxed">
              No strong reassuring indicators were highlighted in this submission.
            </p>
          )}
          <p className="text-[11.5px] text-muted mt-4 pt-3 border-t border-line">
            Reassuring signs alone are never proof that a sender or offer is legitimate.
          </p>
        </div>

        <div className="sl-card p-5 sm:p-6">
          <div className="flex items-center gap-2.5 mb-3">
            <span className="h-8 w-8 rounded-[10px] bg-brand-light text-brand flex items-center justify-center">
              <ClipboardCheck className="h-4 w-4" />
            </span>
            <h4 className="text-sm font-semibold text-ink">Recommended Actions</h4>
          </div>
          <ul className="space-y-2.5">
            {recommendations.map((rec, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm text-ink/90 leading-relaxed">
                <span className="h-5 w-5 rounded-full bg-brand-light text-brand text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span>{rec}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Email / Job Offer Recruiter Questions */}
      {recruiterQuestions.length > 0 && (
        <div className="sl-card p-5 sm:p-6">
          <div className="flex items-center gap-2.5 mb-3">
            <span className="h-8 w-8 rounded-[10px] bg-brand-light text-brand flex items-center justify-center">
              <HelpCircle className="h-4 w-4" />
            </span>
            <div>
              <h4 className="text-sm font-semibold text-ink">Questions to Ask the Recruiter</h4>
              <p className="text-xs text-muted">
                Polite, practical questions that help reveal whether an offer is genuine
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {recruiterQuestions.map((q, i) => (
              <div key={i} className="rounded-[12px] bg-canvas border border-line p-3.5 text-sm text-ink leading-relaxed">
                “{q}”
              </div>
            ))}
          </div>
          {verificationChecklist.length > 0 && (
            <div className="mt-4 pt-4 border-t border-line">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted mb-2">
                Verification Checklist
              </p>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {verificationChecklist.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-muted">
                    <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Detailed AI Explanation */}
      {report.explanation && (
        <div className="sl-card p-5 sm:p-6">
          <h4 className="text-sm font-semibold text-ink mb-2">Detailed Plain-Language Explanation</h4>
          <p className="text-sm text-muted leading-relaxed">{report.explanation}</p>
        </div>
      )}

      {/* Disclaimer */}
      <div className="rounded-[14px] bg-secondary/80 border border-line px-4 py-3 text-xs text-muted leading-relaxed">
        <strong className="text-ink">Disclaimer:</strong>{' '}
        {report.disclaimer ||
          'ScamLens AI provides AI-generated heuristic guidance and does not guarantee fraud detection or certify any message, sender, or website as safe. Always verify important communications independently.'}
      </div>
    </motion.div>
  );
}
