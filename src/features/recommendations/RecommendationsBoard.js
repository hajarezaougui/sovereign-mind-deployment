import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { motion, AnimatePresence } from 'framer-motion';
import { Anchor, Banknote, Check, Eye, GitMerge, Megaphone, ScissorsIcon, Sparkles, X } from 'lucide-react';
import { useStore } from '@/state/store';
import { Chip } from '@/design-system/primitives/Chip';
import { Button } from '@/design-system/primitives/Button';
import { LivePulse } from '@/design-system/motion/LivePulse';
import { formatCurrency } from '@/lib/format';
import { cn } from '@/lib/cn';
const catIcon = {
    hedge: Anchor,
    reallocate: GitMerge,
    divest: ScissorsIcon,
    communicate: Megaphone,
    monitor: Eye,
};
const catTone = {
    hedge: 'intel',
    reallocate: 'strategic',
    divest: 'critical',
    communicate: 'watch',
    monitor: 'positive',
};
function RecoCard({ reco, index }) {
    const setStatus = useStore((s) => s.setRecoStatus);
    const Icon = catIcon[reco.category];
    const tone = catTone[reco.category];
    return (_jsxs(motion.div, { layout: true, initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, x: -8 }, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1], delay: index * 0.05 }, className: "bg-surface border border-hairline rounded-md p-3 shadow-card hover:shadow-glass hover:border-accent-intel/30 transition-all", children: [_jsxs("div", { className: "flex items-start gap-2 mb-2", children: [_jsx("div", { className: cn('w-7 h-7 rounded-sm flex items-center justify-center shrink-0', tone === 'intel' && 'bg-accent-intel/10 text-accent-intel', tone === 'strategic' && 'bg-accent-strategic/10 text-accent-strategic', tone === 'positive' && 'bg-accent-positive/10 text-accent-positive', tone === 'critical' && 'bg-accent-critical/10 text-accent-critical', tone === 'watch' && 'bg-sev-watch/10 text-sev-watch'), children: _jsx(Icon, { size: 13 }) }), _jsxs("div", { className: "flex-1 min-w-0", children: [_jsx(Chip, { tone: tone, size: "sm", className: "mb-1", children: reco.category }), _jsx("div", { className: "text-[12.5px] font-medium text-ink-primary leading-snug", children: reco.title })] })] }), _jsx("p", { className: "text-[11.5px] text-ink-secondary leading-relaxed mb-2.5 line-clamp-3", children: reco.description }), _jsxs("div", { className: "grid grid-cols-2 gap-2 mb-2.5 pt-2 border-t border-hairline", children: [_jsxs("div", { children: [_jsx("div", { className: "text-[9.5px] uppercase tracking-wider text-ink-tertiary", children: "Impact" }), _jsx("div", { className: "text-[12.5px] font-mono font-medium text-ink-primary tabular-nums", children: formatCurrency(reco.impactEstimateMUSD * 1_000_000, 'USD') })] }), _jsxs("div", { children: [_jsx("div", { className: "text-[9.5px] uppercase tracking-wider text-ink-tertiary", children: "Window" }), _jsx("div", { className: "text-[12.5px] font-mono font-medium text-ink-primary tabular-nums", children: reco.timeToActHours < 24
                                    ? `${reco.timeToActHours}h`
                                    : `${Math.round(reco.timeToActHours / 24)}d` })] })] }), reco.status === 'arbitrate' && (_jsxs("div", { className: "flex items-center gap-1.5", children: [_jsxs(Button, { size: "sm", variant: "intel", onClick: () => setStatus(reco.id, 'accepted'), className: "flex-1", children: [_jsx(Check, { size: 12 }), " Accept"] }), _jsx(Button, { size: "sm", variant: "ghost", onClick: () => setStatus(reco.id, 'rejected'), children: _jsx(X, { size: 12 }) })] })), reco.status === 'accepted' && _jsx(Chip, { tone: "positive", dot: true, size: "sm", children: "Accepted" }), reco.status === 'rejected' && _jsx(Chip, { tone: "neutral", size: "sm", children: "Rejected" })] }));
}
export function RecommendationsBoard() {
    const recos = useStore((s) => s.recommendations);
    const arbitrate = recos.filter((r) => r.status === 'arbitrate');
    const accepted = recos.filter((r) => r.status === 'accepted');
    return (_jsxs("div", { className: "flex flex-col gap-2 h-full", children: [_jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("div", { className: "flex items-center gap-2", children: [_jsx(Banknote, { size: 13, className: "text-accent-strategic" }), _jsx("span", { className: "text-label text-ink-secondary", children: "Strategic Recommendations" })] }), _jsxs("span", { className: "text-[10.5px] font-mono text-ink-tertiary", children: [arbitrate.length, " pending \u00B7 ", accepted.length, " accepted"] })] }), _jsx(AnimatePresence, { children: recos.length > 0 && (_jsxs(motion.div, { initial: { opacity: 0, y: -4, scale: 0.98 }, animate: { opacity: 1, y: 0, scale: 1 }, exit: { opacity: 0 }, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] }, className: "flex items-center gap-2 px-2.5 py-1.5 bg-accent-intel/5 border border-accent-intel/15 rounded-sm", children: [_jsx(LivePulse, { severity: "elevated", size: "xs", active: true }), _jsx(Sparkles, { size: 11, className: "text-accent-intel shrink-0" }), _jsxs("span", { className: "text-[11px] text-accent-intel font-medium flex-1", children: ["Strategic AI generated", ' ', _jsx("span", { className: "font-semibold", children: recos.length }), ' ', "executive move", recos.length !== 1 ? 's' : ''] }), _jsx("span", { className: "text-[10px] text-ink-tertiary shrink-0", children: "just now" })] })) }), _jsx("div", { className: "flex-1 overflow-y-auto space-y-2 pr-1", children: _jsx(AnimatePresence, { mode: "popLayout", initial: false, children: recos.length === 0 ? (_jsxs(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, className: "text-[12px] text-ink-tertiary text-center py-8 border border-dashed border-hairline rounded-md", children: ["No active recommendations.", _jsx("div", { className: "text-[11px] mt-1", children: "AI will surface moves as material events propagate." })] })) : (recos.map((r, i) => _jsx(RecoCard, { reco: r, index: i }, r.id))) }) })] }));
}
