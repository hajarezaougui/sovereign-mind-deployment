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
export declare const createGraphSlice: StateCreator<StoreState, [
    ['zustand/immer', never]
], [
], GraphSlice>;
