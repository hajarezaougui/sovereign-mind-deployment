// ─── Combined Zustand store ────────────────────────────────────────────────
// Slices are kept in separate files for scalability. They are assembled here
// at the top level so every property remains directly readable from the root
// state — call-sites like `useStore(s => s.events)` keep working while new
// code can import slice types directly when convenient.
//
// `StoreState` lives in ./types.ts so each slice can target the full state
// without circular value-imports.

import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';

import { createEventsSlice } from './slices/eventsSlice';
import { createReasoningSlice } from './slices/reasoningSlice';
import { createRecommendationsSlice } from './slices/recommendationsSlice';
import { createGraphSlice } from './slices/graphSlice';
import { createUiSlice } from './slices/uiSlice';
import { createOrchestrationSlice } from './slices/orchestrationSlice';
import type { StoreState } from './types';

export type { StoreState };

export const useStore = create<StoreState>()(
  immer((set, get, api) => ({
    ...createEventsSlice(set, get, api),
    ...createReasoningSlice(set, get, api),
    ...createRecommendationsSlice(set, get, api),
    ...createGraphSlice(set, get, api),
    ...createUiSlice(set, get, api),
    ...createOrchestrationSlice(set, get, api),

    resetAll: () => {
      const fresh = get();
      fresh.clearEvents();
      fresh.clearReasonings();
      fresh.clearRecommendations();
      fresh.clearGraphState();
      fresh.clearOrchestration();
    },
  })),
);
