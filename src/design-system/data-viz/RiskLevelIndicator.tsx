import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';
import type { Severity } from '@/domain/models/types';
import { severityBgTw, severityTextTw } from '@/design-system/tokens/severity';

interface RiskLevelIndicatorProps {
  /** Severity to convey */
  severity: Severity;
  /** 0..1 score — used to fill the segmented bar */
  score?: number;
  /** Show numeric value */
  showScore?: boolean;
  /** Compact mode renders just the bar */
  compact?: boolean;
  label?: string;
  className?: string;
}

const ORDER: Severity[] = ['info', 'watch', 'elevated', 'critical'];

/**
 * RiskLevelIndicator — segmented 4-step risk bar. The segment matching the
 * severity is filled in its colour; segments below stay neutral; segments
 * above stay dim. An optional numeric score sits at the right.
 */
export function RiskLevelIndicator({
  severity,
  score,
  showScore = false,
  compact = false,
  label,
  className,
}: RiskLevelIndicatorProps) {
  const activeIndex = ORDER.indexOf(severity);

  return (
    <div className={cn('inline-flex items-center gap-2', className)}>
      {label && !compact && (
        <span className="text-[10px] uppercase tracking-wider text-ink-tertiary font-medium">{label}</span>
      )}
      <div className="flex items-center gap-0.5">
        {ORDER.map((s, i) => {
          const isActive = i === activeIndex;
          const isBelow = i < activeIndex;
          return (
            <motion.span
              key={s}
              initial={false}
              animate={{ scaleY: isActive ? 1.15 : 1 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                'h-2 w-3 rounded-[2px] transition-colors duration-300',
                isActive ? severityBgTw[s] : isBelow ? 'bg-ink-tertiary/30' : 'bg-ink-tertiary/12',
              )}
            />
          );
        })}
      </div>
      {showScore && typeof score === 'number' && (
        <span className={cn('text-[11px] font-mono tabular-nums font-medium', severityTextTw[severity])}>
          {Math.round(score * 100)}
        </span>
      )}
    </div>
  );
}
