import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';
import type { Severity } from '@/domain/models/types';
import { severityBgTw, severityTextTw, severityBorderTw } from '@/design-system/tokens/severity';

interface AlertBadgeProps {
  severity: Severity;
  count?: number;
  label?: string;
  /** Show subtle live ring around badge */
  live?: boolean;
  className?: string;
  onClick?: () => void;
}

/**
 * AlertBadge — compact severity badge with optional count and live ring.
 * Anatomy: a colored chip with optional count pill + label. The live ring is
 * a slow halo, never aggressive.
 */
export function AlertBadge({ severity, count, label, live = false, className, onClick }: AlertBadgeProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileTap={{ scale: 0.97 }}
      className={cn(
        'inline-flex items-center gap-1.5 px-1.5 h-6 rounded-xs border bg-surface relative',
        severityBorderTw[severity],
        onClick && 'cursor-pointer hover:bg-surface-2',
        className,
      )}
    >
      <span className={cn('h-1.5 w-1.5 rounded-full', severityBgTw[severity], live && 'animate-pulse-soft')} />
      {label && (
        <span className={cn('text-[10.5px] font-semibold uppercase tracking-wider', severityTextTw[severity])}>
          {label}
        </span>
      )}
      {typeof count === 'number' && (
        <span className="ml-0.5 text-[10.5px] font-mono tabular-nums text-ink-secondary">
          {count}
        </span>
      )}
      {live && (
        <span
          aria-hidden
          className={cn(
            'absolute inset-0 rounded-xs border pointer-events-none animate-pulse-soft',
            severityBorderTw[severity],
          )}
        />
      )}
    </motion.button>
  );
}
