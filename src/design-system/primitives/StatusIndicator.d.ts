import type { Severity } from '@/domain/models/types';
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
/**
 * StatusIndicator — atomic dot + optional label used to surface a binary or
 * graded state at a glance. Resolves either by domain `Severity` or by
 * generic system `Status`.
 */
export declare function StatusIndicator({ severity, status, size, pulse, label, className, }: StatusIndicatorProps): import("react/jsx-runtime").JSX.Element;
export {};
