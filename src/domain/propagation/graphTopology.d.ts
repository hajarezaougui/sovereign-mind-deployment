import type { Entity } from '@/domain/models/types';
export declare function getEntity(id: string): Entity | undefined;
export declare function getChildren(parentId: string): Entity[];
export declare function getDescendants(rootId: string): Entity[];
/** BFS — returns Map<entityId, distanceFromRoot>. Edges are owner→child. */
export declare function bfsDistances(rootId: string): Map<string, number>;
/**
 * Resolve the "entry node" for an event — the entity which most closely
 * matches the event's sector. Falls back to the holding root if no match.
 */
export declare function resolveEntryNode(sector?: Entity['sector']): Entity;
