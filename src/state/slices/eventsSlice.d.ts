import type { StateCreator } from 'zustand';
import type { NewsEvent } from '@/domain/models/types';
import type { StoreState } from '@/state/types';
export interface EventsSlice {
    events: NewsEvent[];
    pushEvent: (e: NewsEvent) => void;
    clearEvents: () => void;
}
export declare const createEventsSlice: StateCreator<StoreState, [
    ['zustand/immer', never]
], [
], EventsSlice>;
