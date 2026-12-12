import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { KpiStrip } from '@/features/executive-kpis/KpiStrip';
import { RiskSectorBar } from '@/features/risk-overview/RiskSectorBar';
import { SystemVitalsBar } from '@/features/risk-overview/SystemVitalsBar';
import { ReasoningPanel } from '@/features/ai-reasoning/ReasoningPanel';
import { RecommendationsBoard } from '@/features/recommendations/RecommendationsBoard';
import { AiAnalysisCard } from '@/features/ai-reasoning/AiAnalysisCard';
import { FeedRail } from '@/features/intelligence-feed/FeedRail';
import { ScenarioLauncher } from '@/app/layout/ScenarioLauncher';
import { useI18n } from '@/i18n';
function Card({ children, className = '' }) {
    return (_jsx("section", { className: `rounded-lg border border-hairline bg-surface p-4 shadow-card min-w-0 ${className}`, children: children }));
}
/**
 * DashboardView — executive overview: KPIs, sector risk, AI reasoning,
 * ranked recommendations and the live (simulated) intelligence feed.
 */
export function DashboardView() {
    const { t } = useI18n();
    return (_jsx("div", { className: "flex-1 min-h-0 overflow-y-auto bg-canvas", children: _jsxs("div", { className: "mx-auto max-w-[1500px] p-4 lg:p-5 space-y-4", children: [_jsx("header", { className: "flex flex-wrap items-end justify-between gap-3", children: _jsxs("div", { children: [_jsx("h1", { className: "text-[18px] font-semibold text-ink-primary leading-tight", children: t('nav.dashboard') }), _jsxs("p", { className: "text-[12px] text-ink-tertiary", children: [t('nav.dashboard.desc'), " \u00B7 ", t('topbar.simBadge')] })] }) }), _jsx(Card, { className: "!py-3", children: _jsx(SystemVitalsBar, {}) }), _jsxs("div", { className: "grid gap-4 lg:grid-cols-[264px_minmax(0,1fr)]", children: [_jsx("div", { className: "space-y-4", children: _jsx(ScenarioLauncher, { className: "!w-full" }) }), _jsxs("div", { className: "space-y-4 min-w-0", children: [_jsx(Card, { children: _jsx(KpiStrip, {}) }), _jsx(Card, { children: _jsx(RiskSectorBar, {}) })] })] }), _jsx(Card, { children: _jsx(AiAnalysisCard, {}) }), _jsxs("div", { className: "grid gap-4 xl:grid-cols-2", children: [_jsx(Card, { className: "h-[520px] !p-0 overflow-hidden", children: _jsx(ReasoningPanel, {}) }), _jsx(Card, { className: "h-[520px]", children: _jsx(RecommendationsBoard, {}) })] }), _jsx(Card, { className: "h-[300px] !p-0 overflow-hidden", children: _jsx(FeedRail, {}) })] }) }));
}
