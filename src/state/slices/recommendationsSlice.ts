import type { StateCreator } from 'zustand';
import type { Recommendation, RecommendationStatus } from '@/domain/models/types';
import type { StoreState } from '@/state/types';

export interface RecommendationsSlice {
  recommendations: Recommendation[];
  pushRecommendation: (r: Recommendation) => void;
  setRecoStatus: (id: string, status: RecommendationStatus) => void;
  clearRecommendations: () => void;
}

export const createRecommendationsSlice: StateCreator<
  StoreState,
  [['zustand/immer', never]],
  [],
  RecommendationsSlice
> = (set) => ({
  recommendations: [],

  pushRecommendation: (r) =>
    set((s) => {
      if (s.recommendations.some((x) => x.id === r.id)) return;
      s.recommendations.unshift(r);
    }),

  setRecoStatus: (id, status) =>
    set((s) => {
      const r = s.recommendations.find((x) => x.id === id);
      if (r) r.status = status;
    }),

  clearRecommendations: () =>
    set((s) => {
      s.recommendations = [];
    }),
});
