import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

interface GlassPanelProps extends HTMLAttributes<HTMLDivElement> {
  /** Adds an extra inner highlight (institutional polish) */
  highlight?: boolean;
  /** Radius preset — default md */
  radius?: 'sm' | 'md' | 'lg' | 'xl';
}

/**
 * GlassPanel — the canonical "I am floating above the context" surface.
 *
 * Use when overlaying the graph canvas, popovers near nodes, or any element
 * that should read as a "lifted" contextual layer. NOT to be used as a
 * generic card replacement (use Surface elevation="card" for that).
 */
export const GlassPanel = forwardRef<HTMLDivElement, GlassPanelProps>(
  ({ className, highlight = true, radius = 'md', children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'glass relative isolate',
          radius === 'sm' && 'rounded-sm',
          radius === 'md' && 'rounded-md',
          radius === 'lg' && 'rounded-lg',
          radius === 'xl' && 'rounded-xl',
          className,
        )}
        {...props}
      >
        {highlight && (
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent"
          />
        )}
        {children}
      </div>
    );
  },
);
GlassPanel.displayName = 'GlassPanel';
