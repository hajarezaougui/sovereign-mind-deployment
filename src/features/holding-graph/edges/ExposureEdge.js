import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { memo } from 'react';
import { BaseEdge, getBezierPath } from 'reactflow';
import { resolveStroke } from './edgeUtils';
/**
 * ExposureEdge — dashed line. Represents non-structural sensitivities such
 * as commodity exposure, FX exposure, supply-chain sensitivity. Lighter
 * visual weight than OperationalEdge.
 */
export const ExposureEdge = memo(function ExposureEdge({ id, sourceX, sourceY, targetX, targetY, sourcePosition, targetPosition, data, }) {
    const [path] = getBezierPath({
        sourceX,
        sourceY,
        targetX,
        targetY,
        sourcePosition,
        targetPosition,
        curvature: 0.28,
    });
    const { stroke, width, opacity } = resolveStroke(data, 'rgba(20,22,28,0.22)');
    const animated = Boolean(data?.impacted || data?.highlighted);
    return (_jsxs(_Fragment, { children: [_jsx(BaseEdge, { id: id, path: path, style: {
                    stroke,
                    strokeWidth: Math.max(width - 0.2, 0.9),
                    opacity,
                    strokeDasharray: '5 4',
                    transition: 'stroke 600ms cubic-bezier(0.22,1,0.36,1), opacity 240ms ease',
                } }), animated && (_jsxs("circle", { r: 2.6, fill: stroke, children: [_jsx("animateMotion", { dur: "2s", repeatCount: "indefinite", path: path, rotate: "auto" }), _jsx("animate", { attributeName: "opacity", values: "0;1;0", dur: "2s", repeatCount: "indefinite" })] }))] }));
});
