import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { motion, useMotionValue, animate } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Surface } from '@/design-system/primitives/Surface';
import { DeltaBadge } from './DeltaBadge';
import { Sparkline } from './Sparkline';
import { cn } from '@/lib/cn';
function AnimatedNumber({ value, format }) {
    const mv = useMotionValue(value);
    const [display, setDisplay] = useState(format(value));
    useEffect(() => {
        const controls = animate(mv, value, {
            duration: 0.6,
            ease: [0.22, 1, 0.36, 1],
            onUpdate: (latest) => setDisplay(format(latest)),
        });
        return () => controls.stop();
    }, [value, format, mv]);
    return _jsx("span", { className: "tabular-nums", children: display });
}
export function KpiCard({ label, value, unit, horizon, delta, invertDeltaColor, sparkline, driver, tone = 'neutral', format = (v) => v.toLocaleString('en-US', { maximumFractionDigits: 2 }), className, }) {
    return (_jsxs(Surface, { className: cn('p-4 flex flex-col gap-2.5', className), children: [_jsx("div", { className: "flex items-center justify-between", children: _jsx("span", { className: "text-label text-ink-tertiary", children: label }) }), _jsxs("div", { className: "flex items-baseline gap-2", children: [_jsx(motion.span, { className: "text-[24px] leading-[28px] font-semibold tracking-tight text-ink-primary", children: _jsx(AnimatedNumber, { value: value, format: format }) }, Math.round(value * 100)), delta !== undefined && _jsx(DeltaBadge, { value: delta, invertColors: invertDeltaColor })] }), _jsxs("div", { className: "flex items-center justify-between gap-3 min-h-[28px]", children: [_jsxs("span", { className: "text-[11px] text-ink-tertiary tracking-wide", children: [unit && _jsx("span", { children: unit }), unit && horizon && _jsx("span", { className: "mx-1", children: "\u00B7" }), horizon && _jsx("span", { children: horizon })] }), sparkline && sparkline.length > 1 && _jsx(Sparkline, { data: sparkline, tone: tone })] }), driver && (_jsxs("div", { className: "border-t border-hairline pt-2.5 mt-0.5", children: [_jsx("span", { className: "text-[11px] text-ink-tertiary", children: "Driver: " }), _jsx("span", { className: "text-[11px] text-ink-secondary font-medium", children: driver.label }), driver.time && _jsxs("span", { className: "text-[11px] text-ink-tertiary ml-1.5", children: ["\u00B7 ", driver.time] })] }))] }));
}
