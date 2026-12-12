import type { NewsEvent, PropagationStep, Severity } from '@/domain/models/types';
import { exposureScore, isMateriallyExposed } from '@/domain/scoring/exposureScore';
import { escalatedSeverity } from '@/domain/scoring/confidenceModel';
import { bfsDistances, getEntity, resolveEntryNode } from './graphTopology';
import { entities } from '@/mock/entities';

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
export function computePropagation(
  event: NewsEvent,
  opts: ComputeOptions = {},
): PropagationResult {
  const { hopDelayMs = 350, maxImpacted = 10 } = opts;

  const entry = resolveEntryNode(event.sector);
  // Use the entry node as the BFS origin so distances reflect propagation depth.
  const distances = bfsDistances(entry.id);

  // Score every entity
  const scored = entities
    .filter((e) => e.id !== entry.id) // entry node is handled as a separate first step
    .map((entity) => {
      const dist = distances.get(entity.id) ?? Infinity;
      const score = exposureScore({
        event,
        entity,
        graphDistance: Number.isFinite(dist) ? dist : 4,
      });
      return { entity, score, dist: Number.isFinite(dist) ? dist : 4 };
    })
    .filter((x) => isMateriallyExposed(x.score))
    .sort((a, b) => {
      if (a.dist !== b.dist) return a.dist - b.dist;
      return b.score - a.score;
    })
    .slice(0, maxImpacted);

  const steps: PropagationStep[] = [];

  // 1. Entry node — fire immediately
  steps.push({
    fromEntityId: entities.find((e) => e.level === 0)!.id,
    toEntityId: entry.id,
    delayMs: 0,
    severity: event.severity,
    weight: 1,
  });

  // 2. Cascading impacts
  scored.forEach((x, i) => {
    const sev: Severity = escalatedSeverity(event.severity, x.score);
    const parent = x.entity.parentId ? getEntity(x.entity.parentId) : entry;
    const fromId = parent?.id ?? entry.id;
    // Stagger by hop distance + small per-position increment for nice visual rhythm
    const delayMs = x.dist * hopDelayMs + i * 80;
    steps.push({
      fromEntityId: fromId,
      toEntityId: x.entity.id,
      delayMs,
      severity: sev,
      weight: x.score,
    });
  });

  return {
    entryNodeId: entry.id,
    steps,
    impactedEntityIds: [entry.id, ...scored.map((x) => x.entity.id)],
  };
}
