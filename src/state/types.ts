// Combined store-state type — extracted into its own module so each slice
// can target the WHOLE store via `StateCreator<StoreState, ..., SliceShape>`
// without producing a circular value-import with `store.ts`. Type-only.

import type { EventsSlice } from './slices/eventsSlice';
import type { ReasoningSlice } from './slices/reasoningSlice';
import type { RecommendationsSlice } from './slices/recommendationsSlice';
import type { GraphSlice } from './slices/graphSlice';
import type { UiSlice } from './slices/uiSlice';
import type { OrchestrationSlice } from './slices/orchestrationSlice';

export type StoreState = EventsSlice &
  ReasoningSlice &
  RecommendationsSlice &
  GraphSlice &
  UiSlice &
  OrchestrationSlice & {
    resetAll: () => void;
  };
