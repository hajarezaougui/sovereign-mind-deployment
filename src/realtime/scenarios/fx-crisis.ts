import type { NewsEvent } from '@/domain/models/types';
import type { ScenarioDefinition } from './types';

/**
 * FX-Crisis scenario — TND/USD pressure ripples into the financial services
 * and import-heavy subsidiaries. Lighter-touch than OPEC; designed to show
 * the platform handles "slow burn" macro narratives.
 */

const t = (offset: number) => new Date(Date.now() + offset).toISOString();

const e1: NewsEvent = {
  id: 'evt-fx-crisis-1',
  timestamp: t(0),
  source: 'FT',
  category: 'FX',
  headline: 'Tunisian Dinar slides 1.4% vs USD as IMF talks stall',
  summary:
    'TND under sustained pressure following the suspension of IMF program negotiations. Central Bank intervention rumored.',
  severity: 'elevated',
  geography: 'TN',
  sector: 'financial-services',
  aiClassified: true,
  aiHook:
    'Cross-border subsidiaries with TND-denominated liabilities are flagged for translation risk. Atlas Bank funding cost may rise 18–25 bps.',
};

const e2: NewsEvent = {
  id: 'evt-fx-crisis-2',
  timestamp: t(2200),
  source: 'Bloomberg',
  category: 'FX',
  headline: 'EUR/TND offshore forwards widen 2.8% as risk premium re-prices',
  summary: 'Tunisian credit default swap spreads up 14 bps. Eurobond yields back to mid-2024 highs.',
  severity: 'watch',
  geography: 'TN',
  sector: 'financial-services',
  aiClassified: true,
  aiHook: 'Funding cost transmission to USD-denominated Atlas Holding debt expected within 1–2 weeks.',
};

const e3: NewsEvent = {
  id: 'evt-fx-crisis-3',
  timestamp: t(5800),
  source: 'Reuters',
  category: 'FX',
  headline: 'Atlas Energy import bill projected +3.4% on weaker TND',
  summary:
    'Internal modelling at Atlas Holding shows pass-through to refining margins by Q1; mitigation via forward USD purchases under review.',
  severity: 'watch',
  geography: 'TN',
  sector: 'energy',
  aiClassified: true,
  aiHook: 'Material but manageable. Hedging window favorable.',
};

export const fxCrisisScenario: ScenarioDefinition = {
  id: 'fx-crisis',
  name: 'Tunisian Dinar pressure',
  category: 'fx',
  description: 'TND weakness propagates from financial services into energy import bills and treasury.',
  durationMs: 9000,
  beats: [
    { offsetMs: 600, type: 'event', payload: e1 },
    { offsetMs: 2800, type: 'event', payload: e2 },
    { offsetMs: 6200, type: 'event', payload: e3 },
  ],
};
