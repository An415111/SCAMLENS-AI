import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, AlertCircle, AlertTriangle, Info, X } from 'lucide-react';
import { useToast } from '../context/ToastContext';

const ICONS = {
  success: { icon: CheckCircle2, className: 'text-success bg-mint' },
  error: { icon: AlertCircle, className: 'text-danger bg-[#FEECEC]' },
  warning: { icon: AlertTriangle, className: 'text-warning bg-[#FEF5E7]' },
  info: { icon: Info, className: 'text-brand bg-brand-light' },
};

export default function ToastContainer() {
  const { toasts, removeToast } = useToast();

  return (
    <div
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 w-[calc(100vw-2.5rem)] max-w-sm pointer-events-none"
      aria-live="polite"
      aria-atomic="true"
    >
      <AnimatePresence mode="popLayout">
        {toasts.map((item) => {
          const meta = ICONS[item.type] || ICONS.info;
          const Icon = meta.icon;
          return (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 24, scale: 0.96 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="pointer-events-auto sl-card p-3.5 shadow-elevated flex items-start gap-3"
            >
              <span
                className={`h-8 w-8 rounded-[10px] flex items-center justify-center shrink-0 ${meta.className}`}
              >
                <Icon className="h-4 w-4" />
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-ink leading-tight">{item.title}</p>
                {item.message && (
                  <p className="text-xs text-muted mt-1 leading-relaxed">{item.message}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => removeToast(item.id)}
                className="text-muted hover:text-ink rounded-lg p-1 transition-colors"
                aria-label="Dismiss notification"
              >
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
