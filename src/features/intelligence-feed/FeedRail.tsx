import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Filter, Radio } from 'lucide-react';
import { useStore } from '@/state/store';
import { useI18n } from '@/i18n';
import { Chip } from '@/design-system/primitives/Chip';
import { LivePulse } from '@/design-system/motion/LivePulse';
import { formatTime } from '@/lib/format';
import type { NewsEvent, Severity } from '@/domain/models/types';
import { cn } from '@/lib/cn';

const sevTone: Record<Severity, 'intel' | 'watch' | 'strategic' | 'critical'> = {
  info:     'intel',
  watch:    'watch',
  elevated: 'strategic',
  critical: 'critical',
};

// ─── Category colour identity ──────────────────────────────────────────────
const CATEGORY_HUE: Record<string, { hue: number; sat: number }> = {
  'Energy':          { hue: 38,  sat: 72 },
  'Geopolitics':     { hue: 0,   sat: 65 },
  'Central Banks':   { hue: 218, sat: 58 },
  'Regulation':      { hue: 255, sat: 50 },
  'Logistics':       { hue: 172, sat: 55 },
  'Supply Chain':    { hue: 30,  sat: 60 },
  'Financial Markets': { hue: 212, sat: 62 },
  'Industrial':      { hue: 200, sat: 52 },
  'Inflation':       { hue: 48,  sat: 70 },
  'Maritime':        { hue: 195, sat: 60 },
  'Macro':           { hue: 230, sat: 55 },
  'Strategic Infra': { hue: 270, sat: 50 },
};

function CategoryBadge({ category }: { category: string }) {
  const palette = CATEGORY_HUE[category] ?? { hue: 220, sat: 40 };
  const { hue, sat } = palette;
  return (
    <span
      className="text-[9.5px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded-xs"
      style={{
        color:            `hsl(${hue}deg, ${sat}%, 46%)`,
        backgroundColor:  `hsl(${hue}deg, ${sat}%, 94%)`,
        border:           `1px solid hsl(${hue}deg, ${sat}%, 82%)`,
      }}
    >
      {category}
    </span>
  );
}

// ─── Scanning skeleton shown for ~1.5s before AI hook is revealed ──────────
function ScanningContent() {
  return (
    <motion.div
      key="scanning"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="border-l-2 border-accent-intel/40 pl-2 mb-2 relative overflow-hidden rounded-r-sm bg-accent-intel/3"
    >
      {/* pulsing dots + label */}
      <div className="flex items-center gap-1.5 py-1 mb-1">
        <span className="flex gap-[3px]">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 0.75, repeat: Infinity, delay: i * 0.18 }}
              className="w-1 h-1 bg-accent-intel rounded-full inline-block"
            />
          ))}
        </span>
        <span className="text-[10.5px] text-accent-intel font-medium tracking-tight">
          AI scanning signal…
        </span>
      </div>

      {/* skeleton lines */}
      <div className="space-y-[5px] pb-1.5">
        <div className="h-1.5 bg-surface-2 rounded-full w-full animate-shimmer" />
        <div className="h-1.5 bg-surface-2 rounded-full w-10/12 animate-shimmer" style={{ animationDelay: '130ms' }} />
        <div className="h-1.5 bg-surface-2 rounded-full w-7/12 animate-shimmer" style={{ animationDelay: '260ms' }} />
      </div>

      {/* sweep line */}
      <motion.div
        className="absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-accent-intel/10 to-transparent pointer-events-none"
        animate={{ x: ['-100%', '500%'] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
      />
    </motion.div>
  );
}

function NormalContent({ event }: { event: NewsEvent }) {
  return (
    <motion.div
      key="content"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28 }}
    >
      {event.aiHook && (
        <div className="text-[12px] text-ink-secondary leading-snug border-l-2 border-accent-intel/30 pl-2 mb-2">
          <span className="text-accent-intel font-medium">AI · </span>
          {event.aiHook}
        </div>
      )}
      <button className="flex items-center gap-1 text-[11px] text-accent-intel font-medium hover:gap-1.5 transition-all">
        Investigate
        <ArrowRight size={11} />
      </button>
    </motion.div>
  );
}

function EventCard({ event }: { event: NewsEvent }) {
  const { t } = useI18n();
  const simTag = t('common.simulated');
  const isHighSeverity = event.severity === 'elevated' || event.severity === 'critical';
  const [scanning, setScanning] = useState(isHighSeverity);

  useEffect(() => {
    if (!isHighSeverity) return;
    const t = setTimeout(() => setScanning(false), 1500);
    return () => clearTimeout(t);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 14, scale: 0.97 }}
      animate={{ opacity: 1, y: 0,  scale: 1    }}
      exit   ={{ opacity: 0,        scale: 0.97 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'min-w-[340px] max-w-[360px] shrink-0 bg-surface border border-hairline rounded-md p-3 shadow-card relative overflow-hidden',
        event.severity === 'elevated' && 'border-sev-elevated/30',
        event.severity === 'critical' && 'border-sev-critical/40',
      )}
    >
      {/* top accent stripe */}
      {isHighSeverity && (
        <div
          className={cn(
            'absolute top-0 left-0 right-0 h-px',
            event.severity === 'elevated' ? 'bg-sev-elevated' : 'bg-sev-critical',
          )}
        />
      )}

      {/* header row: severity chip + time + source */}
      <div className="flex items-center gap-2 mb-1.5">
        <Chip tone={sevTone[event.severity]} dot size="sm">
          {event.severity}
        </Chip>
        <span className="text-[10.5px] font-mono text-ink-tertiary">{formatTime(event.timestamp)}</span>
        <span className="text-[10.5px] text-ink-tertiary">·</span>
        <span className="text-[10.5px] font-medium text-ink-secondary truncate flex-1">{event.source} <span className="font-normal text-ink-disabled">({simTag})</span></span>
      </div>

      {/* category badge */}
      <div className="mb-1.5">
        <CategoryBadge category={event.category} />
      </div>

      {/* headline */}
      <div className="text-[13.5px] font-medium text-ink-primary leading-snug mb-1.5">
        {event.headline}
      </div>

      {/* scanning → content transition */}
      <AnimatePresence mode="wait">
        {scanning ? (
          <ScanningContent key="scanning" />
        ) : (
          <NormalContent key="content" event={event} />
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ─── Feed header stats ────────────────────────────────────────────────────
function FeedStats({ total, elevated }: { total: number; elevated: number }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-[10.5px] font-mono text-ink-tertiary tabular-nums">
        {total} events
      </span>
      <AnimatePresence>
        {elevated > 0 && (
          <motion.span
            key={elevated}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="text-[10.5px] font-mono font-semibold tabular-nums text-sev-elevated"
          >
            {elevated} elevated
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────
export function FeedRail() {
  const events     = useStore((s) => s.events);
  const isRunning  = useStore((s) => s.scenarioStatus === 'running');
  const elevated   = events.filter((e) => e.severity === 'elevated' || e.severity === 'critical').length;

  return (
    <div className="h-[216px] border-t border-hairline bg-surface-2/40 backdrop-blur-sm shrink-0">
      {/* header bar */}
      <div className="h-9 px-4 flex items-center justify-between border-b border-hairline">
        <div className="flex items-center gap-2.5">
          <Radio size={13} className="text-accent-intel animate-pulse-soft" />
          <span className="text-label text-ink-secondary">Live Intelligence Feed</span>
          <FeedStats total={events.length} elevated={elevated} />
        </div>
        <div className="flex items-center gap-2">
          {isRunning && <LivePulse severity="elevated" size="xs" label="Scenario Active" />}
          <button className="flex items-center gap-1 px-2 h-6 text-[11px] text-ink-secondary hover:bg-surface rounded-xs">
            <Filter size={11} />
            Filters
          </button>
          <Chip tone="positive" dot size="sm">
            Streaming
          </Chip>
        </div>
      </div>

      {/* scrollable card row */}
      <div className="px-4 py-3 h-[calc(100%-36px)] overflow-x-auto overflow-y-hidden">
        <div className="flex gap-3 h-full items-stretch min-w-min">
          <AnimatePresence mode="sync" initial={false}>
            {events.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-[12px] text-ink-tertiary px-4 self-center"
              >
                Awaiting market signals…
              </motion.div>
            ) : (
              events.map((e) => <EventCard key={e.id} event={e} />)
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
