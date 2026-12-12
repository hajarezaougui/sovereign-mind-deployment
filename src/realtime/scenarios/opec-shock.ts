// Re-exports the hand-authored OPEC+ scenario from /mock for the realtime layer.
// The scenario file lives under /mock because its content is essentially
// pre-written fixture data; the realtime layer treats it as one of several
// pluggable scenarios.

import type { ScenarioBeat, ScenarioDefinition } from './types';
import { opecScenario, opecScenarioMeta } from '@/mock/scenario-opec';

export const opecShockScenario: ScenarioDefinition = {
  id: opecScenarioMeta.id,
  name: opecScenarioMeta.name,
  category: 'energy',
  description: opecScenarioMeta.description,
  durationMs: opecScenarioMeta.totalDurationMs,
  beats: opecScenario as ScenarioBeat[],
};
