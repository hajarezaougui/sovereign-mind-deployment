import type { StateCreator } from 'zustand';
import type { StoreState } from '@/state/types';
export type ScenarioStatus = 'idle' | 'running' | 'paused' | 'complete';
export interface OrchestrationSlice {
    activeScenarioId: string | null;
    scenarioStatus: ScenarioStatus;
    scenarioProgress: number;
    ambientActive: boolean;
    systemMessage: string | null;
    kpiOffsets: {
        exposureIndex: number;
        activeThreats: number;
        opportunities: number;
        aiConfidence: number;
    };
    setScenarioState: (id: string | null, status: ScenarioStatus) => void;
    setScenarioProgress: (p: number) => void;
    setAmbientActive: (v: boolean) => void;
    setSystemMessage: (m: string | null) => void;
    applyKpiOffset: (field: keyof OrchestrationSlice['kpiOffsets'], delta: number) => void;
    clearOrchestration: () => void;
}
export declare const createOrchestrationSlice: StateCreator<StoreState, [
    ['zustand/immer', never]
], [
], OrchestrationSlice>;
