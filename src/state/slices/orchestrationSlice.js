const initialOffsets = { exposureIndex: 0, activeThreats: 0, opportunities: 0, aiConfidence: 0 };
export const createOrchestrationSlice = (set) => ({
    activeScenarioId: null,
    scenarioStatus: 'idle',
    scenarioProgress: 0,
    ambientActive: false,
    systemMessage: null,
    kpiOffsets: { ...initialOffsets },
    setScenarioState: (id, status) => set((s) => {
        s.activeScenarioId = id;
        s.scenarioStatus = status;
        if (status === 'idle' || status === 'complete')
            s.scenarioProgress = status === 'complete' ? 1 : 0;
    }),
    setScenarioProgress: (p) => set((s) => {
        s.scenarioProgress = Math.max(0, Math.min(1, p));
    }),
    setAmbientActive: (v) => set((s) => {
        s.ambientActive = v;
    }),
    setSystemMessage: (m) => set((s) => {
        s.systemMessage = m;
    }),
    applyKpiOffset: (field, delta) => set((s) => {
        s.kpiOffsets[field] += delta;
    }),
    clearOrchestration: () => set((s) => {
        s.activeScenarioId = null;
        s.scenarioStatus = 'idle';
        s.scenarioProgress = 0;
        s.systemMessage = null;
        s.kpiOffsets = { ...initialOffsets };
    }),
});
