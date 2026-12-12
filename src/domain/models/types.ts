export type Severity = 'info' | 'watch' | 'elevated' | 'critical';
export type Sector =
  | 'energy'
  | 'financial-services'
  | 'transport-logistics'
  | 'real-estate'
  | 'agribusiness'
  | 'tech-telecom'
  | 'industrial'
  | 'holding';

export type Geography = 'TN' | 'FR' | 'AE' | 'SN' | 'MA' | 'DE' | 'GLOBAL';
export type Currency = 'TND' | 'EUR' | 'USD' | 'AED';

export interface Entity {
  id: string;
  name: string;
  shortName: string;
  sector: Sector;
  geography: Geography;
  currency: Currency;
  parentId: string | null;
  ownership: number; // 0..1
  level: 0 | 1 | 2; // 0 = holding, 1 = filiale, 2 = sub
  kpi: {
    revenueMUSD: number;
    ebitdaMarginPct: number;
    netDebtMUSD: number;
  };
  exposures: {
    sectors?: Sector[];
    commodities?: string[];
    fx?: Currency[];
  };
  position?: { x: number; y: number };
}

export interface NewsEvent {
  id: string;
  timestamp: string; // ISO
  source: string;
  category: string; // e.g. ENERGY, FX, GEOPOLITICS
  headline: string;
  summary: string;
  severity: Severity;
  geography?: Geography;
  sector?: Sector;
  aiClassified: boolean;
  aiHook?: string; // short ai assessment text
  triggersReasoningId?: string;
}

export interface Impact {
  entityId: string;
  kpi: 'revenue' | 'ebitda' | 'cashflow' | 'debt';
  estimatedChangePct: number; // e.g. -3.2
  horizonDays: number;
  confidence: number; // 0..1
}

export interface PropagationStep {
  fromEntityId: string;
  toEntityId: string;
  delayMs: number;
  severity: Severity;
  weight: number;
}

export interface Reasoning {
  id: string;
  eventId: string;
  generatedAt: string;
  confidence: number;
  sections: {
    situation: string;
    signals: { text: string; source: string; time: string }[];
    propagation: { from: string; to: string; mechanism: string }[];
    impacts: Impact[];
    implication: string;
    moves: {
      title: string;
      rationale: string;
      impactScore: number; // 0..100
      feasibility: number; // 0..100
      reversibility: 'easy' | 'hard' | 'irreversible';
    }[];
    uncertainties: string[];
  };
  // Pre-tokenized for streaming UX
  tokenStream: string[];
}

export type RecommendationStatus = 'arbitrate' | 'accepted' | 'rejected' | 'executed';

export interface Recommendation {
  id: string;
  reasoningId: string;
  eventId: string;
  createdAt: string;
  category: 'hedge' | 'reallocate' | 'divest' | 'communicate' | 'monitor';
  title: string;
  description: string;
  impactEstimateMUSD: number;
  timeToActHours: number;
  reversibility: 'easy' | 'hard' | 'irreversible';
  status: RecommendationStatus;
  targetEntityIds: string[];
}
