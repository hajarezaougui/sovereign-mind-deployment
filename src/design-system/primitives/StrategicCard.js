import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { forwardRef } from 'react';
import { cn } from '@/lib/cn';
const stripColor = {
    intel: 'bg-accent-intel',
    positive: 'bg-accent-positive',
    strategic: 'bg-accent-strategic',
    critical: 'bg-accent-critical',
    watch: 'bg-sev-watch',
};
/**
 * StrategicCard — the canonical "named, structured" card for surfacing
 * strategic objects (recommendations, scenarios, exposure summaries).
 *
 * Slot anatomy: [accent strip] · [eyebrow + meta] · title · children · footer.
 *
 * For raw data display use the lower-level Surface primitive instead.
 */
export const StrategicCard = forwardRef(({ eyebrow, title, meta, footer, accentStrip, interactive, className, children, ...props }, ref) => {
    return (_jsxs("div", { ref: ref, className: cn('relative bg-surface border border-hairline rounded-md shadow-card overflow-hidden transition-all duration-200 ease-smooth', interactive && 'hover:border-accent-intel/30 hover:shadow-glass cursor-pointer', className), ...props, children: [accentStrip && (_jsx("span", { "aria-hidden": true, className: cn('absolute top-0 left-0 right-0 h-px', stripColor[accentStrip]) })), (eyebrow || meta) && (_jsxs("div", { className: "flex items-center justify-between gap-2 px-3 pt-3", children: [_jsx("div", { className: "flex items-center gap-2 min-w-0", children: eyebrow }), meta && _jsx("div", { className: "flex items-center gap-2 shrink-0", children: meta })] })), _jsxs("div", { className: cn('px-3', eyebrow || meta ? 'pt-1.5' : 'pt-3', footer ? '' : 'pb-3'), children: [title && (_jsx("div", { className: "text-[13.5px] font-medium text-ink-primary leading-snug mb-1.5", children: title })), children] }), footer && _jsx("div", { className: "px-3 pb-3 pt-2", children: footer })] }));
});
StrategicCard.displayName = 'StrategicCard';
