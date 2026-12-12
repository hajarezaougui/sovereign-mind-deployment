import type { NewsEvent, PropagationStep, Reasoning, Recommendation } from '@/domain/models/types';

export type ScenarioCategory =
  | 'energy'
  | 'fx'
  | 'geopolitics'
  | 'supply-chain'
  | 'regulatory'
  | 'financial'
  | 'maritime';

export type ScenarioBeatPayload =
  | { type: 'event'; payload: NewsEvent }
  | { type: 'reasoning'; payload: Reasoning }
  | { type: 'recommendation'; payload: Recommendation }
  | { type: 'propagation'; payload: PropagationStep[] };

export interface ScenarioBeat {
  offsetMs: number;
  type: ScenarioBeatPayload['type'];
  payload: ScenarioBeatPayload['payload'];
}

/** Severity of the scenario for visual signalling in the launcher */
export type ScenarioSeverity = 'watch' | 'elevated' | 'critical';

export interface ScenarioDefinition {
  id: string;
  name: string;
  category: ScenarioCategory;
  description: string;
  durationMs: number;
  beats: ScenarioBeat[];

  // ── Launcher metadata (optional, defaults handled in UI) ──────────────
  /** One-line impact headline shown in the launcher card */
  impactSummary?: string;
  /** Visual severity of the scenario */
  severity?: ScenarioSeverity;
  /** Number of entities expected to be affected (shown as context) */
  affectedEntities?: number;
  /** Thematic tags for grouping */
  tags?: string[];
}
