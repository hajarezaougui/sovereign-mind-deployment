import type { StateCreator } from 'zustand';
import type { Reasoning } from '@/domain/models/types';
import type { StoreState } from '@/state/types';

export interface ReasoningSlice {
  reasonings: Reasoning[];
  activeReasoningId: string | null;
  pushReasoning: (r: Reasoning) => void;
  setActiveReasoning: (id: string | null) => void;
  clearReasonings: () => void;
}

export const createReasoningSlice: StateCreator<
  StoreState,
  [['zustand/immer', never]],
  [],
  ReasoningSlice
> = (set) => ({
  reasonings: [],
  activeReasoningId: null,

  pushReasoning: (r) =>
    set((s) => {
      if (s.reasonings.some((x) => x.id === r.id)) return;
      s.reasonings.unshift(r);
      s.activeReasoningId = r.id;
    }),

  setActiveReasoning: (id) =>
    set((s) => {
      s.activeReasoningId = id;
    }),

  clearReasonings: () =>
    set((s) => {
      s.reasonings = [];
      s.activeReasoningId = null;
    }),
});
