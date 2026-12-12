import type { Severity } from '@/domain/models/types';
interface RiskLevelIndicatorProps {
    /** Severity to convey */
    severity: Severity;
    /** 0..1 score — used to fill the segmented bar */
    score?: number;
    /** Show numeric value */
    showScore?: boolean;
    /** Compact mode renders just the bar */
    compact?: boolean;
    label?: string;
    className?: string;
}
/**
 * RiskLevelIndicator — segmented 4-step risk bar. The segment matching the
 * severity is filled in its colour; segments below stay neutral; segments
 * above stay dim. An optional numeric score sits at the right.
 */
export declare function RiskLevelIndicator({ severity, score, showScore, compact, label, className, }: RiskLevelIndicatorProps): import("react/jsx-runtime").JSX.Element;
export {};
