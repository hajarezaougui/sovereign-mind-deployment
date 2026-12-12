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

function useSignalCounter(isRunning: boolean): number {
  const [count, setCount] = useState(847);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setCount((c) => c + Math.floor(Math.random() * 3 + 1));
      }, 900);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning]);

  return count;
}

function AnimatedCount({ value }: { value: number }) {
  const [display, setDisplay] = useState(value);
  const prev = useRef(value);

  useEffect(() => {
    if (value === prev.current) return;
    prev.current = value;
    setDisplay(value);
  }, [value]);

  return (
    <motion.span
      key={display}
      initial={{ y: -6, opacity: 0 }}
      animate={{ y: 0,  opacity: 1 }}
      transition={{ duration: 0.22 }}
      className="tabular-nums"
    >
      {display.toLocaleString()}
    </motion.span>
  );
}

interface VitalStatProps {
  label: string;
  value: string | number;
  live?: boolean;
  tone?: 'default' | 'elevated' | 'positive' | 'intel';
}

function VitalStat({ label, value, live, tone = 'default' }: VitalStatProps) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="text-[9.5px] uppercase tracking-wider text-ink-disabled">{label}</span>
      <span
        className={cn(
          'text-[10.5px] font-semibold font-mono tabular-nums',
          tone === 'default'  && 'text-ink-secondary',
          tone === 'elevated' && 'text-sev-elevated',
          tone === 'positive' && 'text-accent-positive',
          tone === 'intel'    && 'text-accent-intel',
        )}
      >
        {typeof value === 'number' ? <AnimatedCount value={value} /> : value}
      </span>
      {live && (
        <span className="w-1 h-1 bg-accent-intel rounded-full animate-pulse" />
      )}
    </div>
  );
}

export function SystemVitalsBar() {
  const events        = useStore((s) => s.events);
  const isRunning     = useStore((s) => s.scenarioStatus === 'running');
  const kpiOffsets    = useStore((s) => s.kpiOffsets);
  const aiConfidence  = 79 + Math.round(kpiOffsets.aiConfidence * 50);
  const signalCount   = useSignalCounter(isRunning);
  const elevated      = events.filter((e) => e.severity === 'elevated' || e.severity === 'critical').length;

  return (
    <div className="h-8 px-5 flex items-center gap-4 border-b border-hairline/60 bg-surface/50 shrink-0">

      {/* Brand identifier */}
      <div className="flex items-center gap-2 shrink-0">
        <div className="flex gap-0.5">
          <div className="w-1.5 h-1.5 bg-graphite-soft rounded-full" />
          <div className="w-1.5 h-1.5 bg-accent-intel rounded-full" />
        </div>
        <span className="text-[10px] font-bold text-ink-primary tracking-widest uppercase">
          CDG Holding
        </span>
        <div className="vitals-sep" />
        <span className="text-[9.5px] text-ink-tertiary tracking-wide uppercase font-medium">
          Sovereign Mind AI
        </span>
      </div>

      <div className="vitals-sep" />

      {/* Live metrics */}
      <VitalStat label="Signals" value={signalCount} live={isRunning} />
      <div className="vitals-sep" />
      <VitalStat label="Subsidiaries" value="12" />
      <div className="vitals-sep" />
      <VitalStat
        label="Active events"
        value={events.length}
        tone={elevated > 0 ? 'elevated' : 'default'}
      />
      <div className="vitals-sep" />
      <VitalStat label="AI confidence" value={`${aiConfidence}%`} tone="intel" live={isRunning} />

      {/* Spacer */}
      <div className="flex-1" />

      {/* Scenario running indicator */}
      <AnimatePresence>
        {isRunning && (
          <motion.div
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 8 }}
            transition={{ duration: 0.25 }}
            className="flex items-center gap-1.5 mr-2"
          >
            <span className="text-[9px] uppercase tracking-widest text-sev-elevated font-bold">
              Scenario Live
            </span>
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-intel-ping absolute inline-flex h-full w-full rounded-full bg-sev-elevated opacity-60" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-sev-elevated" />
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* System online */}
      <div className="flex items-center gap-1.5 shrink-0">
        <motion.div
          animate={{ opacity: [1, 0.45, 1] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          className="w-1.5 h-1.5 bg-accent-positive rounded-full"
        />
        <span className="text-[9.5px] text-accent-positive font-bold tracking-wider uppercase">
          System Online
        </span>
      </div>
    </div>
  );
}
