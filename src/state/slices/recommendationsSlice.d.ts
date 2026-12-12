import type { StateCreator } from 'zustand';
import type { Recommendation, RecommendationStatus } from '@/domain/models/types';
import type { StoreState } from '@/state/types';
export interface RecommendationsSlice {
    recommendations: Recommendation[];
    pushRecommendation: (r: Recommendation) => void;
    setRecoStatus: (id: string, status: RecommendationStatus) => void;
    clearRecommendations: () => void;
}
export declare const createRecommendationsSlice: StateCreator<StoreState, [
    ['zustand/immer', never]
], [
], RecommendationsSlice>;
