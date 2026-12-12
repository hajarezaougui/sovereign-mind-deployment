import type { StateCreator } from 'zustand';
import type { StoreState } from '@/state/types';

export type ScenarioStatus = 'idle' | 'running' | 'paused' | 'complete';

export interface OrchestrationSlice {
  // Scenario state
  activeScenarioId: string | null;
  scenarioStatus: ScenarioStatus;
  scenarioProgress: number; // 0..1

  // Ambient generator
  ambientActive: boolean;

  // System message (last toast)
  systemMessage: string | null;

  // KPI offsets — cumulative effect of live activity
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
  applyKpiOffset: (
    field: keyof OrchestrationSlice['kpiOffsets'],
    delta: number,
  ) => void;
  clearOrchestration: () => void;
}

const initialOffsets = { exposureIndex: 0, activeThreats: 0, opportunities: 0, aiConfidence: 0 };

export const createOrchestrationSlice: StateCreator<
  StoreState,
  [['zustand/immer', never]],
  [],
  OrchestrationSlice
> = (set) => ({
  activeScenarioId: null,
  scenarioStatus: 'idle',
  scenarioProgress: 0,
  ambientActive: false,
  systemMessage: null,
  kpiOffsets: { ...initialOffsets },

  setScenarioState: (id, status) =>
    set((s) => {
      s.activeScenarioId = id;
      s.scenarioStatus = status;
      if (status === 'idle' || status === 'complete') s.scenarioProgress = status === 'complete' ? 1 : 0;
    }),

  setScenarioProgress: (p) =>
    set((s) => {
      s.scenarioProgress = Math.max(0, Math.min(1, p));
    }),

  setAmbientActive: (v) =>
    set((s) => {
      s.ambientActive = v;
    }),

  setSystemMessage: (m) =>
    set((s) => {
      s.systemMessage = m;
    }),

  applyKpiOffset: (field, delta) =>
    set((s) => {
      s.kpiOffsets[field] += delta;
    }),

  clearOrchestration: () =>
    set((s) => {
      s.activeScenarioId = null;
      s.scenarioStatus = 'idle';
      s.scenarioProgress = 0;
      s.systemMessage = null;
      s.kpiOffsets = { ...initialOffsets };
    }),
});
