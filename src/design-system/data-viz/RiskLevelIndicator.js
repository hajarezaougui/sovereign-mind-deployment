import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';
import { severityBgTw, severityTextTw } from '@/design-system/tokens/severity';
const ORDER = ['info', 'watch', 'elevated', 'critical'];
/**
 * RiskLevelIndicator — segmented 4-step risk bar. The segment matching the
 * severity is filled in its colour; segments below stay neutral; segments
 * above stay dim. An optional numeric score sits at the right.
 */
export function RiskLevelIndicator({ severity, score, showScore = false, compact = false, label, className, }) {
    const activeIndex = ORDER.indexOf(severity);
    return (_jsxs("div", { className: cn('inline-flex items-center gap-2', className), children: [label && !compact && (_jsx("span", { className: "text-[10px] uppercase tracking-wider text-ink-tertiary font-medium", children: label })), _jsx("div", { className: "flex items-center gap-0.5", children: ORDER.map((s, i) => {
                    const isActive = i === activeIndex;
                    const isBelow = i < activeIndex;
                    return (_jsx(motion.span, { initial: false, animate: { scaleY: isActive ? 1.15 : 1 }, transition: { duration: 0.24, ease: [0.22, 1, 0.36, 1] }, className: cn('h-2 w-3 rounded-[2px] transition-colors duration-300', isActive ? severityBgTw[s] : isBelow ? 'bg-ink-tertiary/30' : 'bg-ink-tertiary/12') }, s));
                }) }), showScore && typeof score === 'number' && (_jsx("span", { className: cn('text-[11px] font-mono tabular-nums font-medium', severityTextTw[severity]), children: Math.round(score * 100) }))] }));
}
