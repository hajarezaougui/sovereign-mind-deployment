import type { Entity } from '@/domain/models/types';

// CDG Holding — Caisse de Dépôt et de Gestion, Morocco.
// Sovereign wealth / development holding controlling six major subsidiaries.

export const entities: Entity[] = [
  // ─── Holding ───────────────────────────────────────────────
  {
    id: 'cdg',
    name: 'CDG Holding',
    shortName: 'CDG',
    sector: 'holding',
    geography: 'MA',
    currency: 'EUR',
    parentId: null,
    ownership: 1,
    level: 0,
    kpi: { revenueMUSD: 3200, ebitdaMarginPct: 22.5, netDebtMUSD: 980 },
    exposures: { sectors: ['financial-services', 'real-estate', 'industrial'] },
  },

  // ─── Level 1: Subsidiaries ─────────────────────────────────
  {
    id: 'cih-bank',
    name: 'CIH Bank',
    shortName: 'CIH Bank',
    sector: 'financial-services',
    geography: 'MA',
    currency: 'EUR',
    parentId: 'cdg',
    ownership: 0.67,
    level: 1,
    kpi: { revenueMUSD: 620, ebitdaMarginPct: 34.2, netDebtMUSD: 210 },
    exposures: { fx: ['EUR', 'USD'] },
  },
  {
    id: 'cdg-capital',
    name: 'CDG Capital',
    shortName: 'CDG Capital',
    sector: 'financial-services',
    geography: 'MA',
    currency: 'EUR',
    parentId: 'cdg',
    ownership: 1.0,
    level: 1,
    kpi: { revenueMUSD: 280, ebitdaMarginPct: 41.6, netDebtMUSD: 45 },
    exposures: { fx: ['EUR', 'USD'] },
  },
  {
    id: 'cgi',
    name: 'CGI',
    shortName: 'CGI',
    sector: 'real-estate',
    geography: 'MA',
    currency: 'EUR',
    parentId: 'cdg',
    ownership: 0.73,
    level: 1,
    kpi: { revenueMUSD: 480, ebitdaMarginPct: 28.3, netDebtMUSD: 380 },
    exposures: { fx: ['EUR', 'USD'] },
  },
  {
    id: 'rcar',
    name: 'RCAR',
    shortName: 'RCAR',
    sector: 'financial-services',
    geography: 'MA',
    currency: 'EUR',
    parentId: 'cdg',
    ownership: 1.0,
    level: 1,
    kpi: { revenueMUSD: 540, ebitdaMarginPct: 18.9, netDebtMUSD: 0 },
    exposures: { fx: ['EUR', 'USD'] },
  },
  {
    id: 'cdg-invest',
    name: 'CDG Invest',
    shortName: 'CDG Invest',
    sector: 'financial-services',
    geography: 'MA',
    currency: 'EUR',
    parentId: 'cdg',
    ownership: 1.0,
    level: 1,
    kpi: { revenueMUSD: 310, ebitdaMarginPct: 38.1, netDebtMUSD: 120 },
    exposures: { fx: ['EUR', 'USD'] },
  },
  {
    id: 'medz',
    name: 'Medz',
    shortName: 'Medz',
    sector: 'industrial',
    geography: 'MA',
    currency: 'EUR',
    parentId: 'cdg',
    ownership: 0.91,
    level: 1,
    kpi: { revenueMUSD: 195, ebitdaMarginPct: 14.7, netDebtMUSD: 85 },
    exposures: { commodities: ['Steel'], fx: ['EUR'] },
  },
];

export const entitiesById = Object.fromEntries(entities.map((e) => [e.id, e])) as Record<string, Entity>;

export const children = (parentId: string | null) => entities.filter((e) => e.parentId === parentId);
