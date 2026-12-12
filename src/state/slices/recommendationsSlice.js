export const createRecommendationsSlice = (set) => ({
    recommendations: [],
    pushRecommendation: (r) => set((s) => {
        if (s.recommendations.some((x) => x.id === r.id))
            return;
        s.recommendations.unshift(r);
    }),
    setRecoStatus: (id, status) => set((s) => {
        const r = s.recommendations.find((x) => x.id === id);
        if (r)
            r.status = status;
    }),
    clearRecommendations: () => set((s) => {
        s.recommendations = [];
    }),
});
