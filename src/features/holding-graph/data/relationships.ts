export type RelationshipKind =
  | 'operational'
  | 'exposure'
  | 'market'
  | 'supply'
  | 'financial';

export interface Relationship {
  from: string;
  to: string;
  kind: RelationshipKind;
  weight: number;
  label?: string;
}

export const relationships: Relationship[] = [
  // ─── Market dependencies ──────────────────────────────────────────────
  { from: 'medz', to: 'anchor-steel', kind: 'market', weight: 0.85, label: 'Industrial inputs' },
  { from: 'medz', to: 'anchor-brent', kind: 'exposure', weight: 0.5, label: 'Logistics fuel cost' },

  // ─── FX exposures ────────────────────────────────────────────────────
  { from: 'cih-bank', to: 'anchor-eur', kind: 'exposure', weight: 0.75, label: 'EUR lending book' },
  { from: 'cdg-capital', to: 'anchor-eur', kind: 'exposure', weight: 0.8, label: 'Capital markets' },
  { from: 'cgi', to: 'anchor-eur', kind: 'exposure', weight: 0.65, label: 'Project financing' },
  { from: 'rcar', to: 'anchor-eur', kind: 'exposure', weight: 0.6, label: 'EUR bond portfolio' },
  { from: 'cdg-invest', to: 'anchor-eur', kind: 'exposure', weight: 0.5, label: 'PE valuations' },

  // ─── Institutional risk channels ─────────────────────────────────────
  { from: 'risk-opec', to: 'anchor-brent', kind: 'market', weight: 1, label: 'Supply policy' },
  { from: 'risk-eu-reg', to: 'medz', kind: 'exposure', weight: 0.5, label: 'Equipment imports' },
  { from: 'risk-mena-geo', to: 'cdg', kind: 'exposure', weight: 0.35, label: 'Regional risk premium' },

  // ─── Aggregate financial exposure ────────────────────────────────────
  { from: 'exposure-usd-debt', to: 'cdg', kind: 'financial', weight: 0.65, label: 'Group debt service' },
  { from: 'exposure-usd-debt', to: 'cgi', kind: 'financial', weight: 0.5 },
  { from: 'exposure-usd-debt', to: 'cih-bank', kind: 'financial', weight: 0.4 },
];

export function buildAdjacency(): Map<string, Set<string>> {
  const map = new Map<string, Set<string>>();
  const add = (a: string, b: string) => {
    const s = map.get(a) ?? new Set<string>();
    s.add(b);
    map.set(a, s);
  };
  relationships.forEach((r) => {
    add(r.from, r.to);
    add(r.to, r.from);
  });
  return map;
}
