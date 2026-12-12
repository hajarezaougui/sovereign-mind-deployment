import {
  Anchor,
  Banknote,
  Briefcase,
  Building2,
  Cog,
  Coins,
  Factory,
  Fuel,
  Gavel,
  Globe2,
  Layers,
  LineChart,
  Sprout,
  Wifi,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import type { Sector } from '@/domain/models/types';
import type { AnchorKind } from '../data/externalAnchors';

/**
 * Single source of truth for the icon/accent used for any given sector or
 * anchor kind. Keeps the node renderers free of conditional logic clutter.
 */

export const sectorIcon: Record<Sector, LucideIcon> = {
  energy: Zap,
  'transport-logistics': Anchor,
  'financial-services': Banknote,
  'real-estate': Building2,
  agribusiness: Sprout,
  'tech-telecom': Wifi,
  industrial: Factory,
  holding: Briefcase,
};

export type Accent = 'intel' | 'positive' | 'strategic' | 'critical' | 'watch' | 'neutral';

export const sectorAccent: Record<Sector, Accent> = {
  energy: 'strategic',
  'transport-logistics': 'intel',
  'financial-services': 'positive',
  'real-estate': 'neutral',
  agribusiness: 'positive',
  'tech-telecom': 'intel',
  industrial: 'neutral',
  holding: 'neutral',
};

export const anchorKindIcon: Record<AnchorKind, LucideIcon> = {
  market: LineChart,
  risk: Gavel,
  exposure: Coins,
};

export const anchorKindAccent: Record<AnchorKind, Accent> = {
  market: 'intel',
  risk: 'watch',
  exposure: 'strategic',
};

// Specialised icons for "Infrastructure" sub-entities — drives slightly
// richer visual storytelling on level-2 nodes that are operational assets.
export const subEntityIconBySector: Record<Sector, LucideIcon> = {
  ...sectorIcon,
  energy: Fuel,        // refining / fuel distribution
  industrial: Cog,     // works / plants
  agribusiness: Layers,
  'transport-logistics': Anchor,
  'real-estate': Building2,
  'financial-services': Banknote,
  'tech-telecom': Globe2,
  holding: Briefcase,
};
