import { useEffect, useState } from 'react';
import { bus } from '@/realtime/RealtimeBus';
import { computeRadialLayout } from '../layout/radialLayout';
import { resolveEntryNode } from '@/domain/propagation/graphTopology';
const SCAN_LIFETIME_MS = 1600;
const NODE_SCAN_LIFETIME_MS = 1200;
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
export function useGraphScan() {
    const [state, setState] = useState({
        scanId: null,
        origin: null,
        scanningNodeIds: new Set(),
    });
    useEffect(() => {
        const layout = computeRadialLayout();
        const positions = new Map(layout.map((n) => [n.id, n.position]));
        const handle = (msg) => {
            if (msg.type !== 'event')
                return;
            const evt = msg.payload;
            if (evt.severity === 'info')
                return; // ambient noise does not trigger scans
            const entry = resolveEntryNode(evt.sector);
            const origin = positions.get(entry.id) ?? null;
            const scanId = `${evt.id}-${Date.now()}`;
            setState((prev) => ({
                scanId,
                origin,
                scanningNodeIds: new Set([entry.id, ...prev.scanningNodeIds]),
            }));
            // Clear the scan ring after lifetime
            setTimeout(() => {
                setState((prev) => (prev.scanId === scanId ? { ...prev, scanId: null, origin: null } : prev));
            }, SCAN_LIFETIME_MS);
            // Clear the per-node scanning flag a bit faster
            setTimeout(() => {
                setState((prev) => {
                    if (!prev.scanningNodeIds.has(entry.id))
                        return prev;
                    const next = new Set(prev.scanningNodeIds);
                    next.delete(entry.id);
                    return { ...prev, scanningNodeIds: next };
                });
            }, NODE_SCAN_LIFETIME_MS);
        };
        return bus.subscribe(handle);
    }, []);
    return state;
}
