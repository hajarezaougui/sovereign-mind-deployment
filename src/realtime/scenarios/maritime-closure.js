// ─── Maritime Route Closure ─────────────────────────────────────────────────
//
// Narrative: Bab-el-Mandeb strait closes to commercial traffic following an
// escalation. All Asia-Europe cargo reroutes via Cape of Good Hope — adding
// 12 transit days and +40% bunker cost. Atlas Holding's logistics arm and
// import-dependent industrial chain bear the brunt.
const t0 = Date.now();
const stamp = (offset) => new Date(t0 + offset).toISOString();
const alertEvent = {
    id: 'evt-maritime-alert',
    timestamp: stamp(0),
    source: 'Lloyd\'s List',
    category: 'Maritime',
    headline: 'Bab-el-Mandeb strait closed to commercial shipping — effective immediately',
    summary: 'Naval authority suspends civilian transit. All vessels redirected via Cape of Good Hope. Transit time Asia→Med increases by 12 days. War-risk premia surging.',
    severity: 'critical',
    geography: 'GLOBAL',
    sector: 'transport-logistics',
    aiClassified: true,
    aiHook: 'Direct EBITDA impact on Carthage Maritime estimated at −18% within 30 days. Secondary pressure on all import-dependent subsidiaries.',
    triggersReasoningId: 'rsn-maritime',
};
const freightEvent = {
    id: 'evt-maritime-freight',
    timestamp: stamp(4200),
    source: 'BIMCO',
    category: 'Maritime',
    headline: 'SCFI jumps +42% week-on-week — highest level since 2022 supply shock',
    summary: 'Shanghai Containerized Freight Index at 4,140 pts. Mediterranean slot availability below 20%. Carriers announcing emergency surcharges.',
    severity: 'elevated',
    geography: 'GLOBAL',
    sector: 'transport-logistics',
    aiClassified: true,
    aiHook: 'Spot-rate surge locks in elevated bunker spend; hedge book at 38% now severely under-hedged.',
};
const industrialEvent = {
    id: 'evt-maritime-industrial',
    timestamp: stamp(10200),
    source: 'TAP',
    category: 'Supply Chain',
    headline: 'Maghreb Steel extends lead times to 16 weeks amid input delays',
    summary: 'European coil delivery rescheduled. Production buffer: 4 weeks. Management convening emergency review. Net-debt guidance lifted.',
    severity: 'watch',
    geography: 'MA',
    sector: 'industrial',
    aiClassified: true,
    aiHook: 'Working capital cycle widening — potential covenant stress in 60 days.',
};
const propagation = [
    { fromEntityId: 'cdg', toEntityId: 'medz', delayMs: 0, severity: 'critical', weight: 1.0 },
    { fromEntityId: 'cdg', toEntityId: 'cdg-invest', delayMs: 1400, severity: 'elevated', weight: 0.7 },
    { fromEntityId: 'cdg', toEntityId: 'cih-bank', delayMs: 2600, severity: 'elevated', weight: 0.65 },
    { fromEntityId: 'cdg', toEntityId: 'cdg-capital', delayMs: 3800, severity: 'watch', weight: 0.35 },
    { fromEntityId: 'cdg', toEntityId: 'cgi', delayMs: 5200, severity: 'info', weight: 0.1 },
];
const reasoning = {
    id: 'rsn-maritime',
    eventId: 'evt-maritime-alert',
    generatedAt: stamp(0),
    confidence: 0.91,
    sections: {
        situation: 'The Bab-el-Mandeb strait closure is a supply-side shock of the first order. All Asia-Europe container traffic must reroute via Cape of Good Hope, adding 12 days at sea and approximately 28% additional bunker consumption. For Atlas Holding, the logistics arm (Carthage Maritime) represents direct exposure, while industrial input delays cascade to Maghreb Steel within 3–5 weeks. The group\'s aggregate logistics-exposed revenue is ~€340M — roughly 22% of consolidated revenue.',
        signals: [
            { text: 'Bab-el-Mandeb strait suspended — naval authority statement', source: 'Lloyd\'s List', time: '08:14' },
            { text: 'SCFI +42% week-on-week; Mediterranean slot availability <20%', source: 'BIMCO', time: '09:31' },
            { text: 'Carthage Maritime hedge book at 38% — below 70% benchmark', source: 'Internal', time: '09:45' },
            { text: 'Maghreb Steel lead times extended to 16 weeks', source: 'TAP', time: '11:02' },
        ],
        propagation: [
            { from: 'Strait closure', to: 'Transit time +12d', mechanism: 'All Asia–Med routes forced via Cape of Good Hope' },
            { from: 'Transit time +12d', to: 'Bunker cost +40%', mechanism: 'Additional 28% bunker burn on 4,200nm extension' },
            { from: 'Bunker cost +40%', to: 'Carthage Maritime EBITDA −18%', mechanism: 'Under-hedged exposure (38% cover) absorbs full spot rate' },
            { from: 'Freight rates +42%', to: 'Industrial inputs delayed', mechanism: 'Maghreb Steel European coil delivery pushed 6 weeks' },
            { from: 'Input delays', to: 'Working capital expansion', mechanism: 'Production buffer consumed; net-debt guidance lifted' },
        ],
        impacts: [
            { entityId: 'medz', kpi: 'ebitda', estimatedChangePct: -18.2, horizonDays: 30, confidence: 0.88 },
            { entityId: 'cdg-invest', kpi: 'ebitda', estimatedChangePct: -6.8, horizonDays: 35, confidence: 0.79 },
            { entityId: 'cih-bank', kpi: 'ebitda', estimatedChangePct: -4.2, horizonDays: 28, confidence: 0.74 },
            { entityId: 'cdg-capital', kpi: 'ebitda', estimatedChangePct: -1.8, horizonDays: 40, confidence: 0.61 },
            { entityId: 'cgi', kpi: 'ebitda', estimatedChangePct: -0.4, horizonDays: 60, confidence: 0.48 },
        ],
        implication: 'The closure creates a multi-wave impact: immediate (Carthage Maritime cash flow), medium-term (industrial input delays, working capital), and second-order (agri distribution, FX on import bill). The group\'s single largest exposure is the logistics arm\'s under-hedged bunker position, which must be addressed within 48 hours before freight desks reprice again.',
        moves: [
            {
                title: 'Emergency hedge extension — Carthage Maritime bunker coverage to 80%',
                rationale: 'The existing 38% hedge leaves €14M of annualised EBITDA unprotected at current spot rates. Extend rolling cover to 80% immediately via OTC diesel swap before desks reprice further.',
                impactScore: 91,
                feasibility: 82,
                reversibility: 'easy',
            },
            {
                title: 'Activate Cape of Good Hope operating protocol',
                rationale: 'Pre-position 4 vessels on the southern route with optimised speed profiles (eco-steaming). Estimated cost recovery via fuel efficiency: 6% of the route premium.',
                impactScore: 68,
                feasibility: 85,
                reversibility: 'easy',
            },
            {
                title: 'Advance Maghreb Steel coil inventory build — 8-week buffer',
                rationale: 'Source European coil immediately before the lead-time extension hits the market. Capital tie-up ~€8M; protects production continuity through the disruption window.',
                impactScore: 75,
                feasibility: 71,
                reversibility: 'hard',
            },
            {
                title: 'Activate trade credit facility — €30M standby',
                rationale: 'Working capital cycle widening across logistics and industrial. Draw €30M standby to bridge the working capital gap without breaching covenants.',
                impactScore: 62,
                feasibility: 88,
                reversibility: 'easy',
            },
        ],
        uncertainties: [
            'Diplomatic resolution could reopen the strait within 5–10 days — position sizing should account for rapid reversal.',
            'Insurance market repricing may lag 72h — window exists to lock in current war-risk premia before adjustment.',
            'Agri exposure depends on whether wheat export contracts include freight clauses; legal review in progress.',
        ],
    },
    tokenStream: [],
};
function tokenize(text) {
    return text.split(/(\s+)/).filter(Boolean);
}
reasoning.tokenStream = tokenize([reasoning.sections.situation, reasoning.sections.implication].join('\n\n'));
const recos = [
    {
        id: 'reco-mar-1',
        reasoningId: 'rsn-maritime',
        eventId: 'evt-maritime-alert',
        createdAt: stamp(0),
        category: 'hedge',
        title: 'Emergency bunker hedge extension to 80%',
        description: 'Extend Carthage Maritime rolling bunker cover from 38% to 80% via OTC diesel swap. Expected loss avoided ≈ €14M over 60 days; estimated premium €1.8M.',
        impactEstimateMUSD: 12.2,
        timeToActHours: 24,
        reversibility: 'easy',
        status: 'arbitrate',
        targetEntityIds: ['medz', 'cdg'],
    },
    {
        id: 'reco-mar-2',
        reasoningId: 'rsn-maritime',
        eventId: 'evt-maritime-alert',
        createdAt: stamp(0),
        category: 'monitor',
        title: 'Activate alternative logistics protocol',
        description: 'Activate alternative routing protocol at Medz. Estimated cost recovery 6% of the route premium. Operational within 48 hours.',
        impactEstimateMUSD: 3.1,
        timeToActHours: 48,
        reversibility: 'easy',
        status: 'arbitrate',
        targetEntityIds: ['medz'],
    },
    {
        id: 'reco-mar-3',
        reasoningId: 'rsn-maritime',
        eventId: 'evt-maritime-alert',
        createdAt: stamp(0),
        category: 'reallocate',
        title: 'Advance Medz industrial input inventory buffer',
        description: 'Source 8-week input buffer immediately — €8M capital tie-up — protecting Medz production continuity through the disruption window.',
        impactEstimateMUSD: 5.4,
        timeToActHours: 72,
        reversibility: 'hard',
        status: 'arbitrate',
        targetEntityIds: ['medz'],
    },
    {
        id: 'reco-mar-4',
        reasoningId: 'rsn-maritime',
        eventId: 'evt-maritime-alert',
        createdAt: stamp(0),
        category: 'monitor',
        title: 'Draw €30M standby trade credit facility',
        description: 'Activate standby to bridge widening working capital cycle across Medz and CDG Invest. Covenant-safe within existing terms.',
        impactEstimateMUSD: 2.8,
        timeToActHours: 48,
        reversibility: 'easy',
        status: 'arbitrate',
        targetEntityIds: ['medz', 'cdg-invest', 'cdg'],
    },
];
export const maritimeClosureScenario = {
    id: 'maritime-closure',
    name: 'Maritime Route Closure',
    category: 'maritime',
    description: 'Bab-el-Mandeb strait closure forces rerouting via Cape of Good Hope. +12 transit days, +40% bunker cost.',
    impactSummary: 'Logistics EBITDA −18% · Industrial input delays · €14M unhedged exposure',
    severity: 'critical',
    affectedEntities: 9,
    tags: ['shipping', 'logistics', 'supply-chain', 'industrial'],
    durationMs: 16500,
    beats: [
        { offsetMs: 400, type: 'event', payload: alertEvent },
        { offsetMs: 1800, type: 'propagation', payload: propagation },
        { offsetMs: 3200, type: 'reasoning', payload: reasoning },
        { offsetMs: 4200, type: 'event', payload: freightEvent },
        { offsetMs: 8200, type: 'recommendation', payload: recos[0] },
        { offsetMs: 9300, type: 'recommendation', payload: recos[1] },
        { offsetMs: 10200, type: 'event', payload: industrialEvent },
        { offsetMs: 11000, type: 'recommendation', payload: recos[2] },
        { offsetMs: 12100, type: 'recommendation', payload: recos[3] },
    ],
};
