import { memo } from 'react';
import type { NodeProps } from 'reactflow';
import type { Severity } from '@/domain/models/types';
import { Sparkline } from '@/design-system/data-viz/Sparkline';
import { RiskLevelIndicator } from '@/design-system/data-viz/RiskLevelIndicator';
import { NodeFrame } from './NodeFrame';
import { anchorKindAccent, anchorKindIcon } from './nodeStyles';
import type { ExternalAnchor } from '../data/externalAnchors';

export interface AnchorNodeData {
  anchor: ExternalAnchor;
  impactSeverity?: Severity;
  selected?: boolean;
  dimmed?: boolean;
  highlighted?: boolean;
  scanning?: boolean;
}

// ─── Market Dependency (commodities, FX) ────────────────────────────────
export const MarketDependencyNode = memo(function MarketDependencyNode({ data }: NodeProps<AnchorNodeData>) {
  const { anchor, impactSeverity, selected, dimmed, highlighted, scanning } = data;
  const Icon = anchorKindIcon.market;
  return (
    <NodeFrame
      icon={Icon}
      title={anchor.label}
      subtitle={anchor.sublabel}
      accent={anchorKindAccent.market}
      size="md"
      kind="market"
      impactSeverity={impactSeverity ?? anchor.baseSeverity}
      selected={selected}
      dimmed={dimmed}
      highlighted={highlighted}
      scanning={scanning}
      footer={<RiskLevelIndicator severity={impactSeverity ?? anchor.baseSeverity} compact />}
    >
      <div className="flex items-baseline justify-between gap-2">
        <div>
          <div className="text-[13px] font-semibold font-mono text-ink-primary tabular-nums">{anchor.reading}</div>
          <div className="text-[9.5px] uppercase tracking-wider text-ink-tertiary">latest</div>
        </div>
        <Sparkline data={anchor.spark} tone="intel" width={56} height={22} />
      </div>
    </NodeFrame>
  );
});

// ─── Risk Node (institutional, regulatory, geopolitical) ────────────────
export const RiskNode = memo(function RiskNode({ data }: NodeProps<AnchorNodeData>) {
  const { anchor, impactSeverity, selected, dimmed, highlighted, scanning } = data;
  const Icon = anchorKindIcon.risk;
  const sev = impactSeverity ?? anchor.baseSeverity;
  return (
    <NodeFrame
      icon={Icon}
      title={anchor.label}
      subtitle={anchor.sublabel}
      accent={anchorKindAccent.risk}
      size="md"
      kind="risk"
      impactSeverity={sev}
      selected={selected}
      dimmed={dimmed}
      highlighted={highlighted}
      scanning={scanning}
      footer={<RiskLevelIndicator severity={sev} compact />}
    >
      <div className="flex items-baseline justify-between gap-2">
        <div>
          <div className="text-[12px] font-medium text-ink-primary tracking-tight">{anchor.reading}</div>
          <div className="text-[9.5px] uppercase tracking-wider text-ink-tertiary">posture</div>
        </div>
        <Sparkline data={anchor.spark} tone="strategic" width={48} height={20} fillArea={false} />
      </div>
    </NodeFrame>
  );
});

// ─── Financial Exposure Node ────────────────────────────────────────────
export const FinancialExposureNode = memo(function FinancialExposureNode({ data }: NodeProps<AnchorNodeData>) {
  const { anchor, impactSeverity, selected, dimmed, highlighted, scanning } = data;
  const Icon = anchorKindIcon.exposure;
  const sev = impactSeverity ?? anchor.baseSeverity;
  return (
    <NodeFrame
      icon={Icon}
      title={anchor.label}
      subtitle={anchor.sublabel}
      accent={anchorKindAccent.exposure}
      size="md"
      kind="exposure"
      impactSeverity={sev}
      selected={selected}
      dimmed={dimmed}
      highlighted={highlighted}
      scanning={scanning}
      footer={<RiskLevelIndicator severity={sev} compact />}
    >
      <div className="flex items-baseline justify-between gap-2">
        <div>
          <div className="text-[13px] font-semibold font-mono text-ink-primary tabular-nums">{anchor.reading}</div>
          <div className="text-[9.5px] uppercase tracking-wider text-ink-tertiary">aggregate</div>
        </div>
        <Sparkline data={anchor.spark} tone="positive" width={56} height={22} />
      </div>
    </NodeFrame>
  );
});
