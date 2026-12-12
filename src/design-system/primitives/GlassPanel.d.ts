import { type HTMLAttributes } from 'react';
interface GlassPanelProps extends HTMLAttributes<HTMLDivElement> {
    /** Adds an extra inner highlight (institutional polish) */
    highlight?: boolean;
    /** Radius preset — default md */
    radius?: 'sm' | 'md' | 'lg' | 'xl';
}
/**
 * GlassPanel — the canonical "I am floating above the context" surface.
 *
 * Use when overlaying the graph canvas, popovers near nodes, or any element
 * that should read as a "lifted" contextual layer. NOT to be used as a
 * generic card replacement (use Surface elevation="card" for that).
 */
export declare const GlassPanel: import("react").ForwardRefExoticComponent<GlassPanelProps & import("react").RefAttributes<HTMLDivElement>>;
export {};
