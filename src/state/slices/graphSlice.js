const EDGE_TTL_MS = 4000;
export const createGraphSlice = (set, get) => ({
    selectedEntityId: null,
    hoveredEntityId: null,
    viewMode: 'ownership',
    impactedEntities: {},
    edgeImpacts: {},
    selectEntity: (id) => set((s) => {
        s.selectedEntityId = id;
    }),
    hoverEntity: (id) => set((s) => {
        s.hoveredEntityId = id;
    }),
    setViewMode: (mode) => set((s) => {
        s.viewMode = mode;
    }),
    applyPropagation: (steps) => {
        steps.forEach((step) => {
            // Schedule via setTimeout — outside of immer's draft so we can mutate later
            setTimeout(() => {
                set((draft) => {
                    draft.impactedEntities[step.toEntityId] = {
                        severity: step.severity,
                        appliedAt: Date.now(),
                        weight: step.weight,
                    };
                    const edgeKey = `${step.fromEntityId}->${step.toEntityId}`;
                    draft.edgeImpacts[edgeKey] = {
                        severity: step.severity,
                        startedAt: Date.now(),
                        ttlMs: EDGE_TTL_MS,
                    };
                });
                // auto-clear edge after TTL
                setTimeout(() => {
                    set((draft) => {
                        delete draft.edgeImpacts[`${step.fromEntityId}->${step.toEntityId}`];
                    });
                }, EDGE_TTL_MS);
            }, step.delayMs);
        });
        // keep get() reachable for future cancellation hook
        void get;
    },
    clearImpactedEdge: (key) => set((s) => {
        delete s.edgeImpacts[key];
    }),
    clearGraphState: () => set((s) => {
        s.impactedEntities = {};
        s.edgeImpacts = {};
        s.selectedEntityId = null;
        s.hoveredEntityId = null;
    }),
});
