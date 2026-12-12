// ─── Central Bank Emergency Rate Hike ───────────────────────────────────────
//
// Narrative: The Central Bank of Tunisia announces an emergency +150bp rate
// increase to defend the dinar and contain imported inflation. Real estate
// financing costs surge. The holding group's leveraged subsidiaries face
// refinancing pressure. Sovereign bond yields widen sharply.
const t0 = Date.now();
const stamp = (offset) => new Date(t0 + offset).toISOString();
const rateEvent = {
    id: 'evt-rate-decision',
    timestamp: stamp(0),
    source: 'Banque Centrale de Tunisie',
    category: 'Central Banks',
    headline: 'BCT raises key rate by +150bp in emergency session — highest level in 14 years',
    summary: 'The Monetary Policy Committee voted 7-0 for an unscheduled +150bp increase, citing imported inflation at 9.4% and dinar pressure vs EUR/USD. Rate now at 9.25%. Next review in 8 weeks.',
    severity: 'elevated',
    geography: 'TN',
    sector: 'financial-services',
    aiClassified: true,
    aiHook: 'Real estate financing costs move immediately. Leveraged subsidiaries face refinancing margin squeeze within 90 days.',
    triggersReasoningId: 'rsn-rate-hike',
};
const bondEvent = {
    id: 'evt-rate-bonds',
    timestamp: stamp(5600),
    source: 'Reuters',
    category: 'Financial Markets',
    headline: 'Tunisia sovereign 10y yield widens to 11.2% — real estate credit spreads +85bp',
    summary: 'Atlas Realestate\'s €120M floating-rate facility reprices. Mortgage origination volumes expected to fall 18% over next quarter as affordability deteriorates.',
    severity: 'elevated',
    geography: 'TN',
    sector: 'real-estate',
    aiClassified: true,
    aiHook: 'Refinancing cliff risk for Atlas Realestate accelerated by 6 months.',
};
const inflationEvent = {
    id: 'evt-rate-inflation',
    timestamp: stamp(10800),
    source: 'INS Tunisia',
    category: 'Inflation',
    headline: 'CPI confirms 9.4% — food and energy components driving persistent core',
    summary: 'Food +11.2%, energy +14.7%. Imported goods component highest since 2011. Wage pressure building across industrial sector.',
    severity: 'watch',
    geography: 'TN',
    sector: 'industrial',
    aiClassified: true,
    aiHook: 'Margin pressure at Maghreb Steel and Sahara Agri — input cost indexation lagging output pricing.',
};
const propagation = [
    { fromEntityId: 'cdg', toEntityId: 'cgi', delayMs: 0, severity: 'elevated', weight: 0.95 },
    { fromEntityId: 'cdg', toEntityId: 'cdg', delayMs: 800, severity: 'elevated', weight: 0.7 },
    { fromEntityId: 'cdg', toEntityId: 'cih-bank', delayMs: 1400, severity: 'watch', weight: 0.55 },
    { fromEntityId: 'cdg', toEntityId: 'medz', delayMs: 1750, severity: 'watch', weight: 0.6 },
    { fromEntityId: 'cdg', toEntityId: 'rcar', delayMs: 2500, severity: 'watch', weight: 0.45 },
    { fromEntityId: 'cdg', toEntityId: 'cdg-invest', delayMs: 3600, severity: 'info', weight: 0.25 },
    { fromEntityId: 'cdg', toEntityId: 'cdg-capital', delayMs: 4800, severity: 'info', weight: 0.2 },
];
const reasoning = {
    id: 'rsn-rate-hike',
    eventId: 'evt-rate-decision',
    generatedAt: stamp(0),
    confidence: 0.87,
    sections: {
        situation: 'The BCT emergency +150bp decision is the most consequential domestic policy move in 14 years. The immediate transmission mechanism is through financing costs — Atlas Holding carries approximately €240M in floating-rate debt across the real estate, industrial, and holding-level facilities. At the new rate, annualised interest costs increase by ~€3.6M group-wide. The real estate subsidiary faces the most acute pressure: its €120M facility reprices within 45 days, and the mortgage origination pipeline faces a material demand shock as affordability deteriorates by an estimated 14%.',
        signals: [
            { text: 'BCT key rate: +150bp emergency → 9.25% (highest since 2010)', source: 'BCT', time: '11:00' },
            { text: 'Tunisia sovereign 10y yield: 11.2% (+82bp session)', source: 'Reuters', time: '11:34' },
            { text: 'Real estate credit spreads +85bp; mortgage demand index −11%', source: 'APBEF', time: '12:10' },
            { text: 'CPI confirmed at 9.4% — food +11.2%, energy +14.7%', source: 'INS', time: '13:45' },
        ],
        propagation: [
            { from: 'BCT rate +150bp', to: 'Floating facility repricing', mechanism: 'Immediate transmission to €240M group floating-rate book' },
            { from: 'Facility repricing', to: 'Atlas Realestate cash flow −€2.1M/yr', mechanism: '€120M facility × 150bp = €1.8M; plus origination volume decline' },
            { from: 'Sovereign yield +82bp', to: 'Mortgage demand −14%', mechanism: 'Affordability erosion — monthly payment on average unit rises ~€180' },
            { from: 'CPI 9.4%', to: 'Wage pressure in industrial', mechanism: 'Collective agreement triggers in Maghreb Steel at CPI > 8%' },
            { from: 'TND pressure', to: 'Import cost uplift', mechanism: 'USD-denominated inputs (coil, fuel, wheat) more expensive in TND terms' },
        ],
        impacts: [
            { entityId: 'cgi', kpi: 'ebitda', estimatedChangePct: -8.4, horizonDays: 45, confidence: 0.85 },
            { entityId: 'cdg', kpi: 'cashflow', estimatedChangePct: -3.2, horizonDays: 30, confidence: 0.80 },
            { entityId: 'cih-bank', kpi: 'ebitda', estimatedChangePct: -2.6, horizonDays: 60, confidence: 0.72 },
            { entityId: 'rcar', kpi: 'ebitda', estimatedChangePct: -1.8, horizonDays: 90, confidence: 0.65 },
            { entityId: 'medz', kpi: 'ebitda', estimatedChangePct: -1.1, horizonDays: 90, confidence: 0.58 },
            { entityId: 'cdg-capital', kpi: 'ebitda', estimatedChangePct: -0.8, horizonDays: 120, confidence: 0.52 },
        ],
        implication: 'The rate shock creates a two-speed portfolio challenge: real estate faces an immediate repricing cliff (45-day horizon), while industrial and agricultural subsidiaries absorb a slower wage-and-input cost escalation over 60-90 days. The holding\'s floating-rate exposure must be refinanced or hedged before the next BCT meeting in 8 weeks. The real estate development pipeline requires a re-underwriting of all projects priced at <10% IRR threshold.',
        moves: [
            {
                title: 'Execute interest rate swap on Atlas Realestate floating facility',
                rationale: 'Convert €120M floating-rate facility to fixed at current market (estimated 8.8%). Locks in certainty and removes mark-to-market sensitivity for 3 years. IRS market liquid; execution feasible within 5 business days.',
                impactScore: 88,
                feasibility: 84,
                reversibility: 'hard',
            },
            {
                title: 'Pause development pipeline — projects below 11% IRR threshold',
                rationale: 'Re-underwrite the 3 projects currently in permitting phase using 9.25% cost of capital. Projects pricing at <11% IRR should be deferred 6-9 months pending rate trajectory clarity.',
                impactScore: 72,
                feasibility: 76,
                reversibility: 'hard',
            },
            {
                title: 'Pre-negotiate wage clauses in industrial CBA renewal',
                rationale: 'CPI trigger in Maghreb Steel collective agreement fires at 8%. With CPI at 9.4%, renegotiation is inevitable — initiate early to cap the adjustment and extend the review period.',
                impactScore: 61,
                feasibility: 68,
                reversibility: 'easy',
            },
            {
                title: 'Accelerate TND receivables collection — reduce FX open book',
                rationale: 'With TND under pressure, USD-settled receivables in agri and energy distribution should be collected and converted within 10 days. Estimated FX benefit: €0.4M.',
                impactScore: 44,
                feasibility: 90,
                reversibility: 'easy',
            },
        ],
        uncertainties: [
            'BCT may reverse if dinar stabilises — rate swaps entered now carry mark-to-market risk in a rebound.',
            'Inflation could remain sticky above 8% for 2-3 more quarters if energy prices hold — industrial wage pressure may compound.',
            'Foreign investment appetite for Tunisian real estate may increase at distressed pricing — opportunistic buyers could support volume.',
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
        id: 'reco-rate-1',
        reasoningId: 'rsn-rate-hike',
        eventId: 'evt-rate-decision',
        createdAt: stamp(0),
        category: 'hedge',
        title: 'Execute IRS on Realestate floating facility',
        description: 'Convert €120M floating to fixed at ~8.8% via OTC IRS. Eliminates €1.8M/yr rate sensitivity and removes mark-to-market cliff at next reset.',
        impactEstimateMUSD: 2.1,
        timeToActHours: 120,
        reversibility: 'hard',
        status: 'arbitrate',
        targetEntityIds: ['cgi'],
    },
    {
        id: 'reco-rate-2',
        reasoningId: 'rsn-rate-hike',
        eventId: 'evt-rate-decision',
        createdAt: stamp(0),
        category: 'monitor',
        title: 'Pause sub-11% IRR development projects',
        description: 'Re-underwrite CGI pipeline projects at revised cost of capital. Defer those below 11% IRR threshold by 6-9 months. Capital freed: ~€45M.',
        impactEstimateMUSD: 3.4,
        timeToActHours: 96,
        reversibility: 'hard',
        status: 'arbitrate',
        targetEntityIds: ['cgi'],
    },
    {
        id: 'reco-rate-3',
        reasoningId: 'rsn-rate-hike',
        eventId: 'evt-rate-decision',
        createdAt: stamp(0),
        category: 'communicate',
        title: 'Pre-negotiate Medz wage clauses',
        description: 'Initiate early collective bargaining at Medz to cap CPI-triggered wage adjustment and extend the review horizon to 18 months.',
        impactEstimateMUSD: 1.6,
        timeToActHours: 240,
        reversibility: 'easy',
        status: 'arbitrate',
        targetEntityIds: ['medz'],
    },
    {
        id: 'reco-rate-4',
        reasoningId: 'rsn-rate-hike',
        eventId: 'evt-rate-decision',
        createdAt: stamp(0),
        category: 'reallocate',
        title: 'Accelerate MAD receivables — 10-day collection window',
        description: 'Prioritise collection and conversion of EUR-denominated receivables across CGI and CIH Bank before MAD depreciates further. Estimated FX benefit €0.4M.',
        impactEstimateMUSD: 0.4,
        timeToActHours: 48,
        reversibility: 'easy',
        status: 'arbitrate',
        targetEntityIds: ['cgi', 'cih-bank'],
    },
];
export const rateHikeScenario = {
    id: 'rate-hike',
    name: 'Central Bank Rate Shock',
    category: 'financial',
    description: 'BCT emergency +150bp rate hike triggers real estate repricing, floating-rate pressure, and industrial wage escalation.',
    impactSummary: 'Realestate EBITDA −8.4% · €240M floating-rate book repricing · Wage clause triggered',
    severity: 'elevated',
    affectedEntities: 8,
    tags: ['rates', 'real-estate', 'financial', 'inflation', 'macro'],
    durationMs: 16000,
    beats: [
        { offsetMs: 400, type: 'event', payload: rateEvent },
        { offsetMs: 1600, type: 'propagation', payload: propagation },
        { offsetMs: 3100, type: 'reasoning', payload: reasoning },
        { offsetMs: 5600, type: 'event', payload: bondEvent },
        { offsetMs: 8000, type: 'recommendation', payload: recos[0] },
        { offsetMs: 9100, type: 'recommendation', payload: recos[1] },
        { offsetMs: 10800, type: 'event', payload: inflationEvent },
        { offsetMs: 11400, type: 'recommendation', payload: recos[2] },
        { offsetMs: 12500, type: 'recommendation', payload: recos[3] },
    ],
};
