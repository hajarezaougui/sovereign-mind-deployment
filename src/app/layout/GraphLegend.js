import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { GlassPanel } from '@/design-system/primitives/GlassPanel';
import { StatusIndicator } from '@/design-system/primitives/StatusIndicator';
const items = [
    { label: 'Stable' },
    { severity: 'info', label: 'Info' },
    { severity: 'watch', label: 'Watch' },
    { severity: 'elevated', label: 'Elevated' },
    { severity: 'critical', label: 'Critical' },
];
export function GraphLegend() {
    return (_jsxs(GlassPanel, { className: "absolute top-4 left-4 p-2.5 pr-3.5 z-10", children: [_jsx("div", { className: "text-[10px] uppercase tracking-wider font-medium text-ink-tertiary mb-1.5", children: "Impact severity" }), _jsx("div", { className: "flex items-center gap-3", children: items.map((i) => (_jsx(StatusIndicator, { severity: i.severity, status: i.severity ? undefined : 'idle', size: "xs", label: i.label }, i.label))) })] }));
}
