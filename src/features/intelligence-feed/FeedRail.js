import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Filter, Radio } from 'lucide-react';
import { useStore } from '@/state/store';
import { useI18n } from '@/i18n';
import { Chip } from '@/design-system/primitives/Chip';
import { LivePulse } from '@/design-system/motion/LivePulse';
import { formatTime } from '@/lib/format';
import { cn } from '@/lib/cn';
const sevTone = {
    info: 'intel',
    watch: 'watch',
    elevated: 'strategic',
    critical: 'critical',
};
// ─── Category colour identity ──────────────────────────────────────────────
const CATEGORY_HUE = {
    'Energy': { hue: 38, sat: 72 },
    'Geopolitics': { hue: 0, sat: 65 },
    'Central Banks': { hue: 218, sat: 58 },
    'Regulation': { hue: 255, sat: 50 },
    'Logistics': { hue: 172, sat: 55 },
    'Supply Chain': { hue: 30, sat: 60 },
    'Financial Markets': { hue: 212, sat: 62 },
    'Industrial': { hue: 200, sat: 52 },
    'Inflation': { hue: 48, sat: 70 },
    'Maritime': { hue: 195, sat: 60 },
    'Macro': { hue: 230, sat: 55 },
    'Strategic Infra': { hue: 270, sat: 50 },
};
function CategoryBadge({ category }) {
    const palette = CATEGORY_HUE[category] ?? { hue: 220, sat: 40 };
    const { hue, sat } = palette;
    return (_jsx("span", { className: "text-[9.5px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded-xs", style: {
            color: `hsl(${hue}deg, ${sat}%, 46%)`,
            backgroundColor: `hsl(${hue}deg, ${sat}%, 94%)`,
            border: `1px solid hsl(${hue}deg, ${sat}%, 82%)`,
        }, children: category }));
}
// ─── Scanning skeleton shown for ~1.5s before AI hook is revealed ──────────
function ScanningContent() {
    return (_jsxs(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.2 }, className: "border-l-2 border-accent-intel/40 pl-2 mb-2 relative overflow-hidden rounded-r-sm bg-accent-intel/3", children: [_jsxs("div", { className: "flex items-center gap-1.5 py-1 mb-1", children: [_jsx("span", { className: "flex gap-[3px]", children: [0, 1, 2].map((i) => (_jsx(motion.span, { animate: { opacity: [0.3, 1, 0.3] }, transition: { duration: 0.75, repeat: Infinity, delay: i * 0.18 }, className: "w-1 h-1 bg-accent-intel rounded-full inline-block" }, i))) }), _jsx("span", { className: "text-[10.5px] text-accent-intel font-medium tracking-tight", children: "AI scanning signal\u2026" })] }), _jsxs("div", { className: "space-y-[5px] pb-1.5", children: [_jsx("div", { className: "h-1.5 bg-surface-2 rounded-full w-full animate-shimmer" }), _jsx("div", { className: "h-1.5 bg-surface-2 rounded-full w-10/12 animate-shimmer", style: { animationDelay: '130ms' } }), _jsx("div", { className: "h-1.5 bg-surface-2 rounded-full w-7/12 animate-shimmer", style: { animationDelay: '260ms' } })] }), _jsx(motion.div, { className: "absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-accent-intel/10 to-transparent pointer-events-none", animate: { x: ['-100%', '500%'] }, transition: { duration: 1.5, repeat: Infinity, ease: 'linear' } })] }, "scanning"));
}
function NormalContent({ event }) {
    return (_jsxs(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.28 }, children: [event.aiHook && (_jsxs("div", { className: "text-[12px] text-ink-secondary leading-snug border-l-2 border-accent-intel/30 pl-2 mb-2", children: [_jsx("span", { className: "text-accent-intel font-medium", children: "AI \u00B7 " }), event.aiHook] })), _jsxs("button", { className: "flex items-center gap-1 text-[11px] text-accent-intel font-medium hover:gap-1.5 transition-all", children: ["Investigate", _jsx(ArrowRight, { size: 11 })] })] }, "content"));
}
function EventCard({ event }) {
    const { t } = useI18n();
    const simTag = t('common.simulated');
    const isHighSeverity = event.severity === 'elevated' || event.severity === 'critical';
    const [scanning, setScanning] = useState(isHighSeverity);
    useEffect(() => {
        if (!isHighSeverity)
            return;
        const t = setTimeout(() => setScanning(false), 1500);
        return () => clearTimeout(t);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    return (_jsxs(motion.div, { layout: true, initial: { opacity: 0, y: 14, scale: 0.97 }, animate: { opacity: 1, y: 0, scale: 1 }, exit: { opacity: 0, scale: 0.97 }, transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] }, className: cn('min-w-[340px] max-w-[360px] shrink-0 bg-surface border border-hairline rounded-md p-3 shadow-card relative overflow-hidden', event.severity === 'elevated' && 'border-sev-elevated/30', event.severity === 'critical' && 'border-sev-critical/40'), children: [isHighSeverity && (_jsx("div", { className: cn('absolute top-0 left-0 right-0 h-px', event.severity === 'elevated' ? 'bg-sev-elevated' : 'bg-sev-critical') })), _jsxs("div", { className: "flex items-center gap-2 mb-1.5", children: [_jsx(Chip, { tone: sevTone[event.severity], dot: true, size: "sm", children: event.severity }), _jsx("span", { className: "text-[10.5px] font-mono text-ink-tertiary", children: formatTime(event.timestamp) }), _jsx("span", { className: "text-[10.5px] text-ink-tertiary", children: "\u00B7" }), _jsxs("span", { className: "text-[10.5px] font-medium text-ink-secondary truncate flex-1", children: [event.source, " ", _jsxs("span", { className: "font-normal text-ink-disabled", children: ["(", simTag, ")"] })] })] }), _jsx("div", { className: "mb-1.5", children: _jsx(CategoryBadge, { category: event.category }) }), _jsx("div", { className: "text-[13.5px] font-medium text-ink-primary leading-snug mb-1.5", children: event.headline }), _jsx(AnimatePresence, { mode: "wait", children: scanning ? (_jsx(ScanningContent, {}, "scanning")) : (_jsx(NormalContent, { event: event }, "content")) })] }));
}
// ─── Feed header stats ────────────────────────────────────────────────────
function FeedStats({ total, elevated }) {
    return (_jsxs("div", { className: "flex items-center gap-3", children: [_jsxs("span", { className: "text-[10.5px] font-mono text-ink-tertiary tabular-nums", children: [total, " events"] }), _jsx(AnimatePresence, { children: elevated > 0 && (_jsxs(motion.span, { initial: { opacity: 0, scale: 0.8 }, animate: { opacity: 1, scale: 1 }, exit: { opacity: 0, scale: 0.8 }, className: "text-[10.5px] font-mono font-semibold tabular-nums text-sev-elevated", children: [elevated, " elevated"] }, elevated)) })] }));
}
// ─── Main component ───────────────────────────────────────────────────────
export function FeedRail() {
    const events = useStore((s) => s.events);
    const isRunning = useStore((s) => s.scenarioStatus === 'running');
    const elevated = events.filter((e) => e.severity === 'elevated' || e.severity === 'critical').length;
    return (_jsxs("div", { className: "h-[216px] border-t border-hairline bg-surface-2/40 backdrop-blur-sm shrink-0", children: [_jsxs("div", { className: "h-9 px-4 flex items-center justify-between border-b border-hairline", children: [_jsxs("div", { className: "flex items-center gap-2.5", children: [_jsx(Radio, { size: 13, className: "text-accent-intel animate-pulse-soft" }), _jsx("span", { className: "text-label text-ink-secondary", children: "Live Intelligence Feed" }), _jsx(FeedStats, { total: events.length, elevated: elevated })] }), _jsxs("div", { className: "flex items-center gap-2", children: [isRunning && _jsx(LivePulse, { severity: "elevated", size: "xs", label: "Scenario Active" }), _jsxs("button", { className: "flex items-center gap-1 px-2 h-6 text-[11px] text-ink-secondary hover:bg-surface rounded-xs", children: [_jsx(Filter, { size: 11 }), "Filters"] }), _jsx(Chip, { tone: "positive", dot: true, size: "sm", children: "Streaming" })] })] }), _jsx("div", { className: "px-4 py-3 h-[calc(100%-36px)] overflow-x-auto overflow-y-hidden", children: _jsx("div", { className: "flex gap-3 h-full items-stretch min-w-min", children: _jsx(AnimatePresence, { mode: "sync", initial: false, children: events.length === 0 ? (_jsx(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, className: "text-[12px] text-ink-tertiary px-4 self-center", children: "Awaiting market signals\u2026" })) : (events.map((e) => _jsx(EventCard, { event: e }, e.id))) }) }) })] }));
}
