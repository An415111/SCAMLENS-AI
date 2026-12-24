import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, FileSearch, AlertTriangle, FileText, Loader2 } from 'lucide-react';

const STAGES = [
  { icon: FileSearch, label: 'Reading submitted content…' },
  { icon: AlertTriangle, label: 'Identifying suspicious patterns…' },
  { icon: ShieldCheck, label: 'Evaluating potential risk indicators…' },
  { icon: FileText, label: 'Preparing the analysis report…' },
];

export default function ScanningAnimation({ label = 'Analyzing with ScamLens AI' }) {
  const [stageIndex, setStageIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setStageIndex((prev) => (prev + 1) % STAGES.length);
    }, 1500);
    return () => window.clearInterval(timer);
  }, []);

  const current = STAGES[stageIndex];
  const StageIcon = current.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25 }}
      className="sl-card p-6 sm:p-8 relative overflow-hidden"
    >
      {/* Subtle animated scanning line */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 h-16 bg-gradient-to-b from-transparent via-brand/10 to-transparent"
        initial={{ top: '-20%' }}
        animate={{ top: '110%' }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative z-10 flex flex-col items-center text-center max-w-md mx-auto">
        <div className="relative h-16 w-16 rounded-2xl bg-brand-light border border-[#D4E2FF] flex items-center justify-center text-brand mb-5">
          <StageIcon className="h-7 w-7" />
          <motion.span
            aria-hidden="true"
            className="absolute -inset-1.5 rounded-[20px] border border-brand/30"
            animate={{ scale: [1, 1.08, 1], opacity: [0.6, 0.2, 0.6] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>

        <h3 className="text-base font-semibold text-ink flex items-center gap-2">
          <Loader2 className="h-4 w-4 animate-spin text-brand" />
          {label}
        </h3>

        <div className="h-7 mt-2 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={stageIndex}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="text-sm text-muted"
            >
              {current.label}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Indeterminate progress bar reflecting active server request */}
        <div className="w-full h-1.5 rounded-full bg-secondary overflow-hidden mt-5">
          <motion.div
            className="h-full w-2/5 rounded-full bg-brand"
            animate={{ x: ['-100%', '280%'] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>

        <div className="grid grid-cols-4 gap-2 w-full mt-5">
          {STAGES.map((stage, idx) => (
            <div key={stage.label} className="flex flex-col items-center gap-1.5">
              <span
                className={`h-1.5 w-full rounded-full transition-colors duration-300 ${
                  idx <= stageIndex ? 'bg-brand' : 'bg-secondary'
                }`}
              />
            </div>
          ))}
        </div>

        <p className="text-[11.5px] text-muted mt-4">
          Waiting for live backend response — this report will appear automatically when analysis completes.
        </p>
      </div>
    </motion.div>
  );
}
