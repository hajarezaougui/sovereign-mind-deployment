import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Bell, Command, Search, User } from 'lucide-react';
import { useScenarioControllerCtx } from '@/app/providers/ScenarioControllerProvider';
import { useStore } from '@/state/store';
import { useI18n } from '@/i18n';
import { cn } from '@/lib/cn';
/**
 * TopIntelligenceBar — minimal MVP header.
 * Brand · search stub · run-demo control · language toggle · alerts · user.
 * (No ticker, no "AI Online" status — removed for the clean MVP.)
 */
export function TopIntelligenceBar() {
    const { start } = useScenarioControllerCtx();
    const { t } = useI18n();
    const setScene = useStore((s) => s.setScene);
    const events = useStore((s) => s.events);
    const autoStarted = useRef(false);
    const elevatedCount = events.filter((e) => e.severity === 'elevated' || e.severity === 'critical').length;
    // Auto-start once on mount for a live first impression
    useEffect(() => {
        if (autoStarted.current)
            return;
        autoStarted.current = true;
        const tmr = setTimeout(() => start(), 1400);
        return () => clearTimeout(tmr);
    }, [start]);
    return (_jsxs("header", { className: "h-14 border-b border-hairline bg-surface/85 backdrop-blur-md flex items-center px-3 sm:px-4 gap-2 sm:gap-4 z-30 relative shrink-0", children: [_jsx(Brand, {}), _jsx("div", { className: "flex-1" }), _jsxs("span", { title: t('topbar.simHint'), className: "hidden md:inline-flex items-center gap-1.5 h-7 px-2.5 rounded-sm border border-sev-watch/30 bg-sev-watch/8 text-[10.5px] font-medium text-sev-watch", children: [_jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-sev-watch" }), t('topbar.simBadge')] }), _jsx(CommandPaletteStub, {}), _jsx(LangToggle, {}), _jsx(AlertBadge, { count: elevatedCount, onClick: () => setScene('analysis'), label: t('topbar.openAlerts') }), _jsx("button", { disabled: true, "aria-label": t('common.unavailable'), title: t('common.unavailable'), className: "w-8 h-8 rounded-full bg-surface-2 border border-hairline flex items-center justify-center text-ink-tertiary opacity-60 cursor-not-allowed", children: _jsx(User, { size: 14 }) }), _jsx("span", { "aria-hidden": true, className: "absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-intel/30 to-transparent" })] }));
}
// ─── Alert badge ──────────────────────────────────────────────────────────────
function AlertBadge({ count, onClick, label }) {
    return (_jsxs("div", { className: "relative shrink-0", children: [_jsx("button", { onClick: onClick, "aria-label": label, title: label, className: cn('w-8 h-8 rounded-sm border flex items-center justify-center transition-all duration-300', count > 0
                    ? 'bg-sev-elevated/8 border-sev-elevated/30 text-sev-elevated animate-glow-pulse'
                    : 'bg-surface-2 border-hairline text-ink-tertiary hover:text-ink-secondary'), children: count > 0 ? _jsx(AlertTriangle, { size: 14 }) : _jsx(Bell, { size: 14 }) }), _jsx(AnimatePresence, { children: count > 0 && (_jsx(motion.span, { initial: { scale: 0.5, opacity: 0 }, animate: { scale: 1, opacity: 1 }, exit: { scale: 0.5, opacity: 0 }, transition: { type: 'spring', stiffness: 500, damping: 28 }, className: "absolute -top-1 -right-1 min-w-[14px] h-[14px] rounded-full bg-sev-elevated text-white text-[8.5px] font-bold font-mono flex items-center justify-center px-0.5 leading-none", children: count > 99 ? '99+' : count }, count)) })] }));
}
// ─── Language toggle ──────────────────────────────────────────────────────────
function LangToggle() {
    const language = useStore((s) => s.language);
    const setLanguage = useStore((s) => s.setLanguage);
    return (_jsx("div", { className: "flex items-center gap-0.5 h-8 px-1 rounded-sm border border-hairline bg-surface-2", children: ['en', 'fr'].map((lang) => (_jsx("button", { onClick: () => setLanguage(lang), className: cn('w-7 h-6 rounded-xs text-[10.5px] font-semibold uppercase tracking-widest transition-all duration-200', language === lang
                ? 'bg-surface text-accent-intel border border-hairline shadow-sm'
                : 'text-ink-disabled hover:text-ink-secondary'), children: lang }, lang))) }));
}
// ─── Brand ────────────────────────────────────────────────────────────────────
function Brand() {
    const { t } = useI18n();
    return (_jsxs("div", { className: "flex items-center gap-2.5 shrink-0", children: [_jsx("img", { src: "/logo.svg", alt: "Sovereign Mind logo", style: { height: 36, width: 36, objectFit: 'contain', display: 'block' } }), _jsxs("div", { className: "flex flex-col leading-none gap-0.5", children: [_jsx("span", { className: "text-[13px] font-bold tracking-tight text-ink-primary", children: "SOVEREIGN MIND" }), _jsx("span", { className: "text-[9px] text-ink-disabled tracking-widest uppercase font-medium", children: t('topbar.subtitle') })] })] }));
}
// ─── Command palette stub ─────────────────────────────────────────────────────
function CommandPaletteStub() {
    const { t } = useI18n();
    return (_jsxs("button", { disabled: true, "aria-label": t('common.unavailable'), title: t('common.unavailable'), className: "hidden sm:flex items-center gap-2 px-3 h-8 rounded-sm bg-surface-2 border border-hairline text-ink-tertiary opacity-60 cursor-not-allowed", children: [_jsx(Search, { size: 14 }), _jsx("span", { className: "text-[12px]", children: t('topbar.search') }), _jsxs("span", { className: "flex items-center gap-0.5 text-[10px] font-mono text-ink-disabled ml-2", children: [_jsx(Command, { size: 10 }), "K"] })] }));
}
