import { type EdgeProps } from 'reactflow';
import { type EdgeImpactData } from './edgeUtils';
/**
 * ExposureEdge — dashed line. Represents non-structural sensitivities such
 * as commodity exposure, FX exposure, supply-chain sensitivity. Lighter
 * visual weight than OperationalEdge.
 */
export declare const ExposureEdge: import("react").NamedExoticComponent<EdgeProps<EdgeImpactData>>;
