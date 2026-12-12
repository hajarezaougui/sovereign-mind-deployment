import { KpiStrip } from '@/features/executive-kpis/KpiStrip';
import { RiskSectorBar } from '@/features/risk-overview/RiskSectorBar';
import { SystemVitalsBar } from '@/features/risk-overview/SystemVitalsBar';
import { ReasoningPanel } from '@/features/ai-reasoning/ReasoningPanel';
import { RecommendationsBoard } from '@/features/recommendations/RecommendationsBoard';
import { AiAnalysisCard } from '@/features/ai-reasoning/AiAnalysisCard';
import { FeedRail } from '@/features/intelligence-feed/FeedRail';
import { ScenarioLauncher } from '@/app/layout/ScenarioLauncher';
import { useI18n } from '@/i18n';

function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <section className={`rounded-lg border border-hairline bg-surface p-4 shadow-card min-w-0 ${className}`}>
      {children}
    </section>
  );
}

/**
 * DashboardView — executive overview: KPIs, sector risk, AI reasoning,
 * ranked recommendations and the live (simulated) intelligence feed.
 */
export function DashboardView() {
  const { t } = useI18n();
  return (
    <div className="flex-1 min-h-0 overflow-y-auto bg-canvas">
      <div className="mx-auto max-w-[1500px] p-4 lg:p-5 space-y-4">
        <header className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-[18px] font-semibold text-ink-primary leading-tight">{t('nav.dashboard')}</h1>
            <p className="text-[12px] text-ink-tertiary">{t('nav.dashboard.desc')} · {t('topbar.simBadge')}</p>
          </div>
        </header>

        <Card className="!py-3"><SystemVitalsBar /></Card>

        <div className="grid gap-4 lg:grid-cols-[264px_minmax(0,1fr)]">
          <div className="space-y-4">
            <ScenarioLauncher className="!w-full" />
          </div>
          <div className="space-y-4 min-w-0">
            <Card><KpiStrip /></Card>
            <Card><RiskSectorBar /></Card>
          </div>
        </div>

        <Card><AiAnalysisCard /></Card>

        <div className="grid gap-4 xl:grid-cols-2">
          <Card className="h-[520px] !p-0 overflow-hidden"><ReasoningPanel /></Card>
          <Card className="h-[520px]"><RecommendationsBoard /></Card>
        </div>

        <Card className="h-[300px] !p-0 overflow-hidden"><FeedRail /></Card>
      </div>
    </div>
  );
}
