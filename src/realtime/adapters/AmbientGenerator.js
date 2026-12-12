import { bus } from '../RealtimeBus';
/**
 * AmbientGenerator — emits low-severity, institutionally credible market
 * signals on an irregular cadence so the platform never feels static.
 *
 * Rules:
 *  - Severity: `info` (75%) or `watch` (25%) only — never higher; scripted
 *    scenario events own the elevated/critical space.
 *  - 12 categories rotate to maintain feed diversity.
 *  - Jitter (9–25s) prevents machine-like rhythm.
 *  - Content is written at institutional analyst level — short, precise,
 *    source-attributed — to maintain the "real platform" illusion.
 */
const AMBIENT_EVENTS = [
    // ── ENERGY ──────────────────────────────────────────────────────────────
    {
        source: 'Bloomberg',
        category: 'ENERGY',
        headline: 'Brent holds above $94 — OPEC+ output discipline reaffirmed',
        summary: 'Curve maintains modest backwardation; refining cracks stable mid-session.',
        severity: 'info',
        sector: 'energy',
        geography: 'GLOBAL',
        aiClassified: true,
        aiHook: 'Within current modelling range. No exposure recalibration triggered.',
    },
    {
        source: 'Reuters',
        category: 'ENERGY',
        headline: 'US EIA crude draw 3.2mb — tighter than consensus estimate of 1.8mb',
        summary: 'Cushing inventories fall for third consecutive week; prompt premium widens.',
        severity: 'watch',
        sector: 'energy',
        geography: 'GLOBAL',
        aiClassified: true,
        aiHook: 'Bullish near-term signal for Médina Refining crack spreads.',
    },
    {
        source: 'S&P Global',
        category: 'ENERGY',
        headline: 'Mediterranean refining margins widen on prompt naphtha tightness',
        summary: 'Gasoline crack +$2.40/bbl vs. last week; vacuum gasoil softer.',
        severity: 'info',
        sector: 'energy',
        geography: 'GLOBAL',
        aiClassified: true,
        aiHook: 'Marginally favourable for Médina Refining short-run margins.',
    },
    {
        source: 'Argus Media',
        category: 'ENERGY',
        headline: 'Diesel retail cap review deferred to Q3 — regulator confirmation',
        summary: 'Regulated retail price held; cost absorption by distributors continues.',
        severity: 'watch',
        sector: 'energy',
        geography: 'TN',
        aiClassified: true,
        aiHook: 'Margin compression at Atlas Fuel Distribution continues into Q3.',
    },
    // ── GEOPOLITICS ──────────────────────────────────────────────────────────
    {
        source: 'AFP',
        category: 'GEOPOLITICS',
        headline: 'G7 communiqué signals continued energy-corridor sanctions review',
        summary: 'Working group meets in Brussels; no new measures yet. Risk premium intact.',
        severity: 'watch',
        sector: 'holding',
        geography: 'GLOBAL',
        aiClassified: true,
        aiHook: 'Tail risk for logistics operations in affected corridors.',
    },
    {
        source: 'Reuters',
        category: 'GEOPOLITICS',
        headline: 'North African diplomatic process stalls; infrastructure access uncertain',
        summary: 'Cross-border energy transit talks suspended pending higher-level engagement.',
        severity: 'watch',
        sector: 'energy',
        geography: 'TN',
        aiClassified: true,
        aiHook: 'Second-order infrastructure risk for Atlas Energy subsidiaries.',
    },
    {
        source: 'FT',
        category: 'GEOPOLITICS',
        headline: 'IEA warns of structural fragility in three strategic shipping corridors',
        summary: 'Annual supply security report elevates risk rating in MENA segment.',
        severity: 'watch',
        sector: 'transport-logistics',
        geography: 'GLOBAL',
        aiClassified: true,
        aiHook: 'Insurance and routing costs at Carthage Maritime remain a live watch.',
    },
    // ── CENTRAL BANKS ────────────────────────────────────────────────────────
    {
        source: 'FT',
        category: 'CENTRAL BANKS',
        headline: 'ECB signals data-dependence; July rate decision described as "live"',
        summary: 'Lagarde: no pre-commitment. Markets price 58% odds of 25bp cut by July.',
        severity: 'info',
        sector: 'financial-services',
        geography: 'GLOBAL',
        aiClassified: true,
        aiHook: 'Mildly supportive for Atlas Real Estate refinancing pipeline.',
    },
    {
        source: 'AFP',
        category: 'CENTRAL BANKS',
        headline: 'Banque Centrale de Tunisie monitoring imported inflation — FX watch active',
        summary: 'Governor: "pass-through risk from energy and FX channels remains elevated."',
        severity: 'watch',
        sector: 'financial-services',
        geography: 'TN',
        aiClassified: true,
        aiHook: 'TND cost-of-funds assumptions at Atlas Bank require Q3 stress review.',
    },
    {
        source: 'Bloomberg',
        category: 'CENTRAL BANKS',
        headline: 'Fed dot plot median revised 25bp lower; dollar weakens across the board',
        summary: 'Two cuts now consensus for 2026; DXY −0.4% on revised path.',
        severity: 'info',
        sector: 'financial-services',
        geography: 'GLOBAL',
        aiClassified: true,
        aiHook: 'USD debt service relief at margin for USD-denominated subsidiary liabilities.',
    },
    {
        source: 'AFP',
        category: 'CENTRAL BANKS',
        headline: 'Bank Al-Maghrib holds benchmark rate at 2.75%; inflation outlook benign',
        summary: 'Morocco core CPI 3.1%. No adjustment expected through mid-year.',
        severity: 'info',
        sector: 'financial-services',
        geography: 'MA',
        aiClassified: true,
    },
    // ── REGULATION ───────────────────────────────────────────────────────────
    {
        source: 'Reuters',
        category: 'REGULATION',
        headline: 'EU CBAM phase-in begins for steel, aluminium, cement exports',
        summary: 'Importers must now report embedded carbon quarterly. Tariffs from 2026.',
        severity: 'watch',
        sector: 'industrial',
        geography: 'GLOBAL',
        aiClassified: true,
        aiHook: 'Maghreb Steel export pricing to EU margin adjustment required by Q4.',
    },
    {
        source: 'Lloyd\'s Register',
        category: 'REGULATION',
        headline: 'IMO 2025 maritime emissions standards take effect — bunker compliance',
        summary: 'Low-sulphur fuel surcharge now mandatory; non-compliance penalties applied.',
        severity: 'watch',
        sector: 'transport-logistics',
        geography: 'GLOBAL',
        aiClassified: true,
        aiHook: 'Carthage Maritime fuel cost base rises ~3.8% from compliance impact.',
    },
    // ── LOGISTICS ────────────────────────────────────────────────────────────
    {
        source: 'Lloyd\'s List',
        category: 'LOGISTICS',
        headline: 'Suez Canal transits recovering — Red Sea diversions declining week-on-week',
        summary: 'Transit volumes +18% vs. March peak diversion level. Lead times normalising.',
        severity: 'info',
        sector: 'transport-logistics',
        geography: 'GLOBAL',
        aiClassified: true,
        aiHook: 'Logistics chain normalisation modestly reduces Carthage Maritime cost pressure.',
    },
    {
        source: 'Freightos',
        category: 'LOGISTICS',
        headline: 'Mediterranean container freight index −2.1% w/w as demand softens',
        summary: 'Asia–Europe spot rates off highs. Trans-Med legs stable.',
        severity: 'info',
        sector: 'transport-logistics',
        geography: 'GLOBAL',
        aiClassified: true,
    },
    {
        source: 'Reuters',
        category: 'LOGISTICS',
        headline: 'European trucking fuel surcharge index falls 1.2% — first decline in 6 weeks',
        summary: 'Diesel pump price relief flows through to surcharge formula in France and Spain.',
        severity: 'info',
        sector: 'transport-logistics',
        geography: 'FR',
        aiClassified: true,
        aiHook: 'Small cost-of-delivery relief for Sahara Trucking cross-border routes.',
    },
    // ── SUPPLY CHAIN ─────────────────────────────────────────────────────────
    {
        source: 'FT',
        category: 'SUPPLY CHAIN',
        headline: 'EU critical minerals diversification plan adds 14 new strategic suppliers',
        summary: 'North African phosphates and lithium included in the revised framework.',
        severity: 'watch',
        sector: 'agribusiness',
        geography: 'GLOBAL',
        aiClassified: true,
        aiHook: 'Potential upside for Sahel Wheat agri logistics positioning.',
    },
    {
        source: 'Bloomberg',
        category: 'SUPPLY CHAIN',
        headline: 'Semiconductor lead times stabilise at 14 weeks — industrial production relief',
        summary: 'Automotive and industrial segments see first inventory rebuild since Q1.',
        severity: 'info',
        sector: 'industrial',
        geography: 'GLOBAL',
        aiClassified: true,
    },
    {
        source: 'Reuters',
        category: 'SUPPLY CHAIN',
        headline: 'Global container dwell times at destination ports fall to 4.1 days median',
        summary: 'Operational efficiency improvement reduces supply chain buffer costs.',
        severity: 'info',
        sector: 'transport-logistics',
        geography: 'GLOBAL',
        aiClassified: true,
    },
    // ── FINANCIAL MARKETS ────────────────────────────────────────────────────
    {
        source: 'Bloomberg',
        category: 'FINANCIAL MARKETS',
        headline: 'TND/EUR steady at 3.41; BCT FX intervention volume minimal this week',
        summary: 'Reserves comfortable at 3.8 months import cover. No pressure signals.',
        severity: 'info',
        sector: 'financial-services',
        geography: 'TN',
        aiClassified: true,
        aiHook: 'Treasury cost-of-funds plan at Atlas Bank remains valid.',
    },
    {
        source: 'Reuters',
        category: 'FINANCIAL MARKETS',
        headline: 'EUR/USD at 1.086 as dollar softness persists on revised Fed path',
        summary: 'EUR crosses broadly firmer; implied volatility contained.',
        severity: 'info',
        sector: 'financial-services',
        geography: 'GLOBAL',
        aiClassified: true,
        aiHook: 'Translation uplift on EUR-denominated subsidiary revenues.',
    },
    {
        source: 'Tunindex Report',
        category: 'FINANCIAL MARKETS',
        headline: 'TUNINDEX up 0.4% led by financials and infrastructure — peer outperformance',
        summary: 'Atlas Holding peers trading at 8.2× EV/EBITDA median.',
        severity: 'info',
        sector: 'holding',
        geography: 'TN',
        aiClassified: true,
    },
    // ── INDUSTRIAL RISK ──────────────────────────────────────────────────────
    {
        source: 'S&P Global',
        category: 'INDUSTRIAL',
        headline: 'European PMI composite 50.2 — manufacturing barely in expansion territory',
        summary: 'German sub-index at 49.1; services carry aggregate above 50.',
        severity: 'watch',
        sector: 'industrial',
        geography: 'DE',
        aiClassified: true,
        aiHook: 'Demand softness for Maghreb Steel exports to European buyers.',
    },
    {
        source: 'Metal Bulletin',
        category: 'INDUSTRIAL',
        headline: 'Steel scrap prices +2.8% on Turkish reconstruction demand surge',
        summary: 'EAF production costs rising; BOF producers have marginal cost advantage.',
        severity: 'watch',
        sector: 'industrial',
        geography: 'GLOBAL',
        aiClassified: true,
        aiHook: 'Input cost pressure increases at Maghreb Steel — margin watch.',
    },
    {
        source: 'Oxford Economics',
        category: 'INDUSTRIAL',
        headline: 'North Africa cement demand revised down 3.1% for 2026 on housing slowdown',
        summary: 'Public infrastructure pipeline partially offsets residential demand weakness.',
        severity: 'info',
        sector: 'industrial',
        geography: 'TN',
        aiClassified: true,
    },
    // ── INFLATION ────────────────────────────────────────────────────────────
    {
        source: 'INS Tunisie',
        category: 'INFLATION',
        headline: 'Tunisian CPI 7.1% y/y — food at 8.4%, transport at 9.2%',
        summary: 'Core ex-food-energy 5.8%; pass-through from fuel costs accelerating.',
        severity: 'watch',
        sector: 'holding',
        geography: 'TN',
        aiClassified: true,
        aiHook: 'Wage pressure and cost-of-living dynamics affect operating margins group-wide.',
    },
    {
        source: 'HCP Maroc',
        category: 'INFLATION',
        headline: 'Moroccan food inflation eases to 5.4% — first decline in four months',
        summary: 'Imported price relief from lower Brent filter through to transport costs.',
        severity: 'info',
        sector: 'agribusiness',
        geography: 'MA',
        aiClassified: true,
    },
    {
        source: 'Eurostat',
        category: 'INFLATION',
        headline: 'Euro area core CPI 2.8% y/y — ECB target corridor within reach',
        summary: 'Services stickiness remains at 4.0%; goods deflation −0.6%.',
        severity: 'info',
        sector: 'financial-services',
        geography: 'GLOBAL',
        aiClassified: true,
    },
    // ── MARITIME ─────────────────────────────────────────────────────────────
    {
        source: 'Lloyd\'s List',
        category: 'MARITIME',
        headline: 'War-risk premia recede on corridor as security situation stabilises',
        summary: 'P&I clubs reduce reserve loading for Med-Gulf routes to baseline.',
        severity: 'info',
        sector: 'transport-logistics',
        geography: 'GLOBAL',
        aiClassified: true,
        aiHook: 'Insurance cost relief at Carthage Maritime; partial hedge benefit.',
    },
    {
        source: 'Intertanko',
        category: 'MARITIME',
        headline: 'VLCC spot rates +4.2% on increased US crude export programme',
        summary: 'Middle East spot fixtures firming; supply remains accommodative.',
        severity: 'info',
        sector: 'transport-logistics',
        geography: 'GLOBAL',
        aiClassified: true,
    },
    // ── MACRO ────────────────────────────────────────────────────────────────
    {
        source: 'IMF',
        category: 'MACRO',
        headline: 'IMF upgrades MENA growth to 3.6% for 2026 on energy-exporter revenue',
        summary: 'Tunisia revised to 1.8% — structural reform progress cited.',
        severity: 'info',
        sector: 'holding',
        geography: 'GLOBAL',
        aiClassified: true,
        aiHook: 'Positive macro backdrop for holding earnings guidance.',
    },
    {
        source: 'World Bank',
        category: 'MACRO',
        headline: 'World Bank: North Africa infrastructure investment gap at $18bn annually',
        summary: 'Report identifies logistics and energy transition as highest-priority verticals.',
        severity: 'info',
        sector: 'holding',
        geography: 'GLOBAL',
        aiClassified: true,
        aiHook: 'Potential pipeline opportunity for Atlas Industrial and Real Estate.',
    },
    // ── STRATEGIC INFRASTRUCTURE ─────────────────────────────────────────────
    {
        source: 'Reuters',
        category: 'STRATEGIC INFRA',
        headline: 'Trans-Mediterranean gas interconnector feasibility study approved by EU',
        summary: 'Three-year study timeline; North African LNG hubs prominent in scope.',
        severity: 'info',
        sector: 'energy',
        geography: 'TN',
        aiClassified: true,
        aiHook: 'Long-horizon positive for Atlas Energy infrastructure positioning.',
    },
    {
        source: 'AFP',
        category: 'STRATEGIC INFRA',
        headline: 'Tunisian port authority approves Rades expansion — Phase II capacity +40%',
        summary: 'Container terminal expansion supports logistics and industrial supply chains.',
        severity: 'info',
        sector: 'transport-logistics',
        geography: 'TN',
        aiClassified: true,
        aiHook: 'Capacity upside for Carthage Maritime medium-term routing.',
    },
];
export function createAmbientGenerator() {
    let running = false;
    let timer = null;
    let cursor = Math.floor(Math.random() * AMBIENT_EVENTS.length); // random start
    const schedule = () => {
        const delayMs = 9000 + Math.floor(Math.random() * 16000); // 9–25s jitter
        timer = setTimeout(emitOne, delayMs);
    };
    const emitOne = () => {
        if (!running)
            return;
        const template = AMBIENT_EVENTS[cursor % AMBIENT_EVENTS.length];
        cursor++;
        const evt = {
            ...template,
            id: `ambient-${Date.now()}-${cursor}`,
            timestamp: new Date().toISOString(),
        };
        bus.emit({ type: 'event', payload: evt });
        schedule();
    };
    return {
        start: () => {
            if (running)
                return;
            running = true;
            const initialDelay = 4000 + Math.floor(Math.random() * 4000);
            timer = setTimeout(emitOne, initialDelay);
        },
        stop: () => {
            running = false;
            if (timer)
                clearTimeout(timer);
            timer = null;
        },
        isRunning: () => running,
    };
}
