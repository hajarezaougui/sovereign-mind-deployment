import type { NodeProps } from 'reactflow';
import type { Entity, Severity } from '@/domain/models/types';
export interface EntityNodeData {
    entity: Entity;
    impactSeverity?: Severity;
    selected?: boolean;
    dimmed?: boolean;
    highlighted?: boolean;
    scanning?: boolean;
    /** A stable but deterministic 12-point series for the sparkline */
    spark?: number[];
    /** A stable delta to display in % */
    delta?: number;
    /** Risk severity used by the bar indicator (defaults to impactSeverity) */
    riskSeverity?: Severity;
}
export declare const HoldingNode: import("react").NamedExoticComponent<NodeProps<EntityNodeData>>;
export declare const SubsidiaryNode: import("react").NamedExoticComponent<NodeProps<EntityNodeData>>;
export declare const InfrastructureNode: import("react").NamedExoticComponent<NodeProps<EntityNodeData>>;
