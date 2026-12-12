import { motion } from 'framer-motion';
import { useStore } from '@/state/store';

/**
 * RiskSectorBar — a slim strip between the KPI cards and the holding graph
 * showing the current risk exposure level for each major sector.
 *
 * Bars animate from baseline (≈10) up to their computed risk level as the
 * scenario propagates. This creates a visible, live "sector heat" effect.
 */

interface SectorConfig {
  id: string;
  label: string;
  hue: number;
  sat: number;
  entityIds: string[];
  baseline: number; // 0-100, displayed when no impact
}

const SECTORS: SectorConfig[] = [
  { id: 'financial',  label: 'Financier',   hue: 218, sat: 65, entityIds: ['cih-bank', 'cdg-capital', 'rcar', 'cdg-invest'], baseline: 18 },
  { id: 'realestate', label: 'Immobilier',  hue: 255, sat: 50, entityIds: ['cgi'],                                            baseline: 14 },
  { id: 'industrial', label: 'Industriel',  hue: 212, sat: 52, entityIds: ['medz'],                                           baseline: 12 },
  { id: 'holding',    label: 'Holding',     hue: 172, sat: 58, entityIds: ['cdg'],                                            baseline: 10 },
];

function computeRisk(entityIds: string[], impacted: Record<string, { severity: string; weight: number }>, baseline: number): number {
  const hits = entityIds.filter((id) => impacted[id]);
  if (hits.length === 0) return baseline;

  const maxWeight = Math.max(...hits.map((id) => impacted[id]?.weight ?? 0));
  const severityBonus = hits.some((id) => {
    const sev = impacted[id]?.severity;
    return sev === 'critical' || sev === 'elevated';
  }) ? 12 : 0;

  return Math.min(96, baseline + maxWeight * 78 + severityBonus);
}

export function RiskSectorBar() {
  const impactedEntities = useStore((s) => s.impactedEntities);

  return (
    <div className="h-9 px-5 flex items-center gap-5 border-b border-hairline/50 bg-surface/30 shrink-0">

      <span className="text-[9px] uppercase tracking-widest text-ink-disabled font-medium shrink-0 pr-2">
        Sector Exposure
      </span>

      {SECTORS.map((sector, i) => {
        const risk = computeRisk(sector.entityIds, impactedEntities, sector.baseline);
        const isHot = risk > 40;

        return (
          <motion.div
            key={sector.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: i * 0.06, duration: 0.4 }}
            className="flex items-center gap-2 flex-1 min-w-0"
          >
            {/* Label */}
            <span
              className="text-[9px] uppercase tracking-wider font-semibold shrink-0"
              style={{ color: `hsl(${sector.hue}deg, ${sector.sat}%, ${isHot ? 58 : 48}%)` }}
            >
              {sector.label}
            </span>

            {/* Bar track */}
            <div className="risk-track flex-1 min-w-[24px]">
              <motion.div
                className="h-full rounded-full"
                style={{
                  background: `linear-gradient(to right, hsl(${sector.hue}deg ${sector.sat}% 62% / 0.6), hsl(${sector.hue}deg ${sector.sat}% 52%))`,
                }}
                animate={{ width: `${risk}%` }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>

            {/* Numeric value */}
            <motion.span
              className="text-[9.5px] font-mono tabular-nums shrink-0 w-5 text-right"
              style={{ color: `hsl(${sector.hue}deg ${sector.sat}% ${isHot ? 52 : 44}%)` }}
              animate={{ opacity: 1 }}
            >
              {Math.round(risk)}
            </motion.span>
          </motion.div>
        );
      })}
    </div>
  );
}
