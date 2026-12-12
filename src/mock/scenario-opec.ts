import type { NewsEvent, Reasoning, Recommendation, PropagationStep } from '@/domain/models/types';

// ─── OPEC+ Shock Scenario ───────────────────────────────────────────
// A scripted demo: OPEC+ announces an additional production cut → ripple
// through Atlas Energy → Logistics → Industrial → Agribusiness.
// Timing offsets in seconds from scenario start.

export interface ScenarioBeat {
  offsetMs: number;
  type: 'event' | 'reasoning' | 'propagation' | 'recommendation' | 'kpi-tick';
  payload: unknown;
}

// Pre-tokenized for streaming UX (very lightweight tokenizer = split on space, keep delimiters)
function tokenize(text: string): string[] {
  return text.split(/(\s+)/).filter(Boolean);
}

const opecEvent: NewsEvent = {
  id: 'evt-opec-001',
  timestamp: new Date().toISOString(),
  source: 'Reuters',
  category: 'ENERGY',
  headline: 'OPEC+ announces additional 1.0 Mbpd production cut from Dec 1',
  summary:
    'The OPEC+ alliance confirmed a surprise voluntary cut of 1.0 million barrels per day, citing soft demand outlook. Brent reacted +4.2% intraday.',
  severity: 'elevated',
  geography: 'GLOBAL',
  sector: 'energy',
  aiClassified: true,
  aiHook:
    'Likely 5–15 day impact on transport, industrial inputs, and downstream margins for energy-exposed subsidiaries.',
  triggersReasoningId: 'rsn-opec-001',
};

const brentEvent: NewsEvent = {
  id: 'evt-brent-001',
  timestamp: new Date().toISOString(),
  source: 'Bloomberg',
  category: 'COMMODITIES',
  headline: 'Brent crude jumps 4.2% intraday to $87.40/bbl on OPEC+ news',
  summary:
    'Front-month Brent futures surged after the announcement, with the curve flattening as traders price in tighter Q1 supply.',
  severity: 'watch',
  geography: 'GLOBAL',
  sector: 'energy',
  aiClassified: true,
  aiHook: 'Correlated upside risk to refining margins, downside to fuel distribution & shipping costs.',
};

const shippingEvent: NewsEvent = {
  id: 'evt-shipping-001',
  timestamp: new Date().toISOString(),
  source: 'Lloyd’s List',
  category: 'TRANSPORT',
  headline: 'Mediterranean dirty tanker rates rise 2.8% as bunker fuel reprices',
  summary: 'Tanker freight indices show early signs of bunker pass-through; Carthage Maritime exposure flagged.',
  severity: 'watch',
  geography: 'GLOBAL',
  sector: 'transport-logistics',
  aiClassified: true,
  aiHook: 'Marginal cost pressure on Carthage Maritime — current hedge coverage at 38% only.',
};

const fxEvent: NewsEvent = {
  id: 'evt-fx-001',
  timestamp: new Date().toISOString(),
  source: 'FT',
  category: 'FX',
  headline: 'TND weakens 0.6% vs USD as energy import bill widens',
  summary: 'The Central Bank of Tunisia is monitoring; current account pressure expected over the coming weeks.',
  severity: 'info',
  geography: 'TN',
  sector: 'financial-services',
  aiClassified: true,
  aiHook: 'Secondary effect — USD-denominated debt service cost rises across the group.',
};

const opecReasoning: Reasoning = {
  id: 'rsn-opec-001',
  eventId: 'evt-opec-001',
  generatedAt: new Date().toISOString(),
  confidence: 0.82,
  sections: {
    situation:
      'OPEC+ has surprised consensus with an additional 1.0 Mbpd voluntary cut effective Dec 1. The market read is hawkish: Brent +4.2% intraday with a flattening forward curve. The move is meaningful for Atlas Holding given its 28% revenue exposure to oil-linked activities.',
    signals: [
      { text: 'Brent +4.2% intraday, $87.40/bbl', source: 'Bloomberg', time: '14:32' },
      { text: 'OPEC+ press release confirms 1.0 Mbpd voluntary cut from Dec 1', source: 'Reuters', time: '14:02' },
      { text: 'Mediterranean dirty tanker rates +2.8%, early bunker pass-through', source: 'Lloyd’s List', time: '14:48' },
      { text: 'TND -0.6% vs USD, mild import-bill pressure', source: 'FT', time: '15:11' },
    ],
    propagation: [
      { from: 'OPEC+ Cut', to: 'Brent Spot', mechanism: 'Supply tightening priced into front of curve' },
      { from: 'Brent Spot', to: 'Refining Margins', mechanism: 'Crack spread widens short-term; favorable for Médina Refining' },
      { from: 'Brent Spot', to: 'Bunker Fuel', mechanism: 'Carthage Maritime feels cost pressure within 5–10 days' },
      { from: 'Brent Spot', to: 'Diesel Retail', mechanism: 'Atlas Fuel Distribution margins compress (regulated cap)' },
      { from: 'Bunker + Diesel', to: 'Wheat Logistics', mechanism: 'Sahel Wheat Cooperatives — distribution cost +1.8%' },
    ],
    impacts: [
      { entityId: 'medz',       kpi: 'ebitda', estimatedChangePct: -2.1, horizonDays: 10, confidence: 0.71 },
      { entityId: 'cih-bank',   kpi: 'ebitda', estimatedChangePct: -1.8, horizonDays: 12, confidence: 0.74 },
      { entityId: 'cdg-capital',kpi: 'ebitda', estimatedChangePct: -1.1, horizonDays: 30, confidence: 0.6  },
      { entityId: 'cgi',        kpi: 'ebitda', estimatedChangePct: -0.9, horizonDays: 21, confidence: 0.62 },
      { entityId: 'rcar',       kpi: 'ebitda', estimatedChangePct: -0.8, horizonDays: 28, confidence: 0.55 },
    ],
    implication:
      'Net group impact is materially asymmetric. Refining gains partially offset downstream and transport drag, but the consolidated EBITDA effect is mildly negative (~-0.4% over 30 days) absent action. The key levers are (i) accelerated bunker hedge on Carthage Maritime, (ii) pricing flexibility at Médina Refining, and (iii) tactical TND deposit positioning at Atlas Bank.',
    moves: [
      {
        title: 'Increase Carthage Maritime bunker hedge from 38% → 75% (60-day window)',
        rationale:
          'Material exposure with sub-target coverage. At current Brent backwardation, ~80% of expected loss can be locked in for an estimated $0.6M premium.',
        impactScore: 84,
        feasibility: 78,
        reversibility: 'easy',
      },
      {
        title: 'Lock crack-spread on Médina Refining Q1 production (40% of volume)',
        rationale:
          'Capture refining upside while curve still favorable. Counterparty appetite confirmed by treasury desk.',
        impactScore: 71,
        feasibility: 82,
        reversibility: 'hard',
      },
      {
        title: 'Shift 12% of Atlas Bank short-term USD deposits to floating-rate TND',
        rationale:
          'Tactical play on TND weakness narrative; modest risk-adjusted carry improvement.',
        impactScore: 38,
        feasibility: 90,
        reversibility: 'easy',
      },
    ],
    uncertainties: [
      'OPEC+ compliance has historically been ~80%; actual delivered cut may be lower.',
      'Demand-side data from China next week could neutralize the supply tightness narrative.',
      'TND move may reflect idiosyncratic capital flows rather than the oil channel.',
    ],
  },
  tokenStream: [],
};

opecReasoning.tokenStream = tokenize(
  [
    opecReasoning.sections.situation,
    ...opecReasoning.sections.signals.map((s) => `• ${s.text} — ${s.source} ${s.time}`),
    opecReasoning.sections.implication,
  ].join('\n\n'),
);

const opecRecommendations: Recommendation[] = [
  {
    id: 'reco-opec-001',
    reasoningId: 'rsn-opec-001',
    eventId: 'evt-opec-001',
    createdAt: new Date().toISOString(),
    category: 'hedge',
    title: 'Raise Carthage Maritime bunker hedge to 75%',
    description:
      'Increase rolling bunker hedge coverage from 38% to 75% over a 60-day window. Estimated premium ~$0.6M; expected loss avoided ~$2.4M.',
    impactEstimateMUSD: 1.8,
    timeToActHours: 48,
    reversibility: 'easy',
    status: 'arbitrate',
    targetEntityIds: ['medz', 'cdg'],
  },
  {
    id: 'reco-opec-002',
    reasoningId: 'rsn-opec-001',
    eventId: 'evt-opec-001',
    createdAt: new Date().toISOString(),
    category: 'reallocate',
    title: 'Review CDG Invest energy-linked portfolio positions',
    description:
      'Rebalance CDG Invest portfolio exposure away from oil-elastic assets while the commodity cycle is elevated. Captures asymmetric risk reduction.',
    impactEstimateMUSD: 4.6,
    timeToActHours: 72,
    reversibility: 'hard',
    status: 'arbitrate',
    targetEntityIds: ['cdg-invest'],
  },
  {
    id: 'reco-opec-003',
    reasoningId: 'rsn-opec-001',
    eventId: 'evt-opec-001',
    createdAt: new Date().toISOString(),
    category: 'monitor',
    title: 'Activate weekly Medz cost variance watch',
    description:
      'Commodity pass-through on Medz industrial operations typically arrives with ~3-week lag. Enable weekly variance alert on input cost lines.',
    impactEstimateMUSD: 0.4,
    timeToActHours: 168,
    reversibility: 'easy',
    status: 'arbitrate',
    targetEntityIds: ['medz'],
  },
];

const propagationSteps: PropagationStep[] = [
  { fromEntityId: 'cdg', toEntityId: 'medz',       delayMs: 0,    severity: 'elevated', weight: 1.0 },
  { fromEntityId: 'cdg', toEntityId: 'cih-bank',   delayMs: 900,  severity: 'watch',    weight: 0.7 },
  { fromEntityId: 'cdg', toEntityId: 'cdg-capital',delayMs: 1500, severity: 'watch',    weight: 0.5 },
  { fromEntityId: 'cdg', toEntityId: 'cgi',        delayMs: 1800, severity: 'watch',    weight: 0.5 },
  { fromEntityId: 'cdg', toEntityId: 'rcar',       delayMs: 2400, severity: 'info',     weight: 0.3 },
  { fromEntityId: 'cdg', toEntityId: 'cdg-invest', delayMs: 2800, severity: 'watch',    weight: 0.55 },
];

export const opecScenario: ScenarioBeat[] = [
  { offsetMs: 800, type: 'event', payload: opecEvent },
  { offsetMs: 2200, type: 'event', payload: brentEvent },
  { offsetMs: 3000, type: 'propagation', payload: propagationSteps },
  { offsetMs: 4200, type: 'reasoning', payload: opecReasoning },
  { offsetMs: 6400, type: 'event', payload: shippingEvent },
  { offsetMs: 7800, type: 'recommendation', payload: opecRecommendations[0] },
  { offsetMs: 8800, type: 'recommendation', payload: opecRecommendations[1] },
  { offsetMs: 10200, type: 'event', payload: fxEvent },
  { offsetMs: 11200, type: 'recommendation', payload: opecRecommendations[2] },
];

export const opecScenarioMeta = {
  id: 'opec-shock',
  name: 'OPEC+ Production Cut Shock',
  description: 'A surprise 1.0 Mbpd OPEC+ cut ripples through Atlas Holding’s energy → logistics → industrial chain.',
  totalDurationMs: 12000,
};
