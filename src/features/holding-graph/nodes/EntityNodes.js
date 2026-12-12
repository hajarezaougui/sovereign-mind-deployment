import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { memo } from 'react';
import { Sparkline } from '@/design-system/data-viz/Sparkline';
import { RiskLevelIndicator } from '@/design-system/data-viz/RiskLevelIndicator';
import { DeltaBadge } from '@/design-system/data-viz/DeltaBadge';
import { NodeFrame } from './NodeFrame';
import { sectorAccent, sectorIcon, subEntityIconBySector } from './nodeStyles';
import { formatCurrency } from '@/lib/format';
// ─── Holding (level 0) ───────────────────────────────────────────────────
export const HoldingNode = memo(function HoldingNode({ data }) {
    const { entity, impactSeverity, selected, dimmed, highlighted, scanning, spark, delta = 1.4, riskSeverity } = data;
    const Icon = sectorIcon[entity.sector];
    return (_jsx(NodeFrame, { icon: Icon, title: entity.name, subtitle: "Holding \u00B7 consolidating", accent: "neutral", size: "xl", kind: "holding", impactSeverity: impactSeverity, selected: selected, dimmed: dimmed, highlighted: highlighted, scanning: scanning, footer: _jsxs("div", { className: "flex items-center justify-between gap-2", children: [_jsx("span", { className: "text-[10px] uppercase tracking-wider text-ink-tertiary", children: "Group risk" }), _jsx(RiskLevelIndicator, { severity: riskSeverity ?? impactSeverity ?? 'info' })] }), children: _jsxs("div", { className: "flex items-end justify-between gap-2", children: [_jsxs("div", { children: [_jsxs("div", { className: "flex items-baseline gap-2", children: [_jsx("span", { className: "text-[16px] font-semibold tabular-nums text-ink-primary tracking-tight", children: formatCurrency(entity.kpi.revenueMUSD * 1_000_000, 'USD') }), _jsx(DeltaBadge, { value: delta })] }), _jsx("div", { className: "text-[10.5px] text-ink-tertiary uppercase tracking-wider", children: "Group revenue \u00B7 TTM" })] }), spark && _jsx(Sparkline, { data: spark, tone: "intel", width: 64, height: 26 })] }) }));
});
// ─── Subsidiary (level 1) ────────────────────────────────────────────────
export const SubsidiaryNode = memo(function SubsidiaryNode({ data }) {
    const { entity, impactSeverity, selected, dimmed, highlighted, scanning, spark, delta = 0.6, riskSeverity } = data;
    const Icon = sectorIcon[entity.sector];
    return (_jsx(NodeFrame, { icon: Icon, title: entity.shortName, subtitle: `${entity.sector} · ${entity.geography}`, accent: sectorAccent[entity.sector], size: "lg", kind: "subsidiary", impactSeverity: impactSeverity, selected: selected, dimmed: dimmed, highlighted: highlighted, scanning: scanning, footer: _jsx(RiskLevelIndicator, { severity: riskSeverity ?? impactSeverity ?? 'info', compact: true }), children: _jsxs("div", { className: "flex items-end justify-between gap-2", children: [_jsxs("div", { children: [_jsxs("div", { className: "flex items-baseline gap-1.5", children: [_jsx("span", { className: "text-[12.5px] font-semibold tabular-nums text-ink-primary", children: formatCurrency(entity.kpi.revenueMUSD * 1_000_000, 'USD') }), _jsx(DeltaBadge, { value: delta })] }), _jsx("div", { className: "text-[9.5px] text-ink-tertiary uppercase tracking-wider", children: "Revenue" })] }), spark && _jsx(Sparkline, { data: spark, tone: "intel", width: 54, height: 20 })] }) }));
});
// ─── Infrastructure (level 2 — operational sub-entities) ─────────────────
export const InfrastructureNode = memo(function InfrastructureNode({ data }) {
    const { entity, impactSeverity, selected, dimmed, highlighted, scanning, riskSeverity } = data;
    const Icon = subEntityIconBySector[entity.sector];
    return (_jsx(NodeFrame, { icon: Icon, title: entity.shortName, subtitle: entity.geography, accent: sectorAccent[entity.sector], size: "sm", kind: "infrastructure", impactSeverity: impactSeverity, selected: selected, dimmed: dimmed, highlighted: highlighted, scanning: scanning, footer: _jsx(RiskLevelIndicator, { severity: riskSeverity ?? impactSeverity ?? 'info', compact: true }), children: _jsxs("div", { className: "flex items-baseline justify-between gap-1.5", children: [_jsx("span", { className: "text-[11.5px] font-semibold tabular-nums text-ink-primary", children: formatCurrency(entity.kpi.revenueMUSD * 1_000_000, 'USD', true) }), _jsxs("span", { className: "text-[9.5px] uppercase tracking-wider text-ink-tertiary", children: [entity.kpi.ebitdaMarginPct.toFixed(0), "% EBITDA"] })] }) }));
});
