import type { NewsEvent } from '@/domain/models/types';
import type { ScenarioDefinition } from './types';

const t = (offset: number) => new Date(Date.now() + offset).toISOString();

const e1: NewsEvent = {
  id: 'evt-supply-1',
  timestamp: t(0),
  source: 'Lloyd’s List',
  category: 'TRANSPORT',
  headline: 'Red Sea diversions push Asia–Europe transit times +12 days',
  summary:
    'Bab-el-Mandeb traffic remains down 60% vs Q4. Carriers reroute via Cape of Good Hope; bunker burn up 28%.',
  severity: 'elevated',
  geography: 'GLOBAL',
  sector: 'transport-logistics',
  aiClassified: true,
  aiHook: 'Direct hit on Carthage Maritime ETA reliability and bunker bill; secondary impact on industrial inputs.',
};

const e2: NewsEvent = {
  id: 'evt-supply-2',
  timestamp: t(2600),
  source: 'Reuters',
  category: 'TRANSPORT',
  headline: 'Mediterranean container rates jump 6.4% week-on-week',
  summary: 'Shanghai Containerized Freight Index above 3,200 for the first time since 2022.',
  severity: 'watch',
  geography: 'GLOBAL',
  sector: 'transport-logistics',
  aiClassified: true,
  aiHook: 'Mid-cycle squeeze on industrial inputs and finished-good distribution costs.',
};

const e3: NewsEvent = {
  id: 'evt-supply-3',
  timestamp: t(5800),
  source: 'AFP',
  category: 'TRANSPORT',
  headline: 'Maghreb Steel reports order book extension to 14 weeks',
  summary:
    'Customers absorbing longer lead times. Working capital cycle widens — net debt expected to rise 4% over Q1.',
  severity: 'watch',
  geography: 'MA',
  sector: 'industrial',
  aiClassified: true,
  aiHook: 'Operational rather than demand shock — manageable with working capital facility.',
};

export const supplyChainScenario: ScenarioDefinition = {
  id: 'supply-chain',
  name: 'Red Sea disruption',
  category: 'supply-chain',
  description: 'Persistent Red Sea diversions transmit to maritime, industrial, and downstream distribution.',
  durationMs: 9000,
  beats: [
    { offsetMs: 700, type: 'event', payload: e1 },
    { offsetMs: 3000, type: 'event', payload: e2 },
    { offsetMs: 6200, type: 'event', payload: e3 },
  ],
};
