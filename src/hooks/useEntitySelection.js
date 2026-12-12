import { useCallback } from 'react';
import { useStore } from '@/state/store';
import { entitiesById } from '@/mock/entities';
/**
 * useEntitySelection — sugar around the graph slice for working with the
 * currently-selected entity. Returns the full entity object (or null) and
 * setter callbacks. Consumers don't need to remember the selector shape.
 */
export function useEntitySelection() {
    const selectedId = useStore((s) => s.selectedEntityId);
    const hoveredId = useStore((s) => s.hoveredEntityId);
    const selectEntity = useStore((s) => s.selectEntity);
    const hoverEntity = useStore((s) => s.hoverEntity);
    const impactedEntities = useStore((s) => s.impactedEntities);
    const selectedEntity = selectedId ? entitiesById[selectedId] : null;
    const hoveredEntity = hoveredId ? entitiesById[hoveredId] : null;
    const selectedImpact = selectedId ? impactedEntities[selectedId] ?? null : null;
    const clear = useCallback(() => selectEntity(null), [selectEntity]);
    return {
        selectedId,
        selectedEntity,
        hoveredId,
        hoveredEntity,
        selectedImpact,
        select: selectEntity,
        hover: hoverEntity,
        clear,
    };
}
