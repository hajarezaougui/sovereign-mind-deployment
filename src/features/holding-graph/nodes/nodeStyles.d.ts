import { type LucideIcon } from 'lucide-react';
import type { Sector } from '@/domain/models/types';
import type { AnchorKind } from '../data/externalAnchors';
/**
 * Single source of truth for the icon/accent used for any given sector or
 * anchor kind. Keeps the node renderers free of conditional logic clutter.
 */
export declare const sectorIcon: Record<Sector, LucideIcon>;
export type Accent = 'intel' | 'positive' | 'strategic' | 'critical' | 'watch' | 'neutral';
export declare const sectorAccent: Record<Sector, Accent>;
export declare const anchorKindIcon: Record<AnchorKind, LucideIcon>;
export declare const anchorKindAccent: Record<AnchorKind, Accent>;
export declare const subEntityIconBySector: Record<Sector, LucideIcon>;
