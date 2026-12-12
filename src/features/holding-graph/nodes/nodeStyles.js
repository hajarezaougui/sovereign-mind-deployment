import { Anchor, Banknote, Briefcase, Building2, Cog, Coins, Factory, Fuel, Gavel, Globe2, Layers, LineChart, Sprout, Wifi, Zap, } from 'lucide-react';
/**
 * Single source of truth for the icon/accent used for any given sector or
 * anchor kind. Keeps the node renderers free of conditional logic clutter.
 */
export const sectorIcon = {
    energy: Zap,
    'transport-logistics': Anchor,
    'financial-services': Banknote,
    'real-estate': Building2,
    agribusiness: Sprout,
    'tech-telecom': Wifi,
    industrial: Factory,
    holding: Briefcase,
};
export const sectorAccent = {
    energy: 'strategic',
    'transport-logistics': 'intel',
    'financial-services': 'positive',
    'real-estate': 'neutral',
    agribusiness: 'positive',
    'tech-telecom': 'intel',
    industrial: 'neutral',
    holding: 'neutral',
};
export const anchorKindIcon = {
    market: LineChart,
    risk: Gavel,
    exposure: Coins,
};
export const anchorKindAccent = {
    market: 'intel',
    risk: 'watch',
    exposure: 'strategic',
};
// Specialised icons for "Infrastructure" sub-entities — drives slightly
// richer visual storytelling on level-2 nodes that are operational assets.
export const subEntityIconBySector = {
    ...sectorIcon,
    energy: Fuel, // refining / fuel distribution
    industrial: Cog, // works / plants
    agribusiness: Layers,
    'transport-logistics': Anchor,
    'real-estate': Building2,
    'financial-services': Banknote,
    'tech-telecom': Globe2,
    holding: Briefcase,
};
