import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, X } from 'lucide-react';

export default function ConfirmModal({
  open,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  destructive = true,
  loading = false,
  onConfirm,
  onCancel,
}) {
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCancel}
            className="absolute inset-0 bg-[#20242C]/35 backdrop-blur-[2px]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="relative z-10 w-full max-w-md sl-card p-6 shadow-elevated"
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirm-modal-title"
          >
            <button
              type="button"
              onClick={onCancel}
              className="absolute top-4 right-4 text-muted hover:text-ink rounded-lg p-1"
              aria-label="Close modal"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="flex items-start gap-3.5">
              <div
                className={`h-10 w-10 rounded-[12px] flex items-center justify-center shrink-0 ${
                  destructive ? 'bg-[#FEECEC] text-danger' : 'bg-brand-light text-brand'
                }`}
              >
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <h3 id="confirm-modal-title" className="text-base font-semibold text-ink">
                  {title}
                </h3>
                <p className="text-sm text-muted mt-1.5 leading-relaxed">{description}</p>
              </div>
            </div>
            <div className="flex items-center justify-end gap-2.5 mt-6">
              <button type="button" onClick={onCancel} className="sl-btn-secondary py-2 px-4">
                {cancelLabel}
              </button>
              <button
                type="button"
                disabled={loading}
                onClick={onConfirm}
                className={
                  destructive
                    ? 'inline-flex items-center justify-center gap-2 rounded-[12px] bg-danger px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#CA4242] disabled:opacity-50'
                    : 'sl-btn-primary py-2 px-4'
                }
              >
                {loading ? 'Please wait…' : confirmLabel}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
