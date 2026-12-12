import { cn } from '@/lib/cn';
import type { Severity } from '@/domain/models/types';
import { severityBgTw } from '@/design-system/tokens/severity';

type Status = 'online' | 'idle' | 'degraded' | 'offline';

interface StatusIndicatorProps {
  /** Severity-based status (impact, alert) */
  severity?: Severity;
  /** Generic system status — mutually exclusive with `severity` */
  status?: Status;
  size?: 'xs' | 'sm' | 'md';
  pulse?: boolean;
  label?: string;
  className?: string;
}

const statusColor: Record<Status, string> = {
  online: 'bg-accent-positive',
  idle: 'bg-ink-tertiary',
  degraded: 'bg-sev-watch',
  offline: 'bg-accent-critical',
};

const sizeMap = {
  xs: 'h-1.5 w-1.5',
  sm: 'h-2 w-2',
  md: 'h-2.5 w-2.5',
} as const;

/**
 * StatusIndicator — atomic dot + optional label used to surface a binary or
 * graded state at a glance. Resolves either by domain `Severity` or by
 * generic system `Status`.
 */
export function StatusIndicator({
  severity,
  status,
  size = 'sm',
  pulse = false,
  label,
  className,
}: StatusIndicatorProps) {
  const colorClass = severity ? severityBgTw[severity] : status ? statusColor[status] : 'bg-ink-tertiary';

  return (
    <span className={cn('inline-flex items-center gap-1.5', className)}>
      <span className={cn('rounded-full', sizeMap[size], colorClass, pulse && 'animate-pulse-soft')} />
      {label && (
        <span className="text-[11px] text-ink-secondary tracking-wide">{label}</span>
      )}
    </span>
  );
}
