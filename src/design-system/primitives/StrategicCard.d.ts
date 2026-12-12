import { type HTMLAttributes, type ReactNode } from 'react';
interface StrategicCardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
    /** Optional category tag rendered top-left */
    eyebrow?: ReactNode;
    /** Title rendered as main heading inside the card */
    title?: ReactNode;
    /** Right-side meta (chips, status, time) */
    meta?: ReactNode;
    /** Footer slot (actions, scores) */
    footer?: ReactNode;
    /** Subtle accent strip at the top — for severity priming */
    accentStrip?: 'intel' | 'positive' | 'strategic' | 'critical' | 'watch' | null;
    /** Interactive card — adds hover affordance */
    interactive?: boolean;
}
/**
 * StrategicCard — the canonical "named, structured" card for surfacing
 * strategic objects (recommendations, scenarios, exposure summaries).
 *
 * Slot anatomy: [accent strip] · [eyebrow + meta] · title · children · footer.
 *
 * For raw data display use the lower-level Surface primitive instead.
 */
export declare const StrategicCard: import("react").ForwardRefExoticComponent<StrategicCardProps & import("react").RefAttributes<HTMLDivElement>>;
export {};
