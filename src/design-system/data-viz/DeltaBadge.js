import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { ArrowDown, ArrowUp, Minus } from 'lucide-react';
import { cn } from '@/lib/cn';
import { formatPercent } from '@/lib/format';
export function DeltaBadge({ value, invertColors = false, className }) {
    const isZero = Math.abs(value) < 0.01;
    const isPositive = value > 0;
    const isGood = invertColors ? !isPositive : isPositive;
    const color = isZero
        ? 'text-ink-tertiary'
        : isGood
            ? 'text-accent-positive'
            : 'text-accent-critical';
    return (_jsxs("span", { className: cn('inline-flex items-center gap-0.5 font-mono text-[12px] font-medium tabular-nums', color, className), children: [isZero ? _jsx(Minus, { size: 12 }) : isPositive ? _jsx(ArrowUp, { size: 12 }) : _jsx(ArrowDown, { size: 12 }), formatPercent(Math.abs(value), false)] }));
}
