import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';
import type { Severity } from '@/domain/models/types';
import { severityBgTw, severityBorderTw } from '@/design-system/tokens/severity';
import { transitions } from '@/design-system/tokens/motion';

interface TimelineItemProps {
  /** Optional severity to colour the marker */
  severity?: Severity;
  /** Time text (already formatted) */
  time?: string;
  /** Right-aligned meta (e.g. source name) */
  meta?: ReactNode;
  /** Headline / first line */
  title: ReactNode;
  /** Body content */
  children?: ReactNode;
  /** Whether this is the last item — controls connector visibility */
  isLast?: boolean;
  /** Compact density */
  compact?: boolean;
  className?: string;
}

/**
 * TimelineItem — atomic timeline row used by the Event Timeline, post-mortem
 * panels, and any chronological narrative surface in the product.
 *
 * Anatomy: [time gutter] · [marker dot + vertical connector] · [content].
 */
export function TimelineItem({
  severity,
  time,
  meta,
  title,
  children,
  isLast = false,
  compact = false,
  className,
}: TimelineItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -4 }}
      animate={{ opacity: 1, x: 0 }}
      transition={transitions.smoothMedium}
      className={cn('flex gap-3 relative', compact ? 'py-1.5' : 'py-2.5', className)}
    >
      {time && (
        <div className={cn('w-14 shrink-0 text-right pt-0.5', compact ? 'text-[10.5px]' : 'text-[11px]')}>
          <span className="font-mono text-ink-tertiary tabular-nums">{time}</span>
        </div>
      )}

      <div className="flex flex-col items-center shrink-0">
        <span
          className={cn(
            'h-2.5 w-2.5 rounded-full border-2 bg-surface z-10',
            severity ? severityBorderTw[severity] : 'border-ink-tertiary/50',
          )}
        >
          {severity && (
            <span className={cn('block h-1.5 w-1.5 rounded-full mx-auto mt-[1px]', severityBgTw[severity])} />
          )}
        </span>
        {!isLast && <span className="flex-1 w-px bg-hairline mt-1" />}
      </div>

      <div className="flex-1 min-w-0 pb-2">
        <div className="flex items-baseline justify-between gap-2 mb-0.5">
          <span className={cn('font-medium text-ink-primary leading-snug', compact ? 'text-[12.5px]' : 'text-[13px]')}>
            {title}
          </span>
          {meta && <span className="text-[10.5px] text-ink-tertiary shrink-0">{meta}</span>}
        </div>
        {children && (
          <div className={cn('text-ink-secondary leading-relaxed', compact ? 'text-[11.5px]' : 'text-[12px]')}>
            {children}
          </div>
        )}
      </div>
    </motion.div>
  );
}
