import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';
import type { Severity } from '@/domain/models/types';
import { severityBgTw } from '@/design-system/tokens/severity';

interface LivePulseProps {
  severity?: Severity;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  /** Optional label rendered right of the dot */
  label?: string;
  /** Continuous pulse — default true */
  active?: boolean;
  className?: string;
}

const sizeDot = {
  xs: 'h-1.5 w-1.5',
  sm: 'h-2 w-2',
  md: 'h-2.5 w-2.5',
  lg: 'h-3 w-3',
} as const;

const sizeRing = {
  xs: 'h-2.5 w-2.5',
  sm: 'h-3.5 w-3.5',
  md: 'h-4 w-4',
  lg: 'h-5 w-5',
} as const;

/**
 * LivePulse — central "I am live and reactive" indicator. A solid dot with a
 * concentric expanding ring. Use anywhere the UI needs to communicate
 * real-time activity (feed header, scenario controller, KPI label, etc.).
 */
export function LivePulse({ severity = 'info', size = 'sm', label, active = true, className }: LivePulseProps) {
  const dotColor = severityBgTw[severity];

  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <span className="relative inline-flex items-center justify-center">
        <span className={cn('rounded-full relative z-10', sizeDot[size], dotColor)} />
        {active && (
          <motion.span
            aria-hidden
            initial={{ opacity: 0.6, scale: 0.6 }}
            animate={{ opacity: 0, scale: 1.6 }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }}
            className={cn('absolute rounded-full', sizeRing[size], dotColor, 'opacity-30')}
          />
        )}
      </span>
      {label && <span className="text-[11px] uppercase tracking-wider text-ink-secondary font-medium">{label}</span>}
    </span>
  );
}
