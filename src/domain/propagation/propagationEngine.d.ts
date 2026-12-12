import type { NewsEvent, PropagationStep } from '@/domain/models/types';
export interface PropagationResult {
    entryNodeId: string;
    steps: PropagationStep[];
    impactedEntityIds: string[];
}
interface ComputeOptions {
    /** Multiplier on the natural delay between hops, in ms */
    hopDelayMs?: number;
    /** Cap on number of impacted entities — keeps the visual digestible */
    maxImpacted?: number;
}
/**
 * propagationEngine — given an event, computes which entities are impacted
 * and in what order. Output is a flat list of `PropagationStep` that can be
 * fed directly to the graph store (`applyPropagation`).
 *
 * Algorithm:
 *  1. Resolve the entry node from the event's sector.
 *  2. BFS from holding root → all entities. Compute graph distance.
 *  3. For each entity, compute `exposureScore`.
 *  4. Keep materially exposed entities (score ≥ 0.25), capped at `maxImpacted`.
 *  5. Order them by (distance asc, score desc).
 *  6. Emit one step per impacted entity, with stagger = hop distance × hopDelayMs.
 */
export declare function computePropagation(event: NewsEvent, opts?: ComputeOptions): PropagationResult;
export {};
