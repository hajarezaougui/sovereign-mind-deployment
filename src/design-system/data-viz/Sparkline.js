import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useMemo } from 'react';
import { cn } from '@/lib/cn';
const toneColors = {
    positive: 'rgb(31 138 107)',
    critical: 'rgb(192 57 43)',
    intel: 'rgb(46 107 230)',
    strategic: 'rgb(217 122 44)',
    neutral: 'rgb(74 79 92)',
};
export function Sparkline({ data, width = 96, height = 28, tone = 'neutral', fillArea = true, className, }) {
    const { path, area } = useMemo(() => {
        if (data.length < 2)
            return { path: '', area: '' };
        const min = Math.min(...data);
        const max = Math.max(...data);
        const range = max - min || 1;
        const stepX = width / (data.length - 1);
        const points = data.map((v, i) => {
            const x = i * stepX;
            const y = height - ((v - min) / range) * height;
            return [x, y];
        });
        const p = points
            .map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`)
            .join(' ');
        const a = `${p} L ${width} ${height} L 0 ${height} Z`;
        return { path: p, area: a };
    }, [data, width, height]);
    const color = toneColors[tone];
    return (_jsxs("svg", { width: width, height: height, viewBox: `0 0 ${width} ${height}`, className: cn('block overflow-visible', className), "aria-hidden": true, children: [fillArea && (_jsxs(_Fragment, { children: [_jsx("defs", { children: _jsxs("linearGradient", { id: `grad-${tone}`, x1: "0", y1: "0", x2: "0", y2: "1", children: [_jsx("stop", { offset: "0%", stopColor: color, stopOpacity: "0.18" }), _jsx("stop", { offset: "100%", stopColor: color, stopOpacity: "0" })] }) }), _jsx("path", { d: area, fill: `url(#grad-${tone})` })] })), _jsx("path", { d: path, fill: "none", stroke: color, strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round" })] }));
}
