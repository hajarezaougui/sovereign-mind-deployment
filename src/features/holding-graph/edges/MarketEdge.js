import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { memo } from 'react';
import { BaseEdge, getBezierPath } from 'reactflow';
import { resolveStroke } from './edgeUtils';
/**
 * MarketEdge — dotted, lightest weight. For direct market dependencies
 * (commodity benchmark, FX rate) where the relationship is informational
 * rather than structural.
 */
export const MarketEdge = memo(function MarketEdge({ id, sourceX, sourceY, targetX, targetY, sourcePosition, targetPosition, data, }) {
    const [path] = getBezierPath({
        sourceX,
        sourceY,
        targetX,
        targetY,
        sourcePosition,
        targetPosition,
        curvature: 0.32,
    });
    const { stroke, width, opacity } = resolveStroke(data, 'rgba(46,107,230,0.36)');
    const animated = Boolean(data?.impacted || data?.highlighted);
    return (_jsxs(_Fragment, { children: [_jsx(BaseEdge, { id: id, path: path, style: {
                    stroke,
                    strokeWidth: Math.max(width - 0.3, 0.8),
                    opacity,
                    strokeDasharray: '1.4 4',
                    strokeLinecap: 'round',
                    transition: 'stroke 600ms cubic-bezier(0.22,1,0.36,1), opacity 240ms ease',
                } }), animated && (_jsxs("circle", { r: 2.4, fill: stroke, children: [_jsx("animateMotion", { dur: "1.8s", repeatCount: "indefinite", path: path, rotate: "auto" }), _jsx("animate", { attributeName: "opacity", values: "0;1;0", dur: "1.8s", repeatCount: "indefinite" })] }))] }));
});
