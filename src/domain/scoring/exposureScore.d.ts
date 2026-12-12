import type { Entity, NewsEvent } from '@/domain/models/types';
interface ScoringContext {
    event: NewsEvent;
    entity: Entity;
    /** Number of edges between this entity and the closest directly-hit node */
    graphDistance?: number;
}
export declare function exposureScore({ event, entity, graphDistance }: ScoringContext): number;
/** Convenience predicate — is the entity meaningfully exposed? */
export declare function isMateriallyExposed(score: number): boolean;
export {};
