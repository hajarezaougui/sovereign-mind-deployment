import type { Sector, Severity } from '@/domain/models/types';

/**
 * External anchors — non-entity nodes representing the "world" the holding
 * is exposed to. These give the graph its credibility: the platform doesn't
 * just see internal structure, it sees the EXTERNAL forces acting on it.
 *
 * Three families:
 *  - market    : commodities, FX pairs, equity indices
 *  - risk      : institutional, regulatory, geopolitical
 *  - exposure  : aggregate financial exposures (debt service, working capital)
 *
 * They appear in the outer ring of the graph.
 */

export type AnchorKind = 'market' | 'risk' | 'exposure';

export interface ExternalAnchor {
  id: string;
  kind: AnchorKind;
  label: string;
  shortLabel: string;
  /** Sub-tag — e.g. "Commodity · USD", "Geopolitics", "FX" */
  sublabel: string;
  /** Optional related sector — used for layout proximity */
  sector?: Sector;
  /** Indicative latest value (for the chip), already pre-formatted */
  reading: string;
  /** Last 12 samples for the sparkline */
  spark: number[];
  /** Baseline state */
  baseSeverity: Severity;
  /** Short risk note */
  note: string;
}

function noisy(base: number, drift: number, jitter = 0.6): number[] {
  const arr: number[] = [];
  let v = base;
  for (let i = 0; i < 12; i++) {
    v += drift + (Math.random() - 0.5) * jitter;
    arr.push(Number(v.toFixed(2)));
  }
  return arr;
}

export const externalAnchors: ExternalAnchor[] = [
  {
    id: 'anchor-brent',
    kind: 'market',
    label: 'Brent Crude',
    shortLabel: 'BRENT',
    sublabel: 'Commodity · USD',
    sector: 'energy',
    reading: '$87.40',
    spark: noisy(82, 0.45, 0.8),
    baseSeverity: 'watch',
    note: 'Front-month, flattening curve',
  },
  {
    id: 'anchor-tnd',
    kind: 'market',
    label: 'TND / USD',
    shortLabel: 'TND',
    sublabel: 'FX rate',
    sector: 'financial-services',
    reading: '3.108',
    spark: noisy(3.05, 0.005, 0.012),
    baseSeverity: 'info',
    note: 'Drifting weaker, central bank monitoring',
  },
  {
    id: 'anchor-eur',
    kind: 'market',
    label: 'EUR / USD',
    shortLabel: 'EUR',
    sublabel: 'FX rate',
    sector: 'financial-services',
    reading: '1.0832',
    spark: noisy(1.08, 0, 0.003),
    baseSeverity: 'info',
    note: 'Range-bound ahead of ECB',
  },
  {
    id: 'anchor-wheat',
    kind: 'market',
    label: 'Wheat futures',
    shortLabel: 'WHEAT',
    sublabel: 'Commodity · USD/bu',
    sector: 'agribusiness',
    reading: '612',
    spark: noisy(600, 0.6, 5),
    baseSeverity: 'info',
    note: 'Black Sea export window stable',
  },
  {
    id: 'anchor-steel',
    kind: 'market',
    label: 'HRC Steel EU',
    shortLabel: 'STEEL',
    sublabel: 'Commodity · €/t',
    sector: 'industrial',
    reading: '712',
    spark: noisy(720, -0.7, 6),
    baseSeverity: 'watch',
    note: 'Soft on weak German PMI',
  },
  {
    id: 'risk-opec',
    kind: 'risk',
    label: 'OPEC+ policy',
    shortLabel: 'OPEC+',
    sublabel: 'Institutional · supply',
    sector: 'energy',
    reading: 'Tight',
    spark: noisy(70, 0.4, 2),
    baseSeverity: 'elevated',
    note: 'Latest cut: 1.0 Mbpd voluntary',
  },
  {
    id: 'risk-eu-reg',
    kind: 'risk',
    label: 'EU export controls',
    shortLabel: 'EU REG',
    sublabel: 'Regulatory · industrial',
    sector: 'industrial',
    reading: 'Watch',
    spark: noisy(40, 0.1, 1),
    baseSeverity: 'watch',
    note: 'Draft tightening under Council review',
  },
  {
    id: 'risk-mena-geo',
    kind: 'risk',
    label: 'MENA geopolitics',
    shortLabel: 'MENA GEO',
    sublabel: 'Geopolitical · regional',
    sector: 'holding',
    reading: 'Stable',
    spark: noisy(50, 0, 1.5),
    baseSeverity: 'info',
    note: 'Diplomatic agenda constructive',
  },
  {
    id: 'exposure-usd-debt',
    kind: 'exposure',
    label: 'USD debt service',
    shortLabel: 'USD DEBT',
    sublabel: 'Aggregate · group',
    sector: 'financial-services',
    reading: '$680M',
    spark: noisy(80, 0.05, 0.3),
    baseSeverity: 'watch',
    note: 'Refi window opens Q2',
  },
];

export const anchorsById = Object.fromEntries(externalAnchors.map((a) => [a.id, a])) as Record<string, ExternalAnchor>;
