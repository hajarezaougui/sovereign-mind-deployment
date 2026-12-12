import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/state/store';
import { cn } from '@/lib/cn';
/**
 * SystemVitalsBar — a compact 32-px strip at the top of the Command Deck.
 * Shows live system metrics: signals processed, subsidiaries monitored,
 * active events count, AI confidence, and a system-online indicator.
 *
 * Gives an immediate "operational command center" feel to the platform.
 */
function useSignalCounter(isRunning) {
    const [count, setCount] = useState(847);
    const intervalRef = useRef(null);
    useEffect(() => {
        if (isRunning) {
            intervalRef.current = setInterval(() => {
                setCount((c) => c + Math.floor(Math.random() * 3 + 1));
            }, 900);
        }
        else {
            if (intervalRef.current)
                clearInterval(intervalRef.current);
        }
        return () => {
            if (intervalRef.current)
                clearInterval(intervalRef.current);
        };
    }, [isRunning]);
    return count;
}
function AnimatedCount({ value }) {
    const [display, setDisplay] = useState(value);
    const prev = useRef(value);
    useEffect(() => {
        if (value === prev.current)
            return;
        prev.current = value;
        setDisplay(value);
    }, [value]);
    return (_jsx(motion.span, { initial: { y: -6, opacity: 0 }, animate: { y: 0, opacity: 1 }, transition: { duration: 0.22 }, className: "tabular-nums", children: display.toLocaleString() }, display));
}
function VitalStat({ label, value, live, tone = 'default' }) {
    return (_jsxs("div", { className: "flex items-center gap-1.5", children: [_jsx("span", { className: "text-[9.5px] uppercase tracking-wider text-ink-disabled", children: label }), _jsx("span", { className: cn('text-[10.5px] font-semibold font-mono tabular-nums', tone === 'default' && 'text-ink-secondary', tone === 'elevated' && 'text-sev-elevated', tone === 'positive' && 'text-accent-positive', tone === 'intel' && 'text-accent-intel'), children: typeof value === 'number' ? _jsx(AnimatedCount, { value: value }) : value }), live && (_jsx("span", { className: "w-1 h-1 bg-accent-intel rounded-full animate-pulse" }))] }));
}
export function SystemVitalsBar() {
    const events = useStore((s) => s.events);
    const isRunning = useStore((s) => s.scenarioStatus === 'running');
    const kpiOffsets = useStore((s) => s.kpiOffsets);
    const aiConfidence = 79 + Math.round(kpiOffsets.aiConfidence * 50);
    const signalCount = useSignalCounter(isRunning);
    const elevated = events.filter((e) => e.severity === 'elevated' || e.severity === 'critical').length;
    return (_jsxs("div", { className: "h-8 px-5 flex items-center gap-4 border-b border-hairline/60 bg-surface/50 shrink-0", children: [_jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [_jsxs("div", { className: "flex gap-0.5", children: [_jsx("div", { className: "w-1.5 h-1.5 bg-graphite-soft rounded-full" }), _jsx("div", { className: "w-1.5 h-1.5 bg-accent-intel rounded-full" })] }), _jsx("span", { className: "text-[10px] font-bold text-ink-primary tracking-widest uppercase", children: "CDG Holding" }), _jsx("div", { className: "vitals-sep" }), _jsx("span", { className: "text-[9.5px] text-ink-tertiary tracking-wide uppercase font-medium", children: "Sovereign Mind AI" })] }), _jsx("div", { className: "vitals-sep" }), _jsx(VitalStat, { label: "Signals", value: signalCount, live: isRunning }), _jsx("div", { className: "vitals-sep" }), _jsx(VitalStat, { label: "Subsidiaries", value: "12" }), _jsx("div", { className: "vitals-sep" }), _jsx(VitalStat, { label: "Active events", value: events.length, tone: elevated > 0 ? 'elevated' : 'default' }), _jsx("div", { className: "vitals-sep" }), _jsx(VitalStat, { label: "AI confidence", value: `${aiConfidence}%`, tone: "intel", live: isRunning }), _jsx("div", { className: "flex-1" }), _jsx(AnimatePresence, { children: isRunning && (_jsxs(motion.div, { initial: { opacity: 0, x: 8 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: 8 }, transition: { duration: 0.25 }, className: "flex items-center gap-1.5 mr-2", children: [_jsx("span", { className: "text-[9px] uppercase tracking-widest text-sev-elevated font-bold", children: "Scenario Live" }), _jsxs("span", { className: "relative flex h-1.5 w-1.5", children: [_jsx("span", { className: "animate-intel-ping absolute inline-flex h-full w-full rounded-full bg-sev-elevated opacity-60" }), _jsx("span", { className: "relative inline-flex rounded-full h-1.5 w-1.5 bg-sev-elevated" })] })] })) }), _jsxs("div", { className: "flex items-center gap-1.5 shrink-0", children: [_jsx(motion.div, { animate: { opacity: [1, 0.45, 1] }, transition: { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }, className: "w-1.5 h-1.5 bg-accent-positive rounded-full" }), _jsx("span", { className: "text-[9.5px] text-accent-positive font-bold tracking-wider uppercase", children: "System Online" })] })] }));
}
