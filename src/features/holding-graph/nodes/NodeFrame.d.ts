import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import type { Severity } from '@/domain/models/types';
export type NodeSize = 'xl' | 'lg' | 'md' | 'sm';
export type NodeKind = 'holding' | 'subsidiary' | 'infrastructure' | 'market' | 'risk' | 'exposure';
interface NodeFrameProps {
    icon: LucideIcon;
    title: string;
    subtitle?: string;
    /** Compact stripe colour token (sector / kind) */
    accent?: 'intel' | 'positive' | 'strategic' | 'critical' | 'watch' | 'neutral';
    size?: NodeSize;
    kind?: NodeKind;
    impactSeverity?: Severity;
    selected?: boolean;
    dimmed?: boolean;
    highlighted?: boolean;
    /** Slot rendered under title — KPI, value, sparkline... */
    children?: ReactNode;
    /** Optional footer row — risk bar, tags */
    footer?: ReactNode;
    /** When true, the node renders an "AI is scanning me" overlay one-shot */
    scanning?: boolean;
}
/**
 * NodeFrame — shared card chrome for every graph node. The frame handles:
 *
 *  - sizing presets
 *  - left sector/accent stripe
 *  - icon + title + subtitle header
 *  - selected / highlighted / dimmed / impacted states
 *  - hidden React Flow handles
 *  - one-shot AI scanning overlay (radial pulse anchored to the card)
 *
 * Domain-specific content lives in the children/footer slots so each node
 * type stays small and focused.
 */
export declare function NodeFrame({ icon: Icon, title, subtitle, accent, size, kind, impactSeverity, selected, dimmed, highlighted, children, footer, scanning, }: NodeFrameProps): import("react/jsx-runtime").JSX.Element;
export {};
