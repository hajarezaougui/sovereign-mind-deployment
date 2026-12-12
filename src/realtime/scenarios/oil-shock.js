// ─── Oil Shock Scenario — cinematic main demo ───────────────────────────
//
// Narrative: regional shipping tensions trigger a sharp oil price spike
// (+12% intraday). The system detects the signal, maps the holding's
// dependencies, propagates the impact through energy → logistics →
// industrial chains, generates a structured strategic analysis, and
// surfaces four executive moves.
//
// Timing is deliberately spaced with quiet pauses so the audience sees the
// AI "thinking". Don't compress this — drama is the point.
const t0 = Date.now();
const stamp = (offset) => new Date(t0 + offset).toISOString();
// ─── Event 1: the cause — shipping tensions (watch) ─────────────────────
const tensionEvent = {
    id: 'evt-oil-tensions',
    timestamp: stamp(0),
    source: 'Reuters',
    category: 'GEOPOLITICS',
    headline: 'Regional shipping tensions escalate near Strait of Hormuz',
    summary: 'Two tankers diverted, naval activity reported. Insurance war-risk premia widening across the corridor.',
    severity: 'watch',
    geography: 'GLOBAL',
    sector: 'transport-logistics',
    aiClassified: true,
    aiHook: 'Energy and logistics corridors flagged for follow-through risk.',
};
// ─── Event 2: the main headline — oil +12% (ELEVATED) ──────────────────
const oilEvent = {
    id: 'evt-oil-surge',
    timestamp: stamp(1100),
    source: 'Bloomberg',
    category: 'ENERGY',
    headline: 'Oil prices surge +12% intraday after regional shipping tensions',
    summary: 'Brent front-month settles at $97.40 (+12.0%). Curve in steep backwardation. Refining cracks blow out as prompt supply tightens.',
    severity: 'elevated',
    geography: 'GLOBAL',
    sector: 'energy',
    aiClassified: true,
    aiHook: 'Material impact on transport-heavy and import-dependent subsidiaries within 7–15 days. Refining margin asymmetric upside.',
    triggersReasoningId: 'rsn-oil-shock',
};
// ─── Follow-on events that land mid-narrative ───────────────────────────
const tankerEvent = {
    id: 'evt-oil-tankers',
    timestamp: stamp(8400),
    source: 'Lloyd’s List',
    category: 'TRANSPORT',
    headline: 'Mediterranean tanker rates jump +6.2% as bunker fuel reprices',
    summary: 'Bunker 380cst follows crude tick-for-tick. Carthage Maritime, with 38% hedge coverage, flagged as the largest direct sensitivity.',
    severity: 'elevated',
    geography: 'GLOBAL',
    sector: 'transport-logistics',
    aiClassified: true,
    aiHook: 'Bunker pass-through window opens within 5–10 days.',
};
const fxEvent = {
    id: 'evt-oil-fx',
    timestamp: stamp(14500),
    source: 'FT',
    category: 'FX',
    headline: 'TND weakens 0.7% as energy import bill widens',
    summary: 'Central Bank of Tunisia notes the move but holds rate. USD-denominated debt service cost ticks higher.',
    severity: 'info',
    geography: 'TN',
    sector: 'financial-services',
    aiClassified: true,
    aiHook: 'Second-order — TND book reweighting under review at Atlas Bank.',
};
// ─── Pre-scripted reasoning (matches the user-supplied narrative) ──────
const oilReasoning = {
    id: 'rsn-oil-shock',
    eventId: 'evt-oil-surge',
    generatedAt: stamp(0),
    confidence: 0.84,
    sections: {
        situation: 'Brent crude is up 12.0% intraday on shipping-corridor tensions. The move is asymmetric: refining margins benefit short-term, while transport-intensive and import-heavy subsidiaries face material cost pressure within the next 5–15 days. Group-level exposure to oil-linked activities is meaningful at ~28% of consolidated revenue.',
        signals: [
            { text: 'Brent +12.0% intraday, settles at $97.40', source: 'Bloomberg', time: '14:32' },
            { text: 'Two tankers diverted near Strait of Hormuz; insurance premia widening', source: 'Reuters', time: '14:02' },
            { text: 'Mediterranean tanker rates +6.2%, bunker 380cst follows', source: 'Lloyd’s List', time: '14:48' },
            { text: 'TND -0.7% vs USD on widening import bill', source: 'FT', time: '15:11' },
        ],
        propagation: [
            { from: 'Shipping tensions', to: 'Brent spot', mechanism: 'Risk premium repricing supply continuity' },
            { from: 'Brent spot', to: 'Refining margins', mechanism: 'Crack spreads widen short-term (favourable for Médina Refining)' },
            { from: 'Brent spot', to: 'Bunker fuel', mechanism: 'Carthage Maritime feels direct cost pressure within days' },
            { from: 'Brent spot', to: 'Diesel retail', mechanism: 'Atlas Fuel Distribution margins compress under regulated cap' },
            { from: 'Diesel + freight', to: 'Industrial inputs', mechanism: 'Maghreb Steel transport bill rises; pricing power tested' },
        ],
        impacts: [
            { entityId: 'medz', kpi: 'ebitda', estimatedChangePct: -4.1, horizonDays: 12, confidence: 0.78 },
            { entityId: 'cih-bank', kpi: 'ebitda', estimatedChangePct: -1.6, horizonDays: 21, confidence: 0.66 },
            { entityId: 'cdg-capital', kpi: 'ebitda', estimatedChangePct: -1.4, horizonDays: 28, confidence: 0.62 },
            { entityId: 'cgi', kpi: 'ebitda', estimatedChangePct: -0.8, horizonDays: 30, confidence: 0.55 },
            { entityId: 'rcar', kpi: 'ebitda', estimatedChangePct: -0.4, horizonDays: 45, confidence: 0.48 },
        ],
        // The wording below matches the institutional narrative requested
        implication: 'Fuel price increases immediately affect logistics operations. Transportation-heavy subsidiaries show operational sensitivity. Industrial entities dependent on imported materials may experience margin pressure. Real estate exposure remains relatively stable due to low transportation dependency.',
        moves: [
            {
                title: 'Reduce external freight exposure across the logistics arm',
                rationale: 'Carthage Maritime hedge coverage at 38% is below the 70% institutional benchmark. Bring rolling cover toward 75% over a 60-day window.',
                impactScore: 86,
                feasibility: 78,
                reversibility: 'easy',
            },
            {
                title: 'Prioritize regional suppliers for industrial inputs',
                rationale: 'Maghreb Steel sourcing currently mixes European and Mediterranean basins. Tilting toward regional partners reduces freight elasticity.',
                impactScore: 64,
                feasibility: 72,
                reversibility: 'hard',
            },
            {
                title: 'Increase logistics reserve capacity for Q1',
                rationale: 'Stand up a 12-week reserve at Sahara Trucking and Carthage Maritime to absorb pass-through volatility without committing forward capacity.',
                impactScore: 58,
                feasibility: 80,
                reversibility: 'easy',
            },
            {
                title: 'Reallocate transport dependencies across the portfolio',
                rationale: 'Re-weight intra-group transport flows away from oil-elastic legs (Sahel Wheat distribution, Steel logistics) toward shorter routes.',
                impactScore: 51,
                feasibility: 68,
                reversibility: 'hard',
            },
        ],
        uncertainties: [
            'Compliance with regional shipping continuity may stabilise the corridor faster than priced.',
            'Demand side — Chinese refinery runs next week — could neutralise the supply narrative.',
            'TND move may reflect idiosyncratic capital flows rather than the oil channel.',
        ],
    },
    tokenStream: [],
};
// Pre-tokenize for the streaming UX
function tokenize(text) {
    return text.split(/(\s+)/).filter(Boolean);
}
oilReasoning.tokenStream = tokenize([
    oilReasoning.sections.situation,
    ...oilReasoning.sections.signals.map((s) => `• ${s.text} — ${s.source} ${s.time}`),
    oilReasoning.sections.implication,
].join('\n\n'));
// ─── Four recommendations matching the exact themes requested ──────────
const recos = [
    {
        id: 'reco-oil-1',
        reasoningId: 'rsn-oil-shock',
        eventId: 'evt-oil-surge',
        createdAt: stamp(0),
        category: 'hedge',
        title: 'Reduce external freight exposure',
        description: 'Raise rolling bunker hedge coverage on Carthage Maritime from 38% to 75% over a 60-day window. Expected loss avoided ≈ $4.2M; estimated premium $0.9M.',
        impactEstimateMUSD: 3.3,
        timeToActHours: 48,
        reversibility: 'easy',
        status: 'arbitrate',
        targetEntityIds: ['medz', 'cdg'],
    },
    {
        id: 'reco-oil-2',
        reasoningId: 'rsn-oil-shock',
        eventId: 'evt-oil-surge',
        createdAt: stamp(0),
        category: 'reallocate',
        title: 'Prioritize regional suppliers',
        description: 'Shift Medz input sourcing mix toward regional partners. Reduces freight elasticity by an estimated 18%.',
        impactEstimateMUSD: 2.1,
        timeToActHours: 168,
        reversibility: 'hard',
        status: 'arbitrate',
        targetEntityIds: ['medz'],
    },
    {
        id: 'reco-oil-3',
        reasoningId: 'rsn-oil-shock',
        eventId: 'evt-oil-surge',
        createdAt: stamp(0),
        category: 'monitor',
        title: 'Increase operational reserve capacity',
        description: 'Stand up a 12-week operational reserve at Medz to absorb cost pass-through volatility without committing forward capacity.',
        impactEstimateMUSD: 1.4,
        timeToActHours: 96,
        reversibility: 'easy',
        status: 'arbitrate',
        targetEntityIds: ['medz'],
    },
    {
        id: 'reco-oil-4',
        reasoningId: 'rsn-oil-shock',
        eventId: 'evt-oil-surge',
        createdAt: stamp(0),
        category: 'reallocate',
        title: 'Review CDG Invest portfolio energy exposure',
        description: 'Re-weight CDG Invest portfolio positions away from oil-elastic holdings toward defensive assets in the current commodity cycle.',
        impactEstimateMUSD: 1.7,
        timeToActHours: 240,
        reversibility: 'hard',
        status: 'arbitrate',
        targetEntityIds: ['cdg-invest'],
    },
];
// ─── Propagation script — staged so the audience sees waves clearly ────
// Wave 1 — energy chain (immediate)
// Wave 2 — logistics chain (~1.2s after wave 1)
// Wave 3 — industrial (~1.4s after wave 2)
// Wave 4 — agri minimal (~1.4s after wave 3)
// Wave 5 — real estate barely touched (5s later, info severity)
const propagation = [
    { fromEntityId: 'cdg', toEntityId: 'medz', delayMs: 0, severity: 'elevated', weight: 1.0 },
    { fromEntityId: 'cdg', toEntityId: 'cih-bank', delayMs: 1200, severity: 'watch', weight: 0.7 },
    { fromEntityId: 'cdg', toEntityId: 'cdg-capital', delayMs: 1800, severity: 'watch', weight: 0.65 },
    { fromEntityId: 'cdg', toEntityId: 'cgi', delayMs: 2900, severity: 'watch', weight: 0.55 },
    { fromEntityId: 'cdg', toEntityId: 'rcar', delayMs: 4400, severity: 'info', weight: 0.3 },
    { fromEntityId: 'cdg', toEntityId: 'cdg-invest', delayMs: 6200, severity: 'info', weight: 0.15 },
];
// ─── Scenario — long, spaced for cinematic effect ──────────────────────
export const oilShockScenario = {
    id: 'oil-shock',
    name: 'Oil shock +12% · Shipping tensions',
    category: 'energy',
    description: 'Oil price surge after regional shipping tensions ripples through Atlas Holding.',
    durationMs: 16500,
    beats: [
        // Phase 1: signal
        { offsetMs: 400, type: 'event', payload: tensionEvent },
        { offsetMs: 1500, type: 'event', payload: oilEvent },
        // Phase 2: propagation (gives the graph 4–5s of visible activity)
        { offsetMs: 2800, type: 'propagation', payload: propagation },
        // Phase 3: reasoning (starts mid-propagation, streams into the panel)
        { offsetMs: 4200, type: 'reasoning', payload: oilReasoning },
        // Phase 4: follow-on signal (keeps the world feeling alive)
        { offsetMs: 8400, type: 'event', payload: tankerEvent },
        // Phase 5: recommendations cascading
        { offsetMs: 9800, type: 'recommendation', payload: recos[0] },
        { offsetMs: 10900, type: 'recommendation', payload: recos[1] },
        { offsetMs: 12000, type: 'recommendation', payload: recos[2] },
        { offsetMs: 13100, type: 'recommendation', payload: recos[3] },
        // Phase 6: second-order FX signal
        { offsetMs: 14500, type: 'event', payload: fxEvent },
    ],
};
