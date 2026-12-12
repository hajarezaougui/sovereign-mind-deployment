import { type EdgeProps } from 'reactflow';
import { type EdgeImpactData } from './edgeUtils';
/**
 * OperationalEdge — solid structural/ownership line.
 *
 * Phase Finale upgrade:
 *   - 3-particle stream (staggered) when impacted, creating a light-flow effect
 *   - Trailing glow particle (large, low opacity) for depth
 *   - Faster cadence on critical vs elevated severity
 *   - Subtle base path glow when highlighted
 */
export declare const OperationalEdge: import("react").NamedExoticComponent<EdgeProps<EdgeImpactData>>;
