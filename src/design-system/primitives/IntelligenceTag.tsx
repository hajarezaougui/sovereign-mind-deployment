import { type HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';
import type { ChipTone } from '@/design-system/tokens/severity';

interface IntelligenceTagProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: ChipTone;
  /** Show leading status dot */
  dot?: boolean;
  /** Pulsing dot for "live" signals */
  pulse?: boolean;
  size?: 'sm' | 'md';
  /** Add a faint trailing icon slot */
  trailing?: React.ReactNode;
}

const toneStyles: Record<ChipTone, string> = {
  neutral: 'bg-surface-2 text-ink-secondary border-hairline',
  intel: 'bg-accent-intel/8 text-accent-intel border-accent-intel/20',
  positive: 'bg-accent-positive/8 text-accent-positive border-accent-positive/20',
  strategic: 'bg-accent-strategic/8 text-accent-strategic border-accent-strategic/20',
  critical: 'bg-accent-critical/8 text-accent-critical border-accent-critical/20',
  watch: 'bg-sev-watch/10 text-sev-watch border-sev-watch/20',
};

const dotStyles: Record<ChipTone, string> = {
  neutral: 'bg-ink-tertiary',
  intel: 'bg-accent-intel',
  positive: 'bg-accent-positive',
  strategic: 'bg-accent-strategic',
  critical: 'bg-accent-critical',
  watch: 'bg-sev-watch',
};

/**
 * IntelligenceTag — semantic, named pill used to qualify intelligence
 * objects (events, recommendations, signals, entities). Extends the
 * primitive Chip with an optional `pulse` for "live" data.
 *
 * This is the canonical tag for the entire product. Chip is kept as a
 * lower-level building block; prefer this for anything user-facing.
 */
export function IntelligenceTag({
  tone = 'neutral',
  dot,
  pulse,
  size = 'sm',
  trailing,
  className,
  children,
  ...props
}: IntelligenceTagProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-xs border font-medium tracking-wider uppercase',
        size === 'sm' && 'px-1.5 py-0.5 text-[10px]',
        size === 'md' && 'px-2 py-1 text-[11px]',
        toneStyles[tone],
        className,
      )}
      {...props}
    >
      {dot && (
        <span
          className={cn(
            'h-1.5 w-1.5 rounded-full',
            dotStyles[tone],
            pulse && 'animate-pulse-soft',
          )}
        />
      )}
      {children}
      {trailing && <span className="opacity-70">{trailing}</span>}
    </span>
  );
}
