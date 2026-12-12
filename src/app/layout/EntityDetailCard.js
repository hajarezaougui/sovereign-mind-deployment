import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, X } from 'lucide-react';
import { GlassPanel } from '@/design-system/primitives/GlassPanel';
import { IntelligenceTag } from '@/design-system/primitives/IntelligenceTag';
import { RiskLevelIndicator } from '@/design-system/data-viz/RiskLevelIndicator';
import { useEntitySelection } from '@/hooks/useEntitySelection';
import { useStore } from '@/state/store';
import { formatCurrency, formatPercent } from '@/lib/format';
import { transitions } from '@/design-system/tokens/motion';
import { cn } from '@/lib/cn';
export function EntityDetailCard() {
    const { selectedEntity: entity, selectedImpact: impacted, clear } = useEntitySelection();
    // Pull reasoning impact for this entity from the active reasoning
    const reasonings = useStore((s) => s.reasonings);
    const activeReasoningId = useStore((s) => s.activeReasoningId);
    const activeReasoning = reasonings.find((r) => r.id === activeReasoningId) ?? reasonings[0];
    const reasoningImpact = activeReasoning && entity
        ? activeReasoning.sections.impacts.find((imp) => imp.entityId === entity.id) ?? null
        : null;
    return (_jsx(AnimatePresence, { children: entity && (_jsx(motion.div, { initial: { opacity: 0, y: 10, scale: 0.97 }, animate: { opacity: 1, y: 0, scale: 1 }, exit: { opacity: 0, y: 10, scale: 0.97 }, transition: transitions.smoothShort, className: "absolute bottom-4 left-4 z-10 w-[440px]", children: _jsxs(GlassPanel, { className: "p-3.5 shadow-glass", children: [_jsxs("div", { className: "flex items-start gap-2.5", children: [_jsxs("div", { className: "flex-1 min-w-0", children: [_jsxs("div", { className: "flex items-center gap-2 mb-1 flex-wrap", children: [_jsx(IntelligenceTag, { tone: "neutral", size: "sm", children: entity.level === 0 ? 'Holding' : entity.level === 1 ? 'Subsidiary' : 'Sub-entity' }), _jsx(IntelligenceTag, { tone: "intel", size: "sm", children: entity.sector }), _jsx(IntelligenceTag, { tone: "neutral", size: "sm", children: entity.geography }), impacted && (_jsx(IntelligenceTag, { tone: impacted.severity === 'critical' ? 'critical'
                                                    : impacted.severity === 'elevated' ? 'strategic'
                                                        : 'watch', dot: true, pulse: true, size: "sm", children: "Impacted" }))] }), _jsx("div", { className: "text-[15px] font-semibold text-ink-primary leading-tight mb-0.5", children: entity.name }), _jsx("div", { className: "text-[11px] text-ink-tertiary tabular-nums", children: entity.parentId
                                            ? `${formatPercent(entity.ownership * 100, false)} owned · ${entity.currency}`
                                            : `Group consolidating · ${entity.currency}` })] }), _jsx("button", { onClick: clear, className: "w-7 h-7 rounded-sm hover:bg-surface-2 text-ink-tertiary flex items-center justify-center shrink-0", "aria-label": "Close detail", children: _jsx(X, { size: 13 }) })] }), _jsxs("div", { className: "grid grid-cols-3 gap-3 mt-3 pt-3 border-t border-hairline", children: [_jsx(Metric, { label: "Revenue", value: formatCurrency(entity.kpi.revenueMUSD * 1_000_000, 'USD') }), _jsx(Metric, { label: "EBITDA margin", value: `${entity.kpi.ebitdaMarginPct.toFixed(1)}%` }), _jsx(Metric, { label: "Net debt", value: formatCurrency(entity.kpi.netDebtMUSD * 1_000_000, 'USD') })] }), impacted && (_jsxs("div", { className: "mt-3 pt-3 border-t border-hairline flex items-center justify-between", children: [_jsx("span", { className: "text-[10px] uppercase tracking-wider text-ink-tertiary", children: "Risk level" }), _jsx(RiskLevelIndicator, { severity: impacted.severity, score: impacted.weight, showScore: true })] })), _jsx(AnimatePresence, { children: reasoningImpact && (_jsxs(motion.div, { initial: { opacity: 0, height: 0 }, animate: { opacity: 1, height: 'auto' }, exit: { opacity: 0, height: 0 }, transition: { duration: 0.3 }, className: "mt-3 pt-3 border-t border-hairline overflow-hidden", children: [_jsxs("div", { className: "flex items-center gap-1.5 mb-2", children: [_jsx(Brain, { size: 11, className: "text-accent-intel" }), _jsx("span", { className: "text-[9.5px] uppercase tracking-wider text-accent-intel font-semibold", children: "AI Impact Assessment" })] }), _jsxs("div", { className: "grid grid-cols-3 gap-2", children: [_jsx(ImpactMetric, { label: "EBITDA est.", value: `${reasoningImpact.estimatedChangePct > 0 ? '+' : ''}${reasoningImpact.estimatedChangePct.toFixed(1)}%`, negative: reasoningImpact.estimatedChangePct < 0 }), _jsx(ImpactMetric, { label: "Horizon", value: `${reasoningImpact.horizonDays}d` }), _jsx(ImpactMetric, { label: "Confidence", value: `${Math.round(reasoningImpact.confidence * 100)}%` })] }), _jsx("div", { className: "mt-2 h-0.5 bg-surface-2 rounded-full overflow-hidden", children: _jsx(motion.div, { initial: { width: 0 }, animate: { width: `${reasoningImpact.confidence * 100}%` }, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }, className: "h-full bg-accent-intel rounded-full" }) })] })) }), (entity.exposures.commodities?.length || entity.exposures.fx?.length) ? (_jsxs("div", { className: "mt-2.5 flex flex-wrap gap-1", children: [entity.exposures.commodities?.map((c) => (_jsx("span", { className: "text-[10.5px] px-1.5 py-0.5 bg-surface-2 rounded-xs text-ink-secondary border border-hairline", children: c }, c))), entity.exposures.fx?.map((c) => (_jsx("span", { className: "text-[10.5px] px-1.5 py-0.5 bg-accent-intel/8 rounded-xs text-accent-intel border border-accent-intel/15 font-mono", children: c }, c)))] })) : null] }) })) }));
}
function Metric({ label, value }) {
    return (_jsxs("div", { children: [_jsx("div", { className: "text-[9.5px] uppercase tracking-wider text-ink-tertiary", children: label }), _jsx("div", { className: "text-[13px] font-mono font-medium text-ink-primary tabular-nums mt-0.5", children: value })] }));
}
function ImpactMetric({ label, value, negative }) {
    return (_jsxs("div", { className: "bg-surface-2/60 rounded-sm px-2 py-1.5", children: [_jsx("div", { className: "text-[9px] uppercase tracking-wider text-ink-tertiary mb-0.5", children: label }), _jsx("div", { className: cn('text-[14px] font-mono font-bold tabular-nums', negative === true ? 'text-accent-critical'
                    : negative === false && value.startsWith('+') ? 'text-accent-positive'
                        : 'text-ink-primary'), children: value })] }));
}
