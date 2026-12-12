/**
 * useActiveReasoning — resolves the currently active reasoning object plus
 * convenient derivations (signals count, recommendations linked to it, etc.).
 * Centralised here so callers don't recompute selectors.
 */
export declare function useActiveReasoning(): {
    reasoning: import("../domain/models/types").Reasoning;
    linkedRecommendations: import("../domain/models/types").Recommendation[];
    activeId: string | null;
};
