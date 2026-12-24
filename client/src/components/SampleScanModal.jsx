import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Eye } from 'lucide-react';
import { SAMPLE_SCANS } from '../data/sampleScans';
import AnalysisReport from './AnalysisReport';

export default function SampleScanModal({ open, onClose }) {
  const [selectedId, setSelectedId] = useState(SAMPLE_SCANS[0].id);
  const activeSample = SAMPLE_SCANS.find((s) => s.id === selectedId) || SAMPLE_SCANS[0];

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#20242C]/40 backdrop-blur-[2px]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="relative z-10 w-full max-w-4xl max-h-[90vh] flex flex-col bg-canvas border border-line rounded-[20px] shadow-elevated overflow-hidden"
            role="dialog"
            aria-modal="true"
            aria-labelledby="sample-scan-title"
          >
            <div className="bg-white border-b border-line px-5 sm:px-6 py-4 flex items-center justify-between gap-4 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="h-9 w-9 rounded-[10px] bg-brand-light text-brand flex items-center justify-center shrink-0">
                  <Eye className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <h2 id="sample-scan-title" className="text-base font-bold text-ink truncate">
                    Try a Sample Scan Preview
                  </h2>
                  <p className="text-xs text-muted truncate">
                    Illustrative example reports showing how ScamLens AI explains potential threats
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="h-9 w-9 rounded-[10px] border border-line bg-white flex items-center justify-center text-muted hover:text-ink hover:bg-secondary shrink-0"
                aria-label="Close sample modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="bg-white border-b border-line px-5 sm:px-6 py-3 flex gap-2 overflow-x-auto shrink-0">
              {SAMPLE_SCANS.map((sample) => (
                <button
                  key={sample.id}
                  type="button"
                  onClick={() => setSelectedId(sample.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors border ${
                    selectedId === sample.id
                      ? 'bg-brand text-white border-brand'
                      : 'bg-canvas text-muted border-line hover:text-ink hover:bg-secondary'
                  }`}
                >
                  {sample.label}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
              <div className="rounded-[14px] bg-white border border-line p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted mb-1">
                  Example Submitted Content
                </p>
                <p className="text-sm text-ink leading-relaxed break-words">
                  {activeSample.submittedContent}
                </p>
              </div>

              <AnalysisReport
                report={activeSample.analysis}
                technicalAnalysis={activeSample.technicalAnalysis || null}
                isSamplePreview
              />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
