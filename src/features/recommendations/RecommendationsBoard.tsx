import { motion, AnimatePresence } from 'framer-motion';
import { Anchor, Banknote, Check, Eye, GitMerge, Megaphone, ScissorsIcon, Sparkles, X } from 'lucide-react';
import { useStore } from '@/state/store';
import { Chip } from '@/design-system/primitives/Chip';
import { Button } from '@/design-system/primitives/Button';
import { LivePulse } from '@/design-system/motion/LivePulse';
import { formatCurrency } from '@/lib/format';
import type { Recommendation } from '@/domain/models/types';
import { cn } from '@/lib/cn';

const catIcon = {
  hedge:       Anchor,
  reallocate:  GitMerge,
  divest:      ScissorsIcon,
  communicate: Megaphone,
  monitor:     Eye,
} as const;

const catTone = {
  hedge:       'intel',
  reallocate:  'strategic',
  divest:      'critical',
  communicate: 'watch',
  monitor:     'positive',
} as const;

function RecoCard({ reco, index }: { reco: Recommendation; index: number }) {
  const setStatus = useStore((s) => s.setRecoStatus);
  const Icon = catIcon[reco.category];
  const tone = catTone[reco.category];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -8 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1], delay: index * 0.05 }}
      className="bg-surface border border-hairline rounded-md p-3 shadow-card hover:shadow-glass hover:border-accent-intel/30 transition-all"
    >
      <div className="flex items-start gap-2 mb-2">
        <div
          className={cn(
            'w-7 h-7 rounded-sm flex items-center justify-center shrink-0',
            tone === 'intel'     && 'bg-accent-intel/10 text-accent-intel',
            tone === 'strategic' && 'bg-accent-strategic/10 text-accent-strategic',
            tone === 'positive'  && 'bg-accent-positive/10 text-accent-positive',
            tone === 'critical'  && 'bg-accent-critical/10 text-accent-critical',
            tone === 'watch'     && 'bg-sev-watch/10 text-sev-watch',
          )}
        >
          <Icon size={13} />
        </div>
        <div className="flex-1 min-w-0">
          <Chip tone={tone} size="sm" className="mb-1">
            {reco.category}
          </Chip>
          <div className="text-[12.5px] font-medium text-ink-primary leading-snug">
            {reco.title}
          </div>
        </div>
      </div>

      <p className="text-[11.5px] text-ink-secondary leading-relaxed mb-2.5 line-clamp-3">
        {reco.description}
      </p>

      <div className="grid grid-cols-2 gap-2 mb-2.5 pt-2 border-t border-hairline">
        <div>
          <div className="text-[9.5px] uppercase tracking-wider text-ink-tertiary">Impact</div>
          <div className="text-[12.5px] font-mono font-medium text-ink-primary tabular-nums">
            {formatCurrency(reco.impactEstimateMUSD * 1_000_000, 'USD')}
          </div>
        </div>
        <div>
          <div className="text-[9.5px] uppercase tracking-wider text-ink-tertiary">Window</div>
          <div className="text-[12.5px] font-mono font-medium text-ink-primary tabular-nums">
            {reco.timeToActHours < 24
              ? `${reco.timeToActHours}h`
              : `${Math.round(reco.timeToActHours / 24)}d`}
          </div>
        </div>
      </div>

      {reco.status === 'arbitrate' && (
        <div className="flex items-center gap-1.5">
          <Button size="sm" variant="intel" onClick={() => setStatus(reco.id, 'accepted')} className="flex-1">
            <Check size={12} /> Accept
          </Button>
          <Button size="sm" variant="ghost" onClick={() => setStatus(reco.id, 'rejected')}>
            <X size={12} />
          </Button>
        </div>
      )}
      {reco.status === 'accepted' && <Chip tone="positive" dot size="sm">Accepted</Chip>}
      {reco.status === 'rejected' && <Chip tone="neutral" size="sm">Rejected</Chip>}
    </motion.div>
  );
}

export function RecommendationsBoard() {
  const recos    = useStore((s) => s.recommendations);
  const arbitrate = recos.filter((r) => r.status === 'arbitrate');
  const accepted  = recos.filter((r) => r.status === 'accepted');

  return (
    <div className="flex flex-col gap-2 h-full">

      {/* ── Header ─────────────────────────────────────────────────────── */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Banknote size={13} className="text-accent-strategic" />
          <span className="text-label text-ink-secondary">Strategic Recommendations</span>
        </div>
        <span className="text-[10.5px] font-mono text-ink-tertiary">
          {arbitrate.length} pending · {accepted.length} accepted
        </span>
      </div>

      {/* ── AI generated banner (appears when first recos arrive) ─────── */}
      <AnimatePresence>
        {recos.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -4, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-2 px-2.5 py-1.5 bg-accent-intel/5 border border-accent-intel/15 rounded-sm"
          >
            <LivePulse severity="elevated" size="xs" active />
            <Sparkles size={11} className="text-accent-intel shrink-0" />
            <span className="text-[11px] text-accent-intel font-medium flex-1">
              Strategic AI generated{' '}
              <span className="font-semibold">{recos.length}</span>{' '}
              executive move{recos.length !== 1 ? 's' : ''}
            </span>
            <span className="text-[10px] text-ink-tertiary shrink-0">just now</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Card list ──────────────────────────────────────────────────── */}
      <div className="flex-1 overflow-y-auto space-y-2 pr-1">
        <AnimatePresence mode="popLayout" initial={false}>
          {recos.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-[12px] text-ink-tertiary text-center py-8 border border-dashed border-hairline rounded-md"
            >
              No active recommendations.
              <div className="text-[11px] mt-1">
                AI will surface moves as material events propagate.
              </div>
            </motion.div>
          ) : (
            recos.map((r, i) => <RecoCard key={r.id} reco={r} index={i} />)
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
