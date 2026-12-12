import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';
/**
 * CausalChain — renders a vertical causal flow from the pre-built
 * propagation steps in a Reasoning section. Each node is a pill and
 * connector lines carry the mechanism text.
 */
export function CausalChain({ steps, className }) {
    if (!steps.length)
        return null;
    const nodes = [steps[0].from, ...steps.map((s) => s.to)];
    return (_jsx("div", { className: cn('flex flex-col', className), children: nodes.map((node, idx) => {
            const connector = idx > 0 ? steps[idx - 1] : null;
            const isFirst = idx === 0;
            const isLast = idx === nodes.length - 1;
            return (_jsxs("div", { children: [connector && (_jsxs(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { delay: 0.18 + idx * 0.1, duration: 0.3 }, className: "flex gap-3 py-1 pl-[11px]", children: [_jsx("div", { className: "w-px self-stretch bg-accent-intel/25 shrink-0" }), _jsx("span", { className: "text-[10px] text-ink-disabled italic leading-relaxed", children: connector.mechanism })] })), _jsxs(motion.div, { initial: { opacity: 0, x: -10 }, animate: { opacity: 1, x: 0 }, transition: { delay: 0.1 + idx * 0.1, duration: 0.3, ease: [0.22, 1, 0.36, 1] }, className: cn('flex items-center gap-2.5 px-2.5 py-1.5 rounded-sm border text-[12px] font-medium', isFirst
                            ? 'bg-sev-elevated/8 border-sev-elevated/25 text-ink-primary'
                            : isLast
                                ? 'bg-accent-strategic/6 border-accent-strategic/20 text-ink-secondary'
                                : 'bg-surface-2 border-hairline text-ink-secondary'), children: [_jsx("div", { className: cn('w-2 h-2 rounded-full shrink-0', isFirst ? 'bg-sev-elevated' : isLast ? 'bg-accent-strategic' : 'bg-accent-intel') }), _jsx("span", { className: "flex-1", children: node }), isFirst && (_jsx("span", { className: "text-[9px] uppercase tracking-widest text-sev-elevated font-semibold shrink-0", children: "Trigger" })), isLast && (_jsx("span", { className: "text-[9px] uppercase tracking-widest text-accent-strategic shrink-0", children: "Terminal" }))] })] }, idx));
        }) }));
}
