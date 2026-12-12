import { motion, AnimatePresence } from 'framer-motion';
import { Handle, Position } from 'reactflow';
import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/cn';
import type { Severity } from '@/domain/models/types';
import { severityTextTw, severityRingTw } from '@/design-system/tokens/severity';

export type NodeSize = 'xl' | 'lg' | 'md' | 'sm';
export type NodeKind = 'holding' | 'subsidiary' | 'infrastructure' | 'market' | 'risk' | 'exposure';

interface NodeFrameProps {
  icon: LucideIcon;
  title: string;
  subtitle?: string;
  /** Compact stripe colour token (sector / kind) */
  accent?: 'intel' | 'positive' | 'strategic' | 'critical' | 'watch' | 'neutral';
  size?: NodeSize;
  kind?: NodeKind;
  impactSeverity?: Severity;
  selected?: boolean;
  dimmed?: boolean;
  highlighted?: boolean;
  /** Slot rendered under title — KPI, value, sparkline... */
  children?: ReactNode;
  /** Optional footer row — risk bar, tags */
  footer?: ReactNode;
  /** When true, the node renders an "AI is scanning me" overlay one-shot */
  scanning?: boolean;
}

const SIZE_PRESETS: Record<NodeSize, string> = {
  xl: 'w-[220px] min-h-[124px]',
  lg: 'w-[170px] min-h-[100px]',
  md: 'w-[150px] min-h-[88px]',
  sm: 'w-[134px] min-h-[74px]',
};

const ACCENT_BG: Record<NonNullable<NodeFrameProps['accent']>, string> = {
  intel: 'bg-accent-intel',
  positive: 'bg-accent-positive',
  strategic: 'bg-accent-strategic',
  critical: 'bg-accent-critical',
  watch: 'bg-sev-watch',
  neutral: 'bg-ink-tertiary/40',
};

const ICON_BG: Record<NonNullable<NodeFrameProps['accent']>, string> = {
  intel: 'bg-accent-intel/10 text-accent-intel',
  positive: 'bg-accent-positive/10 text-accent-positive',
  strategic: 'bg-accent-strategic/10 text-accent-strategic',
  critical: 'bg-accent-critical/10 text-accent-critical',
  watch: 'bg-sev-watch/10 text-sev-watch',
  neutral: 'bg-surface-2 text-ink-secondary',
};

/**
 * NodeFrame — shared card chrome for every graph node. The frame handles:
 *
 *  - sizing presets
 *  - left sector/accent stripe
 *  - icon + title + subtitle header
 *  - selected / highlighted / dimmed / impacted states
 *  - hidden React Flow handles
 *  - one-shot AI scanning overlay (radial pulse anchored to the card)
 *
 * Domain-specific content lives in the children/footer slots so each node
 * type stays small and focused.
 */
export function NodeFrame({
  icon: Icon,
  title,
  subtitle,
  accent = 'neutral',
  size = 'lg',
  kind = 'subsidiary',
  impactSeverity,
  selected,
  dimmed,
  highlighted,
  children,
  footer,
  scanning,
}: NodeFrameProps) {
  return (
    <div
      className={cn(
        'relative transition-opacity duration-300 ease-smooth',
        dimmed && 'opacity-25',
      )}
    >
      <Handle type="target" position={Position.Top} className="!opacity-0 !pointer-events-none" />
      <Handle type="source" position={Position.Bottom} className="!opacity-0 !pointer-events-none" />

      {/* Impact halo ring */}
      <AnimatePresence>
        {impactSeverity && (
          <motion.span
            key={impactSeverity}
            initial={{ opacity: 0.6, scale: 1 }}
            animate={{ opacity: 0, scale: 1.18 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeOut' }}
            className={cn('absolute inset-0 rounded-md ring-4 pointer-events-none', severityRingTw[impactSeverity])}
          />
        )}
      </AnimatePresence>

      <motion.div
        animate={impactSeverity ? { scale: [1, 1.025, 1] } : { scale: 1 }}
        transition={impactSeverity ? { duration: 1.4, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.2 }}
        className={cn(
          'relative overflow-hidden rounded-md border bg-surface shadow-card transition-all duration-200 ease-smooth',
          SIZE_PRESETS[size],
          selected ? 'border-accent-intel ring-4 ring-accent-intel/15' : 'border-hairline',
          highlighted && !selected && 'border-accent-intel/40 shadow-glass',
          !selected && !highlighted && 'hover:border-accent-intel/30 hover:shadow-glass',
          kind === 'risk' && 'bg-surface/95',
          kind === 'market' && 'bg-surface/95',
          kind === 'exposure' && 'bg-surface-2/80',
        )}
      >
        {/* Left accent stripe */}
        <span className={cn('absolute left-0 top-0 bottom-0 w-[3px]', ACCENT_BG[accent])} />

        {/* Top inner highlight for glass feel */}
        <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent" />

        <div className={cn('px-3 pt-2.5 pb-2.5', size === 'xl' && 'px-4 pt-3 pb-3')}>
          {/* Header */}
          <div className="flex items-start gap-2">
            <div className={cn('w-7 h-7 rounded-sm flex items-center justify-center shrink-0', ICON_BG[accent])}>
              <Icon size={size === 'xl' ? 16 : 13} />
            </div>
            <div className="flex-1 min-w-0">
              <div
                className={cn(
                  'font-semibold tracking-tight text-ink-primary leading-tight truncate',
                  size === 'xl' ? 'text-[14px]' : size === 'lg' ? 'text-[12.5px]' : 'text-[12px]',
                )}
              >
                {title}
              </div>
              {subtitle && (
                <div className="text-[10px] uppercase tracking-wider text-ink-tertiary truncate mt-0.5">
                  {subtitle}
                </div>
              )}
            </div>
            {impactSeverity && (
              <span className={cn('w-1.5 h-1.5 rounded-full shrink-0 mt-1.5 animate-pulse-soft', severityTextTw[impactSeverity], `bg-current`)} />
            )}
          </div>

          {/* Body */}
          {children && (
            <div className={cn(size === 'xl' ? 'mt-2.5' : 'mt-1.5')}>{children}</div>
          )}

          {/* Footer */}
          {footer && (
            <div className={cn('pt-2 mt-2 border-t border-hairline', size === 'xl' && 'pt-2.5 mt-2.5')}>
              {footer}
            </div>
          )}
        </div>

        {/* AI scanning beam (one-shot) */}
        <AnimatePresence>
          {scanning && (
            <motion.span
              key="scan"
              initial={{ x: '-100%', opacity: 0 }}
              animate={{ x: '100%', opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-accent-intel/14 to-transparent"
            />
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
