import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '@/lib/cn';
import { severityBgTw } from '@/design-system/tokens/severity';
const statusColor = {
    online: 'bg-accent-positive',
    idle: 'bg-ink-tertiary',
    degraded: 'bg-sev-watch',
    offline: 'bg-accent-critical',
};
const sizeMap = {
    xs: 'h-1.5 w-1.5',
    sm: 'h-2 w-2',
    md: 'h-2.5 w-2.5',
};
/**
 * StatusIndicator — atomic dot + optional label used to surface a binary or
 * graded state at a glance. Resolves either by domain `Severity` or by
 * generic system `Status`.
 */
export function StatusIndicator({ severity, status, size = 'sm', pulse = false, label, className, }) {
    const colorClass = severity ? severityBgTw[severity] : status ? statusColor[status] : 'bg-ink-tertiary';
    return (_jsxs("span", { className: cn('inline-flex items-center gap-1.5', className), children: [_jsx("span", { className: cn('rounded-full', sizeMap[size], colorClass, pulse && 'animate-pulse-soft') }), label && (_jsx("span", { className: "text-[11px] text-ink-secondary tracking-wide", children: label }))] }));
}
