import type { EventsSlice } from './slices/eventsSlice';
import type { ReasoningSlice } from './slices/reasoningSlice';
import type { RecommendationsSlice } from './slices/recommendationsSlice';
import type { GraphSlice } from './slices/graphSlice';
import type { UiSlice } from './slices/uiSlice';
import type { OrchestrationSlice } from './slices/orchestrationSlice';
export type StoreState = EventsSlice & ReasoningSlice & RecommendationsSlice & GraphSlice & UiSlice & OrchestrationSlice & {
    resetAll: () => void;
};
