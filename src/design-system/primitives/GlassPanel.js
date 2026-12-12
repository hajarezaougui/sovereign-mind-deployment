import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { forwardRef } from 'react';
import { cn } from '@/lib/cn';
/**
 * GlassPanel — the canonical "I am floating above the context" surface.
 *
 * Use when overlaying the graph canvas, popovers near nodes, or any element
 * that should read as a "lifted" contextual layer. NOT to be used as a
 * generic card replacement (use Surface elevation="card" for that).
 */
export const GlassPanel = forwardRef(({ className, highlight = true, radius = 'md', children, ...props }, ref) => {
    return (_jsxs("div", { ref: ref, className: cn('glass relative isolate', radius === 'sm' && 'rounded-sm', radius === 'md' && 'rounded-md', radius === 'lg' && 'rounded-lg', radius === 'xl' && 'rounded-xl', className), ...props, children: [highlight && (_jsx("span", { "aria-hidden": true, className: "pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent" })), children] }));
});
GlassPanel.displayName = 'GlassPanel';
