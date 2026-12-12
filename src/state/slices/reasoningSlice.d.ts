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
export declare const createReasoningSlice: StateCreator<StoreState, [
    ['zustand/immer', never]
], [
], ReasoningSlice>;
