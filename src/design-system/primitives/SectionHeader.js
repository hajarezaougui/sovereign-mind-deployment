import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '@/lib/cn';
/**
 * SectionHeader — sober, numbered section divider used inside the reasoning
 * surface, exposure analytics, and any place where structured narrative is
 * laid out. Mirrors a McKinsey deck style: short label, faint index,
 * hairline rule.
 */
export function SectionHeader({ index, title, meta, rule = true, className }) {
    return (_jsxs("div", { className: cn('flex items-baseline gap-2', className), children: [index !== undefined && (_jsx("span", { className: "text-[10px] font-mono text-ink-tertiary tabular-nums", children: typeof index === 'number' ? String(index).padStart(2, '0') : index })), _jsx("h3", { className: "text-[11.5px] font-semibold text-ink-primary uppercase tracking-wider", children: title }), meta && _jsx("span", { className: "text-[10.5px] text-ink-tertiary", children: meta }), rule && _jsx("div", { className: "flex-1 h-px bg-hairline" })] }));
}
