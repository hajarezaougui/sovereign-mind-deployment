import { oilShockScenario } from './oil-shock';
import { opecShockScenario } from './opec-shock';
import { fxCrisisScenario } from './fx-crisis';
import { supplyChainScenario } from './supply-chain';
import { geopoliticsScenario } from './geopolitics';
import { maritimeClosureScenario } from './maritime-closure';
import { rateHikeScenario } from './rate-hike';
import { bankingCrisisScenario } from './banking-crisis';
// ── Enrich legacy scenarios with launcher metadata ────────────────────────
const enrichedOilShock = {
    ...oilShockScenario,
    impactSummary: 'Logistics EBITDA −4.1% · Refining margin uplift +4.8% · TND exposure',
    severity: 'elevated',
    affectedEntities: 10,
    tags: ['energy', 'oil', 'logistics', 'shipping'],
};
const enrichedOpec = {
    ...opecShockScenario,
    impactSummary: 'Brent +18% · Energy chain repricing · Refinery margin asymmetry',
    severity: 'elevated',
    affectedEntities: 8,
    tags: ['energy', 'opec', 'oil', 'geopolitics'],
};
const enrichedFx = {
    ...fxCrisisScenario,
    impactSummary: 'TND −8.4% · USD debt service pressure · Import cost surge',
    severity: 'elevated',
    affectedEntities: 7,
    tags: ['fx', 'currency', 'macro', 'financial'],
};
const enrichedSupplyChain = {
    ...supplyChainScenario,
    impactSummary: 'Transit +12d · Industrial lead times 16w · Container rates +42%',
    severity: 'watch',
    affectedEntities: 6,
    tags: ['supply-chain', 'shipping', 'industrial', 'logistics'],
};
const enrichedGeopolitics = {
    ...geopoliticsScenario,
    impactSummary: 'War-risk premia +65bp · Regional supply corridors disrupted',
    severity: 'watch',
    affectedEntities: 5,
    tags: ['geopolitics', 'regional', 'risk-premium'],
};
export const scenarios = {
    [enrichedOilShock.id]: enrichedOilShock,
    [enrichedOpec.id]: enrichedOpec,
    [enrichedFx.id]: enrichedFx,
    [enrichedSupplyChain.id]: enrichedSupplyChain,
    [enrichedGeopolitics.id]: enrichedGeopolitics,
    [maritimeClosureScenario.id]: maritimeClosureScenario,
    [rateHikeScenario.id]: rateHikeScenario,
    [bankingCrisisScenario.id]: bankingCrisisScenario,
};
export const scenarioList = Object.values(scenarios);
export const defaultScenarioId = enrichedOilShock.id;
export function getScenario(id) {
    return scenarios[id];
}
