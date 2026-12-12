import type { NodeProps } from 'reactflow';
import type { Severity } from '@/domain/models/types';
import type { ExternalAnchor } from '../data/externalAnchors';
export interface AnchorNodeData {
    anchor: ExternalAnchor;
    impactSeverity?: Severity;
    selected?: boolean;
    dimmed?: boolean;
    highlighted?: boolean;
    scanning?: boolean;
}
export declare const MarketDependencyNode: import("react").NamedExoticComponent<NodeProps<AnchorNodeData>>;
export declare const RiskNode: import("react").NamedExoticComponent<NodeProps<AnchorNodeData>>;
export declare const FinancialExposureNode: import("react").NamedExoticComponent<NodeProps<AnchorNodeData>>;
