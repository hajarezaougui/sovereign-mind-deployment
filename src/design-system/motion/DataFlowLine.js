import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId } from 'react';
import { cn } from '@/lib/cn';
import { severityHex } from '@/design-system/tokens/severity';
/**
 * DataFlowLine — a low-level SVG primitive that draws a Bézier line between
 * two points with travelling particles. Used to depict "data is moving" in
 * lightweight contexts (mini reasoning diagrams, sidebar viz, popovers).
 *
 * For the main holding graph use the ImpactEdge component instead.
 */
export function DataFlowLine({ from, to, severity = 'info', duration = 1.6, showStroke = true, particles = 1, width = 200, height = 80, className, }) {
    const id = useId();
    const x1 = from.x * width;
    const y1 = from.y * height;
    const x2 = to.x * width;
    const y2 = to.y * height;
    // Curved path — control points pulled toward middle for an elegant bend
    const cx = (x1 + x2) / 2;
    const cy = (y1 + y2) / 2 - Math.min(20, Math.abs(x2 - x1) * 0.18);
    const path = `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`;
    const color = severityHex[severity];
    return (_jsxs("svg", { width: width, height: height, viewBox: `0 0 ${width} ${height}`, className: cn('block overflow-visible', className), "aria-hidden": true, children: [_jsx("defs", { children: _jsxs("linearGradient", { id: `stroke-${id}`, x1: "0", y1: "0", x2: "1", y2: "0", children: [_jsx("stop", { offset: "0%", stopColor: color, stopOpacity: "0.1" }), _jsx("stop", { offset: "50%", stopColor: color, stopOpacity: "0.6" }), _jsx("stop", { offset: "100%", stopColor: color, stopOpacity: "0.1" })] }) }), showStroke && (_jsx("path", { d: path, stroke: `url(#stroke-${id})`, strokeWidth: 1.2, fill: "none", strokeLinecap: "round" })), Array.from({ length: particles }).map((_, i) => (_jsxs("circle", { r: 2.5, fill: color, children: [_jsx("animateMotion", { dur: `${duration}s`, repeatCount: "indefinite", path: path, rotate: "auto", begin: `${(duration / particles) * i}s` }), _jsx("animate", { attributeName: "opacity", values: "0;1;0", dur: `${duration}s`, repeatCount: "indefinite", begin: `${(duration / particles) * i}s` })] }, i)))] }));
}
