import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { memo } from 'react';
import { Sparkline } from '@/design-system/data-viz/Sparkline';
import { RiskLevelIndicator } from '@/design-system/data-viz/RiskLevelIndicator';
import { NodeFrame } from './NodeFrame';
import { anchorKindAccent, anchorKindIcon } from './nodeStyles';
// ─── Market Dependency (commodities, FX) ────────────────────────────────
export const MarketDependencyNode = memo(function MarketDependencyNode({ data }) {
    const { anchor, impactSeverity, selected, dimmed, highlighted, scanning } = data;
    const Icon = anchorKindIcon.market;
    return (_jsx(NodeFrame, { icon: Icon, title: anchor.label, subtitle: anchor.sublabel, accent: anchorKindAccent.market, size: "md", kind: "market", impactSeverity: impactSeverity ?? anchor.baseSeverity, selected: selected, dimmed: dimmed, highlighted: highlighted, scanning: scanning, footer: _jsx(RiskLevelIndicator, { severity: impactSeverity ?? anchor.baseSeverity, compact: true }), children: _jsxs("div", { className: "flex items-baseline justify-between gap-2", children: [_jsxs("div", { children: [_jsx("div", { className: "text-[13px] font-semibold font-mono text-ink-primary tabular-nums", children: anchor.reading }), _jsx("div", { className: "text-[9.5px] uppercase tracking-wider text-ink-tertiary", children: "latest" })] }), _jsx(Sparkline, { data: anchor.spark, tone: "intel", width: 56, height: 22 })] }) }));
});
// ─── Risk Node (institutional, regulatory, geopolitical) ────────────────
export const RiskNode = memo(function RiskNode({ data }) {
    const { anchor, impactSeverity, selected, dimmed, highlighted, scanning } = data;
    const Icon = anchorKindIcon.risk;
    const sev = impactSeverity ?? anchor.baseSeverity;
    return (_jsx(NodeFrame, { icon: Icon, title: anchor.label, subtitle: anchor.sublabel, accent: anchorKindAccent.risk, size: "md", kind: "risk", impactSeverity: sev, selected: selected, dimmed: dimmed, highlighted: highlighted, scanning: scanning, footer: _jsx(RiskLevelIndicator, { severity: sev, compact: true }), children: _jsxs("div", { className: "flex items-baseline justify-between gap-2", children: [_jsxs("div", { children: [_jsx("div", { className: "text-[12px] font-medium text-ink-primary tracking-tight", children: anchor.reading }), _jsx("div", { className: "text-[9.5px] uppercase tracking-wider text-ink-tertiary", children: "posture" })] }), _jsx(Sparkline, { data: anchor.spark, tone: "strategic", width: 48, height: 20, fillArea: false })] }) }));
});
// ─── Financial Exposure Node ────────────────────────────────────────────
export const FinancialExposureNode = memo(function FinancialExposureNode({ data }) {
    const { anchor, impactSeverity, selected, dimmed, highlighted, scanning } = data;
    const Icon = anchorKindIcon.exposure;
    const sev = impactSeverity ?? anchor.baseSeverity;
    return (_jsx(NodeFrame, { icon: Icon, title: anchor.label, subtitle: anchor.sublabel, accent: anchorKindAccent.exposure, size: "md", kind: "exposure", impactSeverity: sev, selected: selected, dimmed: dimmed, highlighted: highlighted, scanning: scanning, footer: _jsx(RiskLevelIndicator, { severity: sev, compact: true }), children: _jsxs("div", { className: "flex items-baseline justify-between gap-2", children: [_jsxs("div", { children: [_jsx("div", { className: "text-[13px] font-semibold font-mono text-ink-primary tabular-nums", children: anchor.reading }), _jsx("div", { className: "text-[9.5px] uppercase tracking-wider text-ink-tertiary", children: "aggregate" })] }), _jsx(Sparkline, { data: anchor.spark, tone: "positive", width: 56, height: 22 })] }) }));
});
