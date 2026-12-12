import { memo } from 'react';
import type { NodeProps } from 'reactflow';
import type { Entity, Severity } from '@/domain/models/types';
import { Sparkline } from '@/design-system/data-viz/Sparkline';
import { RiskLevelIndicator } from '@/design-system/data-viz/RiskLevelIndicator';
import { DeltaBadge } from '@/design-system/data-viz/DeltaBadge';
import { NodeFrame } from './NodeFrame';
import { sectorAccent, sectorIcon, subEntityIconBySector } from './nodeStyles';
import { formatCurrency } from '@/lib/format';

export interface EntityNodeData {
  entity: Entity;
  impactSeverity?: Severity;
  selected?: boolean;
  dimmed?: boolean;
  highlighted?: boolean;
  scanning?: boolean;
  /** A stable but deterministic 12-point series for the sparkline */
  spark?: number[];
  /** A stable delta to display in % */
  delta?: number;
  /** Risk severity used by the bar indicator (defaults to impactSeverity) */
  riskSeverity?: Severity;
}

// ─── Holding (level 0) ───────────────────────────────────────────────────
export const HoldingNode = memo(function HoldingNode({ data }: NodeProps<EntityNodeData>) {
  const { entity, impactSeverity, selected, dimmed, highlighted, scanning, spark, delta = 1.4, riskSeverity } = data;
  const Icon = sectorIcon[entity.sector];

  return (
    <NodeFrame
      icon={Icon}
      title={entity.name}
      subtitle="Holding · consolidating"
      accent="neutral"
      size="xl"
      kind="holding"
      impactSeverity={impactSeverity}
      selected={selected}
      dimmed={dimmed}
      highlighted={highlighted}
      scanning={scanning}
      footer={
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] uppercase tracking-wider text-ink-tertiary">Group risk</span>
          <RiskLevelIndicator severity={riskSeverity ?? impactSeverity ?? 'info'} />
        </div>
      }
    >
      <div className="flex items-end justify-between gap-2">
        <div>
          <div className="flex items-baseline gap-2">
            <span className="text-[16px] font-semibold tabular-nums text-ink-primary tracking-tight">
              {formatCurrency(entity.kpi.revenueMUSD * 1_000_000, 'USD')}
            </span>
            <DeltaBadge value={delta} />
          </div>
          <div className="text-[10.5px] text-ink-tertiary uppercase tracking-wider">Group revenue · TTM</div>
        </div>
        {spark && <Sparkline data={spark} tone="intel" width={64} height={26} />}
      </div>
    </NodeFrame>
  );
});

// ─── Subsidiary (level 1) ────────────────────────────────────────────────
export const SubsidiaryNode = memo(function SubsidiaryNode({ data }: NodeProps<EntityNodeData>) {
  const { entity, impactSeverity, selected, dimmed, highlighted, scanning, spark, delta = 0.6, riskSeverity } = data;
  const Icon = sectorIcon[entity.sector];

  return (
    <NodeFrame
      icon={Icon}
      title={entity.shortName}
      subtitle={`${entity.sector} · ${entity.geography}`}
      accent={sectorAccent[entity.sector]}
      size="lg"
      kind="subsidiary"
      impactSeverity={impactSeverity}
      selected={selected}
      dimmed={dimmed}
      highlighted={highlighted}
      scanning={scanning}
      footer={<RiskLevelIndicator severity={riskSeverity ?? impactSeverity ?? 'info'} compact />}
    >
      <div className="flex items-end justify-between gap-2">
        <div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-[12.5px] font-semibold tabular-nums text-ink-primary">
              {formatCurrency(entity.kpi.revenueMUSD * 1_000_000, 'USD')}
            </span>
            <DeltaBadge value={delta} />
          </div>
          <div className="text-[9.5px] text-ink-tertiary uppercase tracking-wider">Revenue</div>
        </div>
        {spark && <Sparkline data={spark} tone="intel" width={54} height={20} />}
      </div>
    </NodeFrame>
  );
});

// ─── Infrastructure (level 2 — operational sub-entities) ─────────────────
export const InfrastructureNode = memo(function InfrastructureNode({ data }: NodeProps<EntityNodeData>) {
  const { entity, impactSeverity, selected, dimmed, highlighted, scanning, riskSeverity } = data;
  const Icon = subEntityIconBySector[entity.sector];

  return (
    <NodeFrame
      icon={Icon}
      title={entity.shortName}
      subtitle={entity.geography}
      accent={sectorAccent[entity.sector]}
      size="sm"
      kind="infrastructure"
      impactSeverity={impactSeverity}
      selected={selected}
      dimmed={dimmed}
      highlighted={highlighted}
      scanning={scanning}
      footer={<RiskLevelIndicator severity={riskSeverity ?? impactSeverity ?? 'info'} compact />}
    >
      <div className="flex items-baseline justify-between gap-1.5">
        <span className="text-[11.5px] font-semibold tabular-nums text-ink-primary">
          {formatCurrency(entity.kpi.revenueMUSD * 1_000_000, 'USD', true)}
        </span>
        <span className="text-[9.5px] uppercase tracking-wider text-ink-tertiary">
          {entity.kpi.ebitdaMarginPct.toFixed(0)}% EBITDA
        </span>
      </div>
    </NodeFrame>
  );
});
