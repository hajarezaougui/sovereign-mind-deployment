import type { NewsEvent } from '@/domain/models/types';
import type { ScenarioDefinition } from './types';

const t = (offset: number) => new Date(Date.now() + offset).toISOString();

const e1: NewsEvent = {
  id: 'evt-geo-1',
  timestamp: t(0),
  source: 'Reuters',
  category: 'GEOPOLITICS',
  headline: 'EU floats tighter export controls on industrial equipment to MENA',
  summary:
    'Draft regulation under review by Council. If enacted, would lengthen authorization timelines and add documentation overhead.',
  severity: 'watch',
  geography: 'GLOBAL',
  sector: 'industrial',
  aiClassified: true,
  aiHook: 'Mostly procedural; Maghreb Steel sourcing of European equipment could see lead-time delays.',
};

const e2: NewsEvent = {
  id: 'evt-geo-2',
  timestamp: t(3200),
  source: 'AFP',
  category: 'GEOPOLITICS',
  headline: 'Tunisia–France parliamentary delegation visit confirmed for next month',
  summary: 'Trade-focused agenda, energy partnerships specifically mentioned in pre-meeting briefing.',
  severity: 'info',
  geography: 'TN',
  sector: 'holding',
  aiClassified: true,
  aiHook: 'Positive signal for cross-border financing windows.',
};

export const geopoliticsScenario: ScenarioDefinition = {
  id: 'geopolitics',
  name: 'Cross-border policy signal',
  category: 'geopolitics',
  description: 'A medium-severity regulatory whisper plus a positive diplomatic signal.',
  durationMs: 7000,
  beats: [
    { offsetMs: 700, type: 'event', payload: e1 },
    { offsetMs: 3600, type: 'event', payload: e2 },
  ],
};
