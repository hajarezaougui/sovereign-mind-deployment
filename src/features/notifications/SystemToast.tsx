import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, CheckCircle2, Radio, Sparkles, Zap, type LucideIcon } from 'lucide-react';
import { useStore } from '@/state/store';
import { cn } from '@/lib/cn';

// ─── Toast shape ──────────────────────────────────────────────────────────────
type ToastKind = 'event' | 'reasoning' | 'recommendation' | 'propagation' | 'system';

interface ToastEntry {
  id: string;
  kind: ToastKind;
  title: string;
  subtitle?: string;
}

const KIND_CONFIG: Record<ToastKind, {
  Icon: LucideIcon;
  iconClass: string;
  borderClass: string;
  bgClass: string;
}> = {
  event: {
    Icon: Radio,
    iconClass: 'text-sev-elevated',
    borderClass: 'border-sev-elevated/25',
    bgClass: 'bg-sev-elevated/5',
  },
  reasoning: {
    Icon: Brain,
    iconClass: 'text-accent-intel',
    borderClass: 'border-accent-intel/25',
    bgClass: 'bg-accent-intel/5',
  },
  recommendation: {
    Icon: Sparkles,
    iconClass: 'text-accent-positive',
    borderClass: 'border-accent-positive/25',
    bgClass: 'bg-accent-positive/5',
  },
  propagation: {
    Icon: Zap,
    iconClass: 'text-sev-elevated',
    borderClass: 'border-sev-elevated/20',
    bgClass: 'bg-sev-elevated/4',
  },
  system: {
    Icon: CheckCircle2,
    iconClass: 'text-accent-intel',
    borderClass: 'border-hairline',
    bgClass: 'bg-surface',
  },
};

// ─── Single toast ─────────────────────────────────────────────────────────────
function Toast({ entry, onDone }: { entry: ToastEntry; onDone: () => void }) {
  const cfg = KIND_CONFIG[entry.kind];

  useEffect(() => {
    const t = setTimeout(onDone, 4200);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 32, scale: 0.96 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 32, scale: 0.95 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'flex items-start gap-3 px-3.5 py-3 rounded-lg border shadow-lg backdrop-blur-sm',
        'min-w-[280px] max-w-[340px]',
        cfg.bgClass,
        cfg.borderClass,
      )}
    >
      {/* Icon */}
      <div className="w-7 h-7 rounded-md bg-surface flex items-center justify-center shrink-0 mt-0.5 shadow-sm border border-hairline">
        <cfg.Icon size={13} className={cfg.iconClass} />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="text-[12.5px] font-semibold text-ink-primary leading-tight">
          {entry.title}
        </div>
        {entry.subtitle && (
          <div className="text-[11px] text-ink-tertiary mt-0.5 leading-relaxed">
            {entry.subtitle}
          </div>
        )}
      </div>

      {/* Progress bar */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-px rounded-b-lg"
        style={{ background: 'rgba(228,228,222,0.8)', transformOrigin: 'left' }}
        initial={{ scaleX: 1 }}
        animate={{ scaleX: 0 }}
        transition={{ duration: 4.2, ease: 'linear' }}
      />
    </motion.div>
  );
}

// ─── Main component — watches store and generates toasts ──────────────────────
export function SystemToast() {
  const [toasts,      setToasts]      = useState<ToastEntry[]>([]);
  const events        = useStore((s) => s.events);
  const reasonings    = useStore((s) => s.reasonings);
  const recommendations = useStore((s) => s.recommendations);
  const scenarioStatus  = useStore((s) => s.scenarioStatus);

  const prevEventsLen  = useRef(0);
  const prevRsnLen     = useRef(0);
  const prevRecoLen    = useRef(0);
  const prevStatus     = useRef<string>('idle');

  const lastByKind = useRef<Partial<Record<ToastKind, number>>>({});

  const push = (entry: Omit<ToastEntry, 'id'>) => {
    // Throttle repeats of the same kind so bursts don't flood the screen.
    const now = Date.now();
    const last = lastByKind.current[entry.kind] ?? 0;
    if (entry.kind !== 'system' && now - last < 6000) return;
    lastByKind.current[entry.kind] = now;
    const id = `${now}-${Math.random()}`;
    setToasts((t) => [...t.slice(-2), { ...entry, id }]);
  };

  // ── Scenario status ────────────────────────────────────────────────────
  useEffect(() => {
    if (prevStatus.current === 'idle' && scenarioStatus === 'running') {
      push({ kind: 'system', title: 'Scenario started', subtitle: 'Simulation running — events are fictional' });
    }
    if (prevStatus.current === 'running' && scenarioStatus === 'complete') {
      push({ kind: 'system', title: 'Scenario complete', subtitle: 'Strategic analysis delivered — review recommendations' });
    }
    prevStatus.current = scenarioStatus;
  }, [scenarioStatus]);

  // ── New elevated/critical events ───────────────────────────────────────
  useEffect(() => {
    if (events.length <= prevEventsLen.current) {
      prevEventsLen.current = events.length;
      return;
    }
    const newEvents = events.slice(prevEventsLen.current);
    prevEventsLen.current = events.length;

    newEvents
      .filter((e) => e.severity === 'elevated' || e.severity === 'critical')
      .forEach((e) => {
        push({
          kind: 'event',
          title: e.severity === 'critical' ? '⚠ Critical signal detected' : 'Elevated signal detected',
          subtitle: e.headline.slice(0, 72) + (e.headline.length > 72 ? '…' : ''),
        });
      });
  }, [events]);

  // ── New reasoning ──────────────────────────────────────────────────────
  useEffect(() => {
    if (reasonings.length <= prevRsnLen.current) {
      prevRsnLen.current = reasonings.length;
      return;
    }
    prevRsnLen.current = reasonings.length;
    push({
      kind: 'reasoning',
      title: 'Causal analysis ready',
      subtitle: `Confidence ${Math.round((reasonings[reasonings.length - 1]?.confidence ?? 0.84) * 100)}% · simulated reasoning`,
    });
  }, [reasonings]);

  // ── New recommendations ────────────────────────────────────────────────
  useEffect(() => {
    if (recommendations.length <= prevRecoLen.current) {
      prevRecoLen.current = recommendations.length;
      return;
    }
    const delta = recommendations.length - prevRecoLen.current;
    prevRecoLen.current = recommendations.length;

    if (delta >= 2) {
      push({
        kind: 'recommendation',
        title: `${delta} strategic moves generated`,
        subtitle: 'Executive recommendations ready for arbitration',
      });
    } else {
      const reco = recommendations[recommendations.length - 1];
      push({
        kind: 'recommendation',
        title: 'Strategic recommendation ready',
        subtitle: reco?.title.slice(0, 60) ?? 'Executive action available',
      });
    }
  }, [recommendations]);

  const dismiss = (id: string) =>
    setToasts((t) => t.filter((x) => x.id !== id));

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-2 items-end pointer-events-none">
      <AnimatePresence mode="popLayout">
        {toasts.map((entry) => (
          <div key={entry.id} className="pointer-events-auto relative">
            <Toast entry={entry} onDone={() => dismiss(entry.id)} />
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
}
