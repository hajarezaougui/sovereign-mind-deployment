import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface StrategicCardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Optional category tag rendered top-left */
  eyebrow?: ReactNode;
  /** Title rendered as main heading inside the card */
  title?: ReactNode;
  /** Right-side meta (chips, status, time) */
  meta?: ReactNode;
  /** Footer slot (actions, scores) */
  footer?: ReactNode;
  /** Subtle accent strip at the top — for severity priming */
  accentStrip?: 'intel' | 'positive' | 'strategic' | 'critical' | 'watch' | null;
  /** Interactive card — adds hover affordance */
  interactive?: boolean;
}

const stripColor = {
  intel: 'bg-accent-intel',
  positive: 'bg-accent-positive',
  strategic: 'bg-accent-strategic',
  critical: 'bg-accent-critical',
  watch: 'bg-sev-watch',
} as const;

/**
 * StrategicCard — the canonical "named, structured" card for surfacing
 * strategic objects (recommendations, scenarios, exposure summaries).
 *
 * Slot anatomy: [accent strip] · [eyebrow + meta] · title · children · footer.
 *
 * For raw data display use the lower-level Surface primitive instead.
 */
export const StrategicCard = forwardRef<HTMLDivElement, StrategicCardProps>(
  ({ eyebrow, title, meta, footer, accentStrip, interactive, className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'relative bg-surface border border-hairline rounded-md shadow-card overflow-hidden transition-all duration-200 ease-smooth',
          interactive && 'hover:border-accent-intel/30 hover:shadow-glass cursor-pointer',
          className,
        )}
        {...props}
      >
        {accentStrip && (
          <span aria-hidden className={cn('absolute top-0 left-0 right-0 h-px', stripColor[accentStrip])} />
        )}

        {(eyebrow || meta) && (
          <div className="flex items-center justify-between gap-2 px-3 pt-3">
            <div className="flex items-center gap-2 min-w-0">{eyebrow}</div>
            {meta && <div className="flex items-center gap-2 shrink-0">{meta}</div>}
          </div>
        )}

        <div className={cn('px-3', eyebrow || meta ? 'pt-1.5' : 'pt-3', footer ? '' : 'pb-3')}>
          {title && (
            <div className="text-[13.5px] font-medium text-ink-primary leading-snug mb-1.5">
              {title}
            </div>
          )}
          {children}
        </div>

        {footer && <div className="px-3 pb-3 pt-2">{footer}</div>}
      </div>
    );
  },
);
StrategicCard.displayName = 'StrategicCard';
