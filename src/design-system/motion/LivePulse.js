import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';
import { severityBgTw } from '@/design-system/tokens/severity';
const sizeDot = {
    xs: 'h-1.5 w-1.5',
    sm: 'h-2 w-2',
    md: 'h-2.5 w-2.5',
    lg: 'h-3 w-3',
};
const sizeRing = {
    xs: 'h-2.5 w-2.5',
    sm: 'h-3.5 w-3.5',
    md: 'h-4 w-4',
    lg: 'h-5 w-5',
};
/**
 * LivePulse — central "I am live and reactive" indicator. A solid dot with a
 * concentric expanding ring. Use anywhere the UI needs to communicate
 * real-time activity (feed header, scenario controller, KPI label, etc.).
 */
export function LivePulse({ severity = 'info', size = 'sm', label, active = true, className }) {
    const dotColor = severityBgTw[severity];
    return (_jsxs("span", { className: cn('inline-flex items-center gap-2', className), children: [_jsxs("span", { className: "relative inline-flex items-center justify-center", children: [_jsx("span", { className: cn('rounded-full relative z-10', sizeDot[size], dotColor) }), active && (_jsx(motion.span, { "aria-hidden": true, initial: { opacity: 0.6, scale: 0.6 }, animate: { opacity: 0, scale: 1.6 }, transition: { duration: 1.6, repeat: Infinity, ease: 'easeOut' }, className: cn('absolute rounded-full', sizeRing[size], dotColor, 'opacity-30') }))] }), label && _jsx("span", { className: "text-[11px] uppercase tracking-wider text-ink-secondary font-medium", children: label })] }));
}
