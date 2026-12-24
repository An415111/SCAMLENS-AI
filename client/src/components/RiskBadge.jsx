import { motion } from 'framer-motion';
import { getRiskMeta } from '../utils/formatters';

export default function RiskBadge({ level, size = 'md', showDot = true, animate = false }) {
  const meta = getRiskMeta(level);
  const sizeClass =
    size === 'sm'
      ? 'px-2.5 py-0.5 text-[11px]'
      : size === 'lg'
      ? 'px-3.5 py-1.5 text-sm'
      : 'px-3 py-1 text-xs';

  const content = (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-semibold whitespace-nowrap ${meta.bgClass} ${meta.textClass} ${meta.borderClass} ${sizeClass}`}
    >
      {showDot && <span className={`h-1.5 w-1.5 rounded-full ${meta.dotClass}`} />}
      {meta.label}
    </span>
  );

  if (!animate) return content;

  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="inline-flex"
    >
      {content}
    </motion.span>
  );
}
