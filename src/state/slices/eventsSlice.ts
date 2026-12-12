import type { StateCreator } from 'zustand';
import type { NewsEvent } from '@/domain/models/types';
import type { StoreState } from '@/state/types';

export interface EventsSlice {
  events: NewsEvent[];
  pushEvent: (e: NewsEvent) => void;
  clearEvents: () => void;
}

const MAX_EVENTS = 80;

export const createEventsSlice: StateCreator<
  StoreState,
  [['zustand/immer', never]],
  [],
  EventsSlice
> = (set) => ({
  events: [],

  pushEvent: (e) =>
    set((s) => {
      // Deduplicate by id (events may be re-emitted in scenario replays)
      if (s.events.some((x) => x.id === e.id)) return;
      s.events.unshift(e);
      if (s.events.length > MAX_EVENTS) s.events.length = MAX_EVENTS;
    }),

  clearEvents: () =>
    set((s) => {
      s.events = [];
    }),
});
