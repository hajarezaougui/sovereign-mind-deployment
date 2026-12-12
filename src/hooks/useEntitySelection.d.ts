/**
 * useEntitySelection — sugar around the graph slice for working with the
 * currently-selected entity. Returns the full entity object (or null) and
 * setter callbacks. Consumers don't need to remember the selector shape.
 */
export declare function useEntitySelection(): {
    selectedId: string | null;
    selectedEntity: import("../domain/models/types").Entity | null;
    hoveredId: string | null;
    hoveredEntity: import("../domain/models/types").Entity | null;
    selectedImpact: import("../state/slices/graphSlice").ImpactedEntity | null;
    select: (id: string | null) => void;
    hover: (id: string | null) => void;
    clear: () => void;
};
