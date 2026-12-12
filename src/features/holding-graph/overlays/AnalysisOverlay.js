import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Fragment, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Check, Lightbulb, Radio, Share2, Zap } from 'lucide-react';
import { useStore } from '@/state/store';
import { bus } from '@/realtime/RealtimeBus';
import { cn } from '@/lib/cn';
const AI_PHASES = [
    { id: 1, Icon: Radio, label: 'Signal Detected', shortLabel: 'Signal' },
    { id: 2, Icon: Share2, label: 'Mapping Dependencies', shortLabel: 'Mapping' },
    { id: 3, Icon: Zap, label: 'Computing Propagation', shortLabel: 'Propagate' },
    { id: 4, Icon: Brain, label: 'Generating Analysis', shortLabel: 'Analysis' },
    { id: 5, Icon: Lightbulb, label: 'Surfacing Recommendations', shortLabel: 'Recommends' },
];
function useAiPhase(active) {
    const [phase, setPhase] = useState(0);
    const timerRef = useRef(null);
    useEffect(() => {
        if (!active) {
            setPhase(0);
            return;
        }
        const handle = (msg) => {
            switch (msg.type) {
                case 'event':
                    setPhase((p) => Math.max(p, 1));
                    break;
                case 'propagation':
                    setPhase((p) => Math.max(p, 2));
                    if (timerRef.current)
                        clearTimeout(timerRef.current);
                    timerRef.current = setTimeout(() => {
                        setPhase((p) => Math.max(p, 3));
                    }, 1200);
                    break;
                case 'reasoning':
                    setPhase((p) => Math.max(p, 4));
                    break;
                case 'recommendation':
                    setPhase((p) => Math.max(p, 5));
                    break;
            }
        };
        const unsub = bus.subscribe(handle);
        return () => {
            unsub();
            if (timerRef.current)
                clearTimeout(timerRef.current);
        };
    }, [active]);
    return phase;
}
export function AnalysisOverlay() {
    const status = useStore((s) => s.scenarioStatus);
    const progress = useStore((s) => s.scenarioProgress);
    const visible = status === 'running';
    const phase = useAiPhase(visible);
    const activePhase = phase > 0 ? AI_PHASES[phase - 1] : null;
    return (_jsx(AnimatePresence, { children: visible && (_jsx(motion.div, { initial: { opacity: 0, y: 14, scale: 0.96 }, animate: { opacity: 1, y: 0, scale: 1 }, exit: { opacity: 0, y: 14, scale: 0.96 }, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] }, className: "absolute bottom-4 left-4 z-20 glass rounded-lg shadow-glass", style: { width: "min(468px, calc(100% - 2rem))" }, children: _jsxs("div", { className: "px-4 py-3", children: [_jsxs("div", { className: "flex items-start gap-2.5 mb-3.5", children: [_jsx("div", { className: "w-5 h-5 rounded-sm bg-accent-intel/12 flex items-center justify-center shrink-0 mt-0.5", children: _jsx(Brain, { size: 11, className: "text-accent-intel" }) }), _jsxs("div", { className: "flex-1 min-w-0", children: [_jsx("div", { className: "text-[9.5px] uppercase tracking-widest text-ink-tertiary font-medium mb-0.5", children: "Sovereign Mind \u00B7 simulation" }), _jsx(AnimatePresence, { mode: "wait", children: _jsx(motion.div, { initial: { opacity: 0, y: 4 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -4 }, transition: { duration: 0.22 }, className: "text-[12.5px] font-semibold text-ink-primary leading-tight", children: activePhase ? `${activePhase.label}…` : 'Initialising…' }, phase) })] }), _jsxs("div", { className: "text-right shrink-0", children: [_jsxs("div", { className: "text-[9.5px] text-ink-tertiary", children: ["Phase ", Math.max(phase, 1), " of ", AI_PHASES.length] }), _jsxs("div", { className: "text-[13px] font-mono font-semibold text-ink-primary tabular-nums mt-0.5", children: [Math.round(progress * 100), "%"] })] })] }), _jsx("div", { className: "flex items-center mb-3", children: AI_PHASES.map((ph, i) => {
                            const done = phase > ph.id;
                            const active = phase === ph.id;
                            const pending = phase < ph.id;
                            const { Icon } = ph;
                            return (_jsxs(Fragment, { children: [i > 0 && (_jsx("div", { className: cn('flex-1 h-px transition-colors duration-700', done ? 'bg-accent-intel/55'
                                            : active ? 'bg-accent-intel/25'
                                                : 'bg-hairline/50') })), _jsxs("div", { className: "flex flex-col items-center gap-1 shrink-0", children: [_jsx("div", { className: cn('w-6 h-6 rounded-full flex items-center justify-center transition-all duration-500', done && 'bg-accent-positive/15 text-accent-positive', active && 'bg-accent-intel/20 text-accent-intel ring-1 ring-accent-intel/40', pending && 'bg-surface-2 text-ink-disabled'), children: done ? (_jsx(Check, { size: 10, strokeWidth: 2.5 })) : active ? (_jsx(motion.div, { animate: { scale: [1, 1.2, 1] }, transition: { duration: 1.5, repeat: Infinity, ease: 'easeInOut' }, children: _jsx(Icon, { size: 10 }) })) : (_jsx(Icon, { size: 10 })) }), _jsx("span", { className: cn('text-[7.5px] tracking-wide uppercase font-medium transition-colors duration-500', done && 'text-accent-positive', active && 'text-accent-intel', pending && 'text-ink-disabled'), children: ph.shortLabel })] })] }, ph.id));
                        }) }), _jsx("div", { className: "h-0.5 bg-surface-2 rounded-full overflow-hidden", children: _jsx(motion.div, { className: "h-full rounded-full bg-gradient-to-r from-accent-intel/60 to-accent-intel", animate: { width: `${Math.round(progress * 100)}%` }, transition: { duration: 0.25, ease: 'linear' } }) })] }) })) }));
}
