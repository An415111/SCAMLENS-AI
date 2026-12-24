import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  iconBg = 'bg-brand-light text-brand',
  delay = 0,
  isNumber = true,
}) {
  const [displayValue, setDisplayValue] = useState(isNumber ? 0 : value);

  useEffect(() => {
    if (!isNumber) {
      setDisplayValue(value);
      return;
    }
    const target = Number(value) || 0;
    const duration = 650;
    const start = performance.now();
    let frame;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplayValue(Math.round(target * eased));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, isNumber]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay, ease: 'easeOut' }}
      whileHover={{ y: -2 }}
      className="sl-card p-5 transition-shadow duration-200 hover:shadow-card"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-muted uppercase tracking-wider">{title}</p>
          <p className="text-2xl sm:text-[28px] font-bold text-ink mt-2 tracking-tight tabular-nums leading-none">
            {displayValue}
          </p>
        </div>
        {Icon && (
          <div className={`h-10 w-10 rounded-[12px] flex items-center justify-center shrink-0 ${iconBg}`}>
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>
      {subtitle && <p className="text-xs text-muted mt-3 leading-relaxed">{subtitle}</p>}
    </motion.div>
  );
}
