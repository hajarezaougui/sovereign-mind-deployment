// ─── Banking Liquidity Crisis ────────────────────────────────────────────────
//
// Narrative: A regional banking stress event tightens interbank liquidity and
// forces credit line reassessment across the group. Atlas Bank's commercial
// paper programme faces rollover risk. The holding's undrawn revolving credit
// facilities are frozen pending covenant reassessment.
const t0 = Date.now();
const stamp = (offset) => new Date(t0 + offset).toISOString();
const stressEvent = {
    id: 'evt-bank-stress',
    timestamp: stamp(0),
    source: 'Financial Times',
    category: 'Financial Markets',
    headline: 'Regional banking liquidity stress deepens — interbank overnight rate spikes +220bp',
    summary: 'Three mid-size regional banks activate emergency ECB facilities. Overnight TUNIBOR spikes 220bp to 11.45%. Credit default swap spreads on regional bank indices widen sharply. Markets pricing systemic stress.',
    severity: 'critical',
    geography: 'TN',
    sector: 'financial-services',
    aiClassified: true,
    aiHook: 'Immediate credit line freeze risk. Commercial paper rollover at Atlas Bank exposed within 72 hours. Entire group revolving credit facility under review.',
    triggersReasoningId: 'rsn-banking',
};
const creditEvent = {
    id: 'evt-bank-credit',
    timestamp: stamp(4800),
    source: 'Bloomberg',
    category: 'Financial Markets',
    headline: 'Atlas Bank commercial paper programme faces rollover challenge — yield demanded +180bp',
    summary: 'Money market funds pulling back from regional paper. Atlas Bank €80M CP programme due for 30-day rollover. Yield demanded: L+180bp vs L+45bp prior. Execution uncertain.',
    severity: 'critical',
    geography: 'TN',
    sector: 'financial-services',
    aiClassified: true,
    aiHook: 'Rollover failure would trigger cross-default clauses in 4 subsidiary facilities. Legal review activated.',
};
const governorEvent = {
    id: 'evt-bank-cbresponse',
    timestamp: stamp(9800),
    source: 'BCT',
    category: 'Central Banks',
    headline: 'BCT injects €500M emergency liquidity via 7-day repo — systemic risk assessment initiated',
    summary: 'Governor announces temporary liquidity support. Emergency repo window opened. BCT stresses "idiosyncratic not systemic" but market pricing suggests otherwise.',
    severity: 'watch',
    geography: 'TN',
    sector: 'financial-services',
    aiClassified: true,
    aiHook: 'BCT intervention reduces tail risk but credit conditions will remain tight for 30-60 days. Covenant headroom must be reviewed.',
};
const propagation = [
    { fromEntityId: 'cdg', toEntityId: 'cdg', delayMs: 0, severity: 'critical', weight: 1.0 },
    { fromEntityId: 'cdg', toEntityId: 'cih-bank', delayMs: 280, severity: 'critical', weight: 0.9 },
    { fromEntityId: 'cdg', toEntityId: 'cdg-capital', delayMs: 550, severity: 'elevated', weight: 0.75 },
    { fromEntityId: 'cdg', toEntityId: 'cgi', delayMs: 850, severity: 'elevated', weight: 0.7 },
    { fromEntityId: 'cdg', toEntityId: 'rcar', delayMs: 1200, severity: 'watch', weight: 0.55 },
    { fromEntityId: 'cdg', toEntityId: 'cdg-invest', delayMs: 1600, severity: 'watch', weight: 0.45 },
    { fromEntityId: 'cdg', toEntityId: 'medz', delayMs: 2100, severity: 'elevated', weight: 0.65 },
];
const reasoning = {
    id: 'rsn-banking',
    eventId: 'evt-bank-stress',
    generatedAt: stamp(0),
    confidence: 0.89,
    sections: {
        situation: 'The regional banking liquidity stress event creates direct exposure for Atlas Holding across two channels. First, the group\'s commercial paper programme (€80M, Atlas Bank) faces rollover risk as money market funds withdraw from regional paper — execution uncertainty is high within 72 hours. Second, the group\'s revolving credit facility (€120M undrawn standby) is subject to material adverse change clauses that lenders are likely to invoke for covenant reassessment. Across all subsidiaries, working capital facilities total €340M, of which ~€95M is floating-rate overnight or short-duration — all exposed to the TUNIBOR spike.',
        signals: [
            { text: 'TUNIBOR overnight +220bp → 11.45%; three banks activate ECB emergency window', source: 'FT', time: '08:42' },
            { text: 'Atlas Bank CP programme: yield demanded L+180bp vs L+45bp — rollover uncertain', source: 'Bloomberg', time: '11:14' },
            { text: 'Regional bank CDS widens to 480bp; credit index at stress levels', source: 'Markit', time: '09:30' },
            { text: 'BCT injects €500M emergency repo; "idiosyncratic not systemic"', source: 'BCT', time: '14:00' },
        ],
        propagation: [
            { from: 'Interbank stress', to: 'CP rollover risk', mechanism: 'Money market withdrawal from regional paper within 72h window' },
            { from: 'CP rollover failure', to: 'Cross-default trigger', mechanism: '4 subsidiary facilities contain cross-default clauses referencing Atlas Bank' },
            { from: 'RCF MAC clause', to: 'Revolving credit freeze', mechanism: 'Lenders entitled to invoke material adverse change — €120M standby at risk' },
            { from: 'TUNIBOR +220bp', to: 'Working capital cost +€2.1M/yr', mechanism: '€95M overnight facilities × 220bp basis point impact' },
            { from: 'Credit conditions tight', to: 'Capex deferral pressure', mechanism: 'New project financing unavailable at rational cost for 30-60 days' },
        ],
        impacts: [
            { entityId: 'cdg', kpi: 'cashflow', estimatedChangePct: -12.4, horizonDays: 15, confidence: 0.91 },
            { entityId: 'cih-bank', kpi: 'ebitda', estimatedChangePct: -9.6, horizonDays: 30, confidence: 0.85 },
            { entityId: 'cdg-capital', kpi: 'cashflow', estimatedChangePct: -5.2, horizonDays: 30, confidence: 0.78 },
            { entityId: 'cgi', kpi: 'ebitda', estimatedChangePct: -3.8, horizonDays: 45, confidence: 0.74 },
            { entityId: 'medz', kpi: 'cashflow', estimatedChangePct: -2.4, horizonDays: 45, confidence: 0.66 },
            { entityId: 'rcar', kpi: 'cashflow', estimatedChangePct: -1.6, horizonDays: 60, confidence: 0.61 },
        ],
        implication: 'This is a liquidity event, not an operating event — the underlying businesses are sound. The priority is surgical: prevent the CP rollover failure from triggering cross-default clauses, maintain the RCF headroom, and preserve cash across all subsidiaries for 45 days until credit conditions normalise following BCT stabilisation. Speed and communication are the critical factors — the legal and treasury teams must be mobilised within the next 6 hours.',
        moves: [
            {
                title: 'Execute 30-day term loan to replace maturing CP programme',
                rationale: 'Replace the €80M commercial paper rollover with a bilateral 30-day term loan from the group\'s core relationship bank at current market terms. Eliminates cross-default trigger risk. Execute within 48 hours.',
                impactScore: 94,
                feasibility: 79,
                reversibility: 'easy',
            },
            {
                title: 'Freeze all discretionary capex — 45-day cash conservation',
                rationale: 'Suspend all non-committed capital expenditure across the group for 45 days. Estimated cash preservation: €28M. Preserves covenant headroom and demonstrates proactive treasury management to lenders.',
                impactScore: 82,
                feasibility: 92,
                reversibility: 'easy',
            },
            {
                title: 'Engage RCF lenders proactively — waiver request pre-emptive',
                rationale: 'Contact the RCF syndicate before MAC clause invocation. Request a 60-day waiver in exchange for information package. Pre-emptive engagement typically achieves better terms than reactive crisis management.',
                impactScore: 76,
                feasibility: 71,
                reversibility: 'hard',
            },
            {
                title: 'Accelerate receivables collection — target €40M in 10 days',
                rationale: 'Mobilise accounts receivable team across all subsidiaries for accelerated collection. Priority: logistics (€12M), realestate deposits (€18M), industrial (€10M). Cash runway extended by 3 weeks.',
                impactScore: 68,
                feasibility: 84,
                reversibility: 'easy',
            },
        ],
        uncertainties: [
            'BCT intervention may stabilise interbank markets within 5-7 days — speed of CP rollover execution is critical.',
            'Cross-default clauses in subsidiary facilities need immediate legal review — language varies by agreement.',
            'Real estate pre-sales may soften if buyers face mortgage approval delays — revenue recognition timeline at risk.',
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
        id: 'reco-bank-1',
        reasoningId: 'rsn-banking',
        eventId: 'evt-bank-stress',
        createdAt: stamp(0),
        category: 'hedge',
        title: 'Replace CP programme with bilateral term loan',
        description: 'Execute €80M bilateral 30-day term loan to replace maturing commercial paper. Eliminates cross-default trigger. Target execution within 48 hours.',
        impactEstimateMUSD: 8.4,
        timeToActHours: 48,
        reversibility: 'easy',
        status: 'arbitrate',
        targetEntityIds: ['cdg'],
    },
    {
        id: 'reco-bank-2',
        reasoningId: 'rsn-banking',
        eventId: 'evt-bank-stress',
        createdAt: stamp(0),
        category: 'monitor',
        title: 'Freeze discretionary capex — 45-day conservation',
        description: 'Suspend all non-committed capex group-wide for 45 days. Estimated cash preservation €28M. Preserves covenant headroom.',
        impactEstimateMUSD: 2.8,
        timeToActHours: 24,
        reversibility: 'easy',
        status: 'arbitrate',
        targetEntityIds: ['cdg', 'cgi', 'medz'],
    },
    {
        id: 'reco-bank-3',
        reasoningId: 'rsn-banking',
        eventId: 'evt-bank-stress',
        createdAt: stamp(0),
        category: 'communicate',
        title: 'Pre-emptive RCF lender engagement — MAC waiver',
        description: 'Contact RCF syndicate before MAC clause invocation. Request 60-day waiver in exchange for information package. Pre-emptive engagement achieves materially better terms.',
        impactEstimateMUSD: 4.2,
        timeToActHours: 12,
        reversibility: 'hard',
        status: 'arbitrate',
        targetEntityIds: ['cdg'],
    },
    {
        id: 'reco-bank-4',
        reasoningId: 'rsn-banking',
        eventId: 'evt-bank-stress',
        createdAt: stamp(0),
        category: 'reallocate',
        title: 'Accelerate receivables — target €40M in 10 days',
        description: 'Mobilise AR across CGI (€18M), Medz (€12M), CDG Invest (€10M). Extends cash runway by 3 weeks and signals operational strength to lenders.',
        impactEstimateMUSD: 1.8,
        timeToActHours: 24,
        reversibility: 'easy',
        status: 'arbitrate',
        targetEntityIds: ['cgi', 'medz', 'cdg-invest'],
    },
];
export const bankingCrisisScenario = {
    id: 'banking-crisis',
    name: 'Banking Liquidity Crisis',
    category: 'financial',
    description: 'Regional banking stress triggers interbank freeze, CP rollover risk, and RCF covenant review across the entire group.',
    impactSummary: 'Group cashflow −12.4% · €80M CP rollover at risk · Cross-default clause exposure',
    severity: 'critical',
    affectedEntities: 11,
    tags: ['banking', 'liquidity', 'credit', 'financial', 'systemic'],
    durationMs: 15500,
    beats: [
        { offsetMs: 300, type: 'event', payload: stressEvent },
        { offsetMs: 1400, type: 'propagation', payload: propagation },
        { offsetMs: 2900, type: 'reasoning', payload: reasoning },
        { offsetMs: 4800, type: 'event', payload: creditEvent },
        { offsetMs: 7600, type: 'recommendation', payload: recos[0] },
        { offsetMs: 8700, type: 'recommendation', payload: recos[1] },
        { offsetMs: 9800, type: 'event', payload: governorEvent },
        { offsetMs: 10600, type: 'recommendation', payload: recos[2] },
        { offsetMs: 11700, type: 'recommendation', payload: recos[3] },
    ],
};
