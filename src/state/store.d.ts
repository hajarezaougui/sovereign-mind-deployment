import type { StoreState } from './types';
export type { StoreState };
export declare const useStore: import("zustand").UseBoundStore<Omit<import("zustand").StoreApi<StoreState>, "setState"> & {
    setState(nextStateOrUpdater: StoreState | Partial<StoreState> | ((state: import("immer").WritableDraft<StoreState>) => void), shouldReplace?: false): void;
    setState(nextStateOrUpdater: StoreState | ((state: import("immer").WritableDraft<StoreState>) => void), shouldReplace: true): void;
}>;
