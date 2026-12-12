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
export declare const externalAnchors: ExternalAnchor[];
export declare const anchorsById: Record<string, ExternalAnchor>;
