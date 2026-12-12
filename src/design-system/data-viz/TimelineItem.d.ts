import type { ReactNode } from 'react';
import type { Severity } from '@/domain/models/types';
interface TimelineItemProps {
    /** Optional severity to colour the marker */
    severity?: Severity;
    /** Time text (already formatted) */
    time?: string;
    /** Right-aligned meta (e.g. source name) */
    meta?: ReactNode;
    /** Headline / first line */
    title: ReactNode;
    /** Body content */
    children?: ReactNode;
    /** Whether this is the last item — controls connector visibility */
    isLast?: boolean;
    /** Compact density */
    compact?: boolean;
    className?: string;
}
/**
 * TimelineItem — atomic timeline row used by the Event Timeline, post-mortem
 * panels, and any chronological narrative surface in the product.
 *
 * Anatomy: [time gutter] · [marker dot + vertical connector] · [content].
 */
export declare function TimelineItem({ severity, time, meta, title, children, isLast, compact, className, }: TimelineItemProps): import("react/jsx-runtime").JSX.Element;
export {};
