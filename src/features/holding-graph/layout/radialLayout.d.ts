import type { Entity } from '@/domain/models/types';
import { type ExternalAnchor } from '../data/externalAnchors';
/**
 * Radial layout — three concentric belts around the holding:
 *
 *   Belt 0 : holding (centre)
 *   Belt 1 : level-1 subsidiaries, evenly spaced
 *   Belt 2 : level-2 sub-entities, clustered around their parent
 *   Belt 3 : external anchors (markets, risks, exposure clusters)
 *
 * Positions are absolute pixel coordinates expected by React Flow.
 */
export interface PositionedItem {
    id: string;
    position: {
        x: number;
        y: number;
    };
    kind: 'entity' | 'anchor';
    entity?: Entity;
    anchor?: ExternalAnchor;
}
export declare function computeRadialLayout(): PositionedItem[];
