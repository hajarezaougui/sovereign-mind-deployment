import type { Entity, NewsEvent, Sector } from '@/domain/models/types';

/**
 * Returns an exposure score in [0..1] expressing how much an event is likely
 * to affect a given entity. Used by the propagation engine to decide which
 * entities to mark as impacted and how strongly.
 *
 * The model intentionally stays simple and readable — finance jurors care
 * about defensibility, not algorithmic complexity. The factors are:
 *
 *  - sector match (direct vs adjacent)
 *  - geographic overlap
 *  - commodity exposure (when event carries commodity hints)
 *  - graph distance from a directly impacted node (decay)
 */

const ADJACENT_SECTORS: Partial<Record<Sector, Sector[]>> = {
  energy: ['transport-logistics', 'industrial', 'agribusiness'],
  'transport-logistics': ['energy', 'agribusiness'],
  industrial: ['energy', 'transport-logistics'],
  agribusiness: ['energy', 'transport-logistics'],
  'financial-services': ['real-estate', 'industrial'],
  'real-estate': ['financial-services'],
  'tech-telecom': [],
  holding: [],
};

interface ScoringContext {
  event: NewsEvent;
  entity: Entity;
  /** Number of edges between this entity and the closest directly-hit node */
  graphDistance?: number;
}

export function exposureScore({ event, entity, graphDistance = 0 }: ScoringContext): number {
  let score = 0;

  // Sector match
  if (event.sector && event.sector === entity.sector) {
    score += 0.55;
  } else if (event.sector && ADJACENT_SECTORS[event.sector]?.includes(entity.sector)) {
    score += 0.3;
  } else if (event.sector && entity.exposures.sectors?.includes(event.sector)) {
    score += 0.4;
  }

  // Geographic overlap
  if (event.geography && event.geography === entity.geography) {
    score += 0.15;
  } else if (event.geography === 'GLOBAL') {
    score += 0.05;
  }

  // Commodity hint embedded in event hook / summary
  if (entity.exposures.commodities && (event.aiHook || event.summary)) {
    const text = `${event.aiHook ?? ''} ${event.summary}`.toLowerCase();
    if (entity.exposures.commodities.some((c) => text.includes(c.toLowerCase()))) {
      score += 0.15;
    }
  }

  // Distance decay through graph (30% loss per hop)
  if (graphDistance > 0) {
    score *= Math.pow(0.7, graphDistance);
  }

  return Math.min(1, Math.max(0, score));
}

/** Convenience predicate — is the entity meaningfully exposed? */
export function isMateriallyExposed(score: number): boolean {
  return score >= 0.25;
}
