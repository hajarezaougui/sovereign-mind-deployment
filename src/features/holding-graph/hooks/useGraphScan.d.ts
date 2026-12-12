interface ScanState {
    scanId: string | null;
    origin: {
        x: number;
        y: number;
    } | null;
    scanningNodeIds: Set<string>;
}
/**
 * useGraphScan — listens for incoming high-severity events and resolves a
 * scan origin (the entry node for that event), then publishes:
 *
 *  - `scanId`              : a fresh key for the ring overlay
 *  - `origin`              : graph coordinates for that node
 *  - `scanningNodeIds`     : ids of nodes currently in scan-beam state
 *
 * Critical because the cockpit feels far more "alive" when each event
 * triggers a perceptible system-wide reaction.
 */
export declare function useGraphScan(): ScanState;
export {};
