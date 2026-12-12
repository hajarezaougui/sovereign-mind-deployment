import { motion, AnimatePresence } from 'framer-motion';
import { Brain, TrendingDown, TrendingUp, X } from 'lucide-react';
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
  const reasonings        = useStore((s) => s.reasonings);
  const activeReasoningId = useStore((s) => s.activeReasoningId);
  const activeReasoning   = reasonings.find((r) => r.id === activeReasoningId) ?? reasonings[0];
  const reasoningImpact   = activeReasoning && entity
    ? activeReasoning.sections.impacts.find((imp) => imp.entityId === entity.id) ?? null
    : null;

  return (
    <AnimatePresence>
      {entity && (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.97 }}
          animate={{ opacity: 1, y: 0,  scale: 1    }}
          exit   ={{ opacity: 0, y: 10, scale: 0.97 }}
          transition={transitions.smoothShort}
          className="absolute bottom-4 left-4 z-10 w-[440px]"
        >
          <GlassPanel className="p-3.5 shadow-glass">

            {/* ── Entity header ───────────────────────────────────────── */}
            <div className="flex items-start gap-2.5">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <IntelligenceTag tone="neutral" size="sm">
                    {entity.level === 0 ? 'Holding' : entity.level === 1 ? 'Subsidiary' : 'Sub-entity'}
                  </IntelligenceTag>
                  <IntelligenceTag tone="intel" size="sm">{entity.sector}</IntelligenceTag>
                  <IntelligenceTag tone="neutral" size="sm">{entity.geography}</IntelligenceTag>
                  {impacted && (
                    <IntelligenceTag
                      tone={
                        impacted.severity === 'critical' ? 'critical'
                        : impacted.severity === 'elevated' ? 'strategic'
                        : 'watch'
                      }
                      dot
                      pulse
                      size="sm"
                    >
                      Impacted
                    </IntelligenceTag>
                  )}
                </div>
                <div className="text-[15px] font-semibold text-ink-primary leading-tight mb-0.5">
                  {entity.name}
                </div>
                <div className="text-[11px] text-ink-tertiary tabular-nums">
                  {entity.parentId
                    ? `${formatPercent(entity.ownership * 100, false)} owned · ${entity.currency}`
                    : `Group consolidating · ${entity.currency}`}
                </div>
              </div>
              <button
                onClick={clear}
                className="w-7 h-7 rounded-sm hover:bg-surface-2 text-ink-tertiary flex items-center justify-center shrink-0"
                aria-label="Close detail"
              >
                <X size={13} />
              </button>
            </div>

            {/* ── Financial metrics ────────────────────────────────────── */}
            <div className="grid grid-cols-3 gap-3 mt-3 pt-3 border-t border-hairline">
              <Metric label="Revenue"      value={formatCurrency(entity.kpi.revenueMUSD * 1_000_000, 'USD')} />
              <Metric label="EBITDA margin" value={`${entity.kpi.ebitdaMarginPct.toFixed(1)}%`} />
              <Metric label="Net debt"     value={formatCurrency(entity.kpi.netDebtMUSD * 1_000_000, 'USD')} />
            </div>

            {/* ── Risk level ───────────────────────────────────────────── */}
            {impacted && (
              <div className="mt-3 pt-3 border-t border-hairline flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-wider text-ink-tertiary">Risk level</span>
                <RiskLevelIndicator severity={impacted.severity} score={impacted.weight} showScore />
              </div>
            )}

            {/* ── AI Impact Assessment ─────────────────────────────────── */}
            <AnimatePresence>
              {reasoningImpact && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit   ={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="mt-3 pt-3 border-t border-hairline overflow-hidden"
                >
                  <div className="flex items-center gap-1.5 mb-2">
                    <Brain size={11} className="text-accent-intel" />
                    <span className="text-[9.5px] uppercase tracking-wider text-accent-intel font-semibold">
                      AI Impact Assessment
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <ImpactMetric
                      label="EBITDA est."
                      value={`${reasoningImpact.estimatedChangePct > 0 ? '+' : ''}${reasoningImpact.estimatedChangePct.toFixed(1)}%`}
                      negative={reasoningImpact.estimatedChangePct < 0}
                    />
                    <ImpactMetric label="Horizon" value={`${reasoningImpact.horizonDays}d`} />
                    <ImpactMetric label="Confidence" value={`${Math.round(reasoningImpact.confidence * 100)}%`} />
                  </div>

                  {/* confidence bar */}
                  <div className="mt-2 h-0.5 bg-surface-2 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${reasoningImpact.confidence * 100}%` }}
                      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full bg-accent-intel rounded-full"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* ── Commodity / FX exposures ─────────────────────────────── */}
            {(entity.exposures.commodities?.length || entity.exposures.fx?.length) ? (
              <div className="mt-2.5 flex flex-wrap gap-1">
                {entity.exposures.commodities?.map((c) => (
                  <span
                    key={c}
                    className="text-[10.5px] px-1.5 py-0.5 bg-surface-2 rounded-xs text-ink-secondary border border-hairline"
                  >
                    {c}
                  </span>
                ))}
                {entity.exposures.fx?.map((c) => (
                  <span
                    key={c}
                    className="text-[10.5px] px-1.5 py-0.5 bg-accent-intel/8 rounded-xs text-accent-intel border border-accent-intel/15 font-mono"
                  >
                    {c}
                  </span>
                ))}
              </div>
            ) : null}

          </GlassPanel>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[9.5px] uppercase tracking-wider text-ink-tertiary">{label}</div>
      <div className="text-[13px] font-mono font-medium text-ink-primary tabular-nums mt-0.5">{value}</div>
    </div>
  );
}

function ImpactMetric({ label, value, negative }: { label: string; value: string; negative?: boolean }) {
  return (
    <div className="bg-surface-2/60 rounded-sm px-2 py-1.5">
      <div className="text-[9px] uppercase tracking-wider text-ink-tertiary mb-0.5">{label}</div>
      <div
        className={cn(
          'text-[14px] font-mono font-bold tabular-nums',
          negative === true  ? 'text-accent-critical'
          : negative === false && value.startsWith('+') ? 'text-accent-positive'
          : 'text-ink-primary',
        )}
      >
        {value}
      </div>
    </div>
  );
}
