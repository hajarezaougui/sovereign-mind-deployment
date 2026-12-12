import { Fragment, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Check, Lightbulb, Radio, Share2, Zap } from 'lucide-react';
import { useStore } from '@/state/store';
import { bus } from '@/realtime/RealtimeBus';
import type { RealtimeMessage } from '@/realtime/RealtimeBus';
import { cn } from '@/lib/cn';
import type { LucideIcon } from 'lucide-react';

interface PhaseConfig {
  id: number;
  Icon: LucideIcon;
  label: string;
  shortLabel: string;
}

const AI_PHASES: PhaseConfig[] = [
  { id: 1, Icon: Radio,      label: 'Signal Detected',          shortLabel: 'Signal'   },
  { id: 2, Icon: Share2,     label: 'Mapping Dependencies',     shortLabel: 'Mapping'  },
  { id: 3, Icon: Zap,        label: 'Computing Propagation',    shortLabel: 'Propagate'},
  { id: 4, Icon: Brain,      label: 'Generating Analysis',      shortLabel: 'Analysis' },
  { id: 5, Icon: Lightbulb,  label: 'Surfacing Recommendations',shortLabel: 'Recommends'},
];

function useAiPhase(active: boolean): number {
  const [phase, setPhase] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!active) {
      setPhase(0);
      return;
    }

    const handle = (msg: RealtimeMessage) => {
      switch (msg.type) {
        case 'event':
          setPhase((p) => Math.max(p, 1));
          break;
        case 'propagation':
          setPhase((p) => Math.max(p, 2));
          if (timerRef.current) clearTimeout(timerRef.current);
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
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [active]);

  return phase;
}

export function AnalysisOverlay() {
  const status   = useStore((s) => s.scenarioStatus);
  const progress = useStore((s) => s.scenarioProgress);
  const visible  = status === 'running';
  const phase    = useAiPhase(visible);

  const activePhase = phase > 0 ? AI_PHASES[phase - 1] : null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 14, scale: 0.96 }}
          animate={{ opacity: 1, y: 0,   scale: 1    }}
          exit   ={{ opacity: 0, y: 14, scale: 0.96 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute bottom-4 left-4 z-20 glass rounded-lg shadow-glass"
          style={{ width: "min(468px, calc(100% - 2rem))" }}
        >
          <div className="px-4 py-3">

            {/* ── Row 1: header ─────────────────────────────────────────── */}
            <div className="flex items-start gap-2.5 mb-3.5">
              <div className="w-5 h-5 rounded-sm bg-accent-intel/12 flex items-center justify-center shrink-0 mt-0.5">
                <Brain size={11} className="text-accent-intel" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="text-[9.5px] uppercase tracking-widest text-ink-tertiary font-medium mb-0.5">
                  Sovereign Mind · simulation
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={phase}
                    initial={{ opacity: 0, y: 4  }}
                    animate={{ opacity: 1, y: 0  }}
                    exit   ={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.22 }}
                    className="text-[12.5px] font-semibold text-ink-primary leading-tight"
                  >
                    {activePhase ? `${activePhase.label}…` : 'Initialising…'}
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="text-right shrink-0">
                <div className="text-[9.5px] text-ink-tertiary">
                  Phase {Math.max(phase, 1)} of {AI_PHASES.length}
                </div>
                <div className="text-[13px] font-mono font-semibold text-ink-primary tabular-nums mt-0.5">
                  {Math.round(progress * 100)}%
                </div>
              </div>
            </div>

            {/* ── Row 2: phase timeline ──────────────────────────────────── */}
            <div className="flex items-center mb-3">
              {AI_PHASES.map((ph, i) => {
                const done    = phase > ph.id;
                const active  = phase === ph.id;
                const pending = phase < ph.id;
                const { Icon } = ph;

                return (
                  <Fragment key={ph.id}>
                    {i > 0 && (
                      <div
                        className={cn(
                          'flex-1 h-px transition-colors duration-700',
                          done           ? 'bg-accent-intel/55'
                          : active       ? 'bg-accent-intel/25'
                          :                'bg-hairline/50',
                        )}
                      />
                    )}

                    <div className="flex flex-col items-center gap-1 shrink-0">
                      <div
                        className={cn(
                          'w-6 h-6 rounded-full flex items-center justify-center transition-all duration-500',
                          done    && 'bg-accent-positive/15 text-accent-positive',
                          active  && 'bg-accent-intel/20 text-accent-intel ring-1 ring-accent-intel/40',
                          pending && 'bg-surface-2 text-ink-disabled',
                        )}
                      >
                        {done ? (
                          <Check size={10} strokeWidth={2.5} />
                        ) : active ? (
                          <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                          >
                            <Icon size={10} />
                          </motion.div>
                        ) : (
                          <Icon size={10} />
                        )}
                      </div>

                      <span
                        className={cn(
                          'text-[7.5px] tracking-wide uppercase font-medium transition-colors duration-500',
                          done    && 'text-accent-positive',
                          active  && 'text-accent-intel',
                          pending && 'text-ink-disabled',
                        )}
                      >
                        {ph.shortLabel}
                      </span>
                    </div>
                  </Fragment>
                );
              })}
            </div>

            {/* ── Row 3: progress bar ────────────────────────────────────── */}
            <div className="h-0.5 bg-surface-2 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-accent-intel/60 to-accent-intel"
                animate={{ width: `${Math.round(progress * 100)}%` }}
                transition={{ duration: 0.25, ease: 'linear' }}
              />
            </div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
