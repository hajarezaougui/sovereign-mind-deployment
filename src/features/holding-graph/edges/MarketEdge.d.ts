import { type EdgeProps } from 'reactflow';
import { type EdgeImpactData } from './edgeUtils';
/**
 * MarketEdge — dotted, lightest weight. For direct market dependencies
 * (commodity benchmark, FX rate) where the relationship is informational
 * rather than structural.
 */
export declare const MarketEdge: import("react").NamedExoticComponent<EdgeProps<EdgeImpactData>>;
