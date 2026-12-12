import type { Severity } from '@/domain/models/types';
interface DataFlowLineProps {
    /** Source and target as relative CSS coordinates (0..1 within an SVG viewBox) */
    from: {
        x: number;
        y: number;
    };
    to: {
        x: number;
        y: number;
    };
    severity?: Severity;
    /** Particle speed (seconds) */
    duration?: number;
    /** Render the underlying static stroke */
    showStroke?: boolean;
    /** Particle count along the path */
    particles?: number;
    width?: number;
    height?: number;
    className?: string;
}
/**
 * DataFlowLine — a low-level SVG primitive that draws a Bézier line between
 * two points with travelling particles. Used to depict "data is moving" in
 * lightweight contexts (mini reasoning diagrams, sidebar viz, popovers).
 *
 * For the main holding graph use the ImpactEdge component instead.
 */
export declare function DataFlowLine({ from, to, severity, duration, showStroke, particles, width, height, className, }: DataFlowLineProps): import("react/jsx-runtime").JSX.Element;
export {};
