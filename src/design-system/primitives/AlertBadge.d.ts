import type { Severity } from '@/domain/models/types';
interface AlertBadgeProps {
    severity: Severity;
    count?: number;
    label?: string;
    /** Show subtle live ring around badge */
    live?: boolean;
    className?: string;
    onClick?: () => void;
}
/**
 * AlertBadge — compact severity badge with optional count and live ring.
 * Anatomy: a colored chip with optional count pill + label. The live ring is
 * a slow halo, never aggressive.
 */
export declare function AlertBadge({ severity, count, label, live, className, onClick }: AlertBadgeProps): import("react/jsx-runtime").JSX.Element;
export {};
