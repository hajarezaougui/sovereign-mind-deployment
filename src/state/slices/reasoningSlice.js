export const createReasoningSlice = (set) => ({
    reasonings: [],
    activeReasoningId: null,
    pushReasoning: (r) => set((s) => {
        if (s.reasonings.some((x) => x.id === r.id))
            return;
        s.reasonings.unshift(r);
        s.activeReasoningId = r.id;
    }),
    setActiveReasoning: (id) => set((s) => {
        s.activeReasoningId = id;
    }),
    clearReasonings: () => set((s) => {
        s.reasonings = [];
        s.activeReasoningId = null;
    }),
});
