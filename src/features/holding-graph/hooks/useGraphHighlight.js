import { useMemo } from 'react';
import { useStore } from '@/state/store';
import { useGraphAdjacency } from './useGraphAdjacency';
/**
 * useGraphHighlight — derives, for every node, whether it should be
 * highlighted (connected to the current focus) or dimmed (not connected).
 *
 * Selection wins over hover. When there is no focus, nothing is dimmed.
 */
export function useGraphHighlight() {
    const selectedId = useStore((s) => s.selectedEntityId);
    const hoveredId = useStore((s) => s.hoveredEntityId);
    const adjacency = useGraphAdjacency();
    const focusId = selectedId ?? hoveredId ?? null;
    const connected = useMemo(() => {
        if (!focusId)
            return null;
        const set = new Set([focusId]);
        adjacency.get(focusId)?.forEach((id) => set.add(id));
        return set;
    }, [focusId, adjacency]);
    return {
        focusId,
        isFocused: (id) => id === focusId,
        isConnected: (id) => Boolean(connected?.has(id)),
        shouldDim: (id) => Boolean(connected && !connected.has(id)),
    };
}
