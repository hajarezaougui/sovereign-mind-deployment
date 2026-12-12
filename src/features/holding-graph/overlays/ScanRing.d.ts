interface ScanRingProps {
    /** Origin in graph coordinates (React Flow space) */
    origin: {
        x: number;
        y: number;
    } | null;
    /** Distinguishes repeated scans so the animation re-runs */
    scanId: string | null;
}
/**
 * ScanRing — one-shot expanding concentric ring emitted from the entry node
 * when a high-severity event lands. Anchored to graph coordinates and
 * projected through React Flow's viewport so it follows pan/zoom.
 */
export declare function ScanRing({ origin, scanId }: ScanRingProps): import("react/jsx-runtime").JSX.Element | null;
export {};
