import { severityHex } from '@/design-system/tokens/severity';
export function resolveStroke(data, baseColor) {
    const impacted = data?.impacted;
    const highlighted = data?.highlighted;
    const dimmed = data?.dimmed;
    if (impacted) {
        return { stroke: severityHex[impacted.severity], width: 2, opacity: 1 };
    }
    if (highlighted) {
        return { stroke: severityHex.info, width: 1.6, opacity: 0.9 };
    }
    return {
        stroke: baseColor,
        width: 1.1,
        opacity: dimmed ? 0.18 : 0.55,
    };
}
/**
 * Generate a stable React key for an SVG particle running along a path. The
 * animation lifetime is short and SVG <animateMotion> is best kept simple,
 * so we render a few alternating particles for an "always-on" data flow
 * feel on highlighted/impacted edges.
 */
export function particleOffsets(count, durationSec) {
    return Array.from({ length: count }).map((_, i) => ({
        begin: `${(durationSec / count) * i}s`,
        r: i === 0 ? 3 : 2,
        opacity: i === 0 ? 1 : 0.55,
    }));
}
