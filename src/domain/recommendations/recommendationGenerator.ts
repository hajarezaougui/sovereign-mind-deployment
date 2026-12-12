import type { NewsEvent, Recommendation, Reasoning } from '@/domain/models/types';
import { getEntity } from '@/domain/propagation/graphTopology';

/**
 * Template-driven recommendation generator. Picks a category based on event
 * type and produces 1–3 plausible moves anchored to specific entities from
 * the reasoning's impact list.
 *
 * Hand-written scripted recommendations (e.g. OPEC scenario) bypass this
 * generator entirely.
 */

interface Template {
  title: (entityName: string, category: string) => string;
  description: (entityName: string, eventHeadline: string) => string;
  category: Recommendation['category'];
  reversibility: Recommendation['reversibility'];
  baseImpactM: number;
  baseWindowHours: number;
}

const TEMPLATES: Template[] = [
  {
    category: 'hedge',
    reversibility: 'easy',
    baseImpactM: 1.8,
    baseWindowHours: 48,
    title: (e) => `Raise rolling hedge coverage on ${e}`,
    description: (e, h) => `${e}'s commodity / FX exposure is sub-target relative to the updated outlook (${h}). Recommend ramping hedge ratio toward the 70–80% band over a 60-day window.`,
  },
  {
    category: 'reallocate',
    reversibility: 'hard',
    baseImpactM: 4.2,
    baseWindowHours: 72,
    title: (e) => `Reallocate operating capital toward ${e}`,
    description: (e, h) => `Tactical reallocation captures the asymmetric upside from "${h}". ${e} margin window is favorable on a 4–8 week horizon.`,
  },
  {
    category: 'monitor',
    reversibility: 'easy',
    baseImpactM: 0.4,
    baseWindowHours: 168,
    title: (e) => `Activate weekly variance watch on ${e}`,
    description: (e, h) => `Pass-through from "${h}" typically lands with a 2–3 week lag for ${e}. Enable cost-line variance alert.`,
  },
  {
    category: 'communicate',
    reversibility: 'easy',
    baseImpactM: 0,
    baseWindowHours: 24,
    title: (e) => `Brief Audit & Risk Committee on ${e} exposure`,
    description: (e, h) => `Pre-emptive note to the committee documenting ${e}'s exposure and mitigation roadmap relative to "${h}".`,
  },
];

function pickTemplate(event: NewsEvent): Template {
  if (event.category === 'ENERGY' || event.category === 'COMMODITIES') return TEMPLATES[0];
  if (event.category === 'GEOPOLITICS') return TEMPLATES[3];
  if (event.category === 'REGULATORY') return TEMPLATES[2];
  if (event.severity === 'critical') return TEMPLATES[3];
  return TEMPLATES[2];
}

export function generateRecommendations(event: NewsEvent, reasoning: Reasoning): Recommendation[] {
  const out: Recommendation[] = [];
  const tpl = pickTemplate(event);

  // Pick top 1–2 entities by impact magnitude
  const topImpacts = [...reasoning.sections.impacts]
    .sort((a, b) => Math.abs(b.estimatedChangePct) - Math.abs(a.estimatedChangePct))
    .slice(0, 2);

  topImpacts.forEach((imp, i) => {
    const entity = getEntity(imp.entityId);
    if (!entity) return;
    out.push({
      id: `reco-${event.id}-${i}`,
      reasoningId: reasoning.id,
      eventId: event.id,
      createdAt: new Date().toISOString(),
      category: tpl.category,
      title: tpl.title(entity.shortName, tpl.category),
      description: tpl.description(entity.name, event.headline),
      impactEstimateMUSD: Number((tpl.baseImpactM * (0.8 + Math.abs(imp.estimatedChangePct) / 5)).toFixed(2)),
      timeToActHours: tpl.baseWindowHours,
      reversibility: tpl.reversibility,
      status: 'arbitrate',
      targetEntityIds: [entity.id, entity.parentId].filter(Boolean) as string[],
    });
  });

  return out;
}
