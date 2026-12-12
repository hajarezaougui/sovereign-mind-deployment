import type { StateCreator } from 'zustand';
import type { PropagationStep, Severity } from '@/domain/models/types';
import type { StoreState } from '@/state/types';

export interface ImpactedEntity {
  severity: Severity;
  appliedAt: number;
  weight: number;
}

export interface EdgeImpact {
  severity: Severity;
  startedAt: number;
  ttlMs: number;
}

export type GraphViewMode = 'ownership' | 'exposure' | 'risk';

export interface GraphSlice {
  selectedEntityId: string | null;
  hoveredEntityId: string | null;
  viewMode: GraphViewMode;
  impactedEntities: Record<string, ImpactedEntity>;
  edgeImpacts: Record<string, EdgeImpact>;

  selectEntity: (id: string | null) => void;
  hoverEntity: (id: string | null) => void;
  setViewMode: (mode: GraphViewMode) => void;

  /** Apply a batch of propagation steps over their scheduled delays */
  applyPropagation: (steps: PropagationStep[]) => void;
  clearImpactedEdge: (key: string) => void;
  clearGraphState: () => void;
}

const EDGE_TTL_MS = 4000;

export const createGraphSlice: StateCreator<
  StoreState,
  [['zustand/immer', never]],
  [],
  GraphSlice
> = (set, get) => ({
  selectedEntityId: null,
  hoveredEntityId: null,
  viewMode: 'ownership',
  impactedEntities: {},
  edgeImpacts: {},

  selectEntity: (id) =>
    set((s) => {
      s.selectedEntityId = id;
    }),

  hoverEntity: (id) =>
    set((s) => {
      s.hoveredEntityId = id;
    }),

  setViewMode: (mode) =>
    set((s) => {
      s.viewMode = mode;
    }),

  applyPropagation: (steps) => {
    steps.forEach((step) => {
      // Schedule via setTimeout — outside of immer's draft so we can mutate later
      setTimeout(() => {
        set((draft) => {
          draft.impactedEntities[step.toEntityId] = {
            severity: step.severity,
            appliedAt: Date.now(),
            weight: step.weight,
          };
          const edgeKey = `${step.fromEntityId}->${step.toEntityId}`;
          draft.edgeImpacts[edgeKey] = {
            severity: step.severity,
            startedAt: Date.now(),
            ttlMs: EDGE_TTL_MS,
          };
        });

        // auto-clear edge after TTL
        setTimeout(() => {
          set((draft) => {
            delete draft.edgeImpacts[`${step.fromEntityId}->${step.toEntityId}`];
          });
        }, EDGE_TTL_MS);
      }, step.delayMs);
    });
    // keep get() reachable for future cancellation hook
    void get;
  },

  clearImpactedEdge: (key) =>
    set((s) => {
      delete s.edgeImpacts[key];
    }),

  clearGraphState: () =>
    set((s) => {
      s.impactedEntities = {};
      s.edgeImpacts = {};
      s.selectedEntityId = null;
      s.hoveredEntityId = null;
    }),
});
