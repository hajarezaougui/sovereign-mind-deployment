/**
 * useGraphAdjacency — returns a memoised Map<id, Set<id>> covering BOTH:
 *  - ownership edges (derived from entities[].parentId)
 *  - relationship edges (declared in /data/relationships.ts)
 *
 * Used by the hover/select highlight system to dim non-related elements.
 */
export declare function useGraphAdjacency(): Map<string, Set<string>>;
