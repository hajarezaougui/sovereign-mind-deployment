import type { ReactNode } from 'react';
interface SectionHeaderProps {
    index?: string | number;
    title: string;
    meta?: ReactNode;
    /** Decorative trailing rule */
    rule?: boolean;
    className?: string;
}
/**
 * SectionHeader — sober, numbered section divider used inside the reasoning
 * surface, exposure analytics, and any place where structured narrative is
 * laid out. Mirrors a McKinsey deck style: short label, faint index,
 * hairline rule.
 */
export declare function SectionHeader({ index, title, meta, rule, className }: SectionHeaderProps): import("react/jsx-runtime").JSX.Element;
export {};
