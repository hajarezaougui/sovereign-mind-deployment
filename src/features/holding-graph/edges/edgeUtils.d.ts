import type { Severity } from '@/domain/models/types';
export interface EdgeImpactData {
    /** Active impact severity colouring the edge */
    impacted?: {
        severity: Severity;
        startedAt: number;
    };
    /** Whether the edge is highlighted by hover/select dependency-trace */
    highlighted?: boolean;
    /** Dim flag — non-related edge when something else is being explored */
    dimmed?: boolean;
}
export declare function resolveStroke(data: EdgeImpactData | undefined, baseColor: string): {
    stroke: string;
    width: number;
    opacity: number;
};
/**
 * Generate a stable React key for an SVG particle running along a path. The
 * animation lifetime is short and SVG <animateMotion> is best kept simple,
 * so we render a few alternating particles for an "always-on" data flow
 * feel on highlighted/impacted edges.
 */
export declare function particleOffsets(count: number, durationSec: number): {
    begin: string;
    r: number;
    opacity: number;
}[];
