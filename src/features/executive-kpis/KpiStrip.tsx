import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { KpiCard } from '@/design-system/data-viz/KpiCard';
import { LivePulse } from '@/design-system/motion/LivePulse';
import { useStore } from '@/state/store';
import { cn } from '@/lib/cn';

const baseSpark = (n: number, slope: number, jitter = 0.15) => {
  const arr: number[] = [];
  let v = 50;
  for (let i = 0; i < n; i++) {
    v += slope + (Math.random() - 0.5) * jitter * 4;
    arr.push(Math.max(0, Math.min(100, v)));
  }
  return arr;
};

export function KpiStrip() {
  const offsets   = useStore((s) => s.kpiOffsets);
  const isRunning = useStore((s) => s.scenarioStatus === 'running');

  // Flash ring when any offset changes
  const prevOffsets = useRef({ ...offsets });
  const [flashing,  setFlashing]  = useState(false);

  useEffect(() => {
    const changed =
      offsets.exposureIndex !== prevOffsets.current.exposureIndex ||
      offsets.activeThreats !== prevOffsets.current.activeThreats ||
      offsets.opportunities !== prevOffsets.current.opportunities ||
      offsets.aiConfidence  !== prevOffsets.current.aiConfidence;

    if (changed) {
      prevOffsets.current = { ...offsets };
      setFlashing(true);
      const t = setTimeout(() => setFlashing(false), 700);
      return () => clearTimeout(t);
    }
  }, [offsets]);

  const exposureSpark = useMemo(() => baseSpark(24, 0.3),     []);
  const threatsSpark  = useMemo(() => baseSpark(24, 0.05),    []);
  const oppSpark      = useMemo(() => baseSpark(24, 0.1),     []);
  const confSpark     = useMemo(() => baseSpark(24, 0.0, 0.08), []);

  const exposureIndex = Math.min(100, 62 + offsets.exposureIndex);
  const threats       = 3  + Math.round(offsets.activeThreats);
  const opportunities = 7  + Math.round(offsets.opportunities);
  const aiConfidence  = 0.79 + offsets.aiConfidence * 0.5;

  return (
    <div className="flex flex-col gap-2.5">
      {/* Strip header */}
      <div className="flex items-center justify-between">
        <span className="text-[10.5px] uppercase tracking-widest text-ink-tertiary font-medium">
          Executive KPIs
        </span>
        <AnimatePresence>
          {isRunning && (
            <motion.div
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0,  x: 8 }}
              transition={{ duration: 0.3 }}
              className="flex items-center gap-1.5"
            >
              <LivePulse severity="elevated" size="xs" active />
              <span className="text-[9.5px] uppercase tracking-widest text-sev-elevated font-bold">
                Live Analysis
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Cards grid with flash ring */}
      <div
        className={cn(
          'grid grid-cols-2 lg:grid-cols-4 gap-3 rounded-lg transition-all duration-700',
          flashing && 'outline outline-1 outline-accent-strategic/25',
        )}
      >
        <KpiCard
          label="Strategic Exposure Index"
          value={exposureIndex}
          unit="score"
          horizon="vs 24h"
          delta={offsets.exposureIndex > 0 ? offsets.exposureIndex * 1.2 : 0.4}
          invertDeltaColor
          sparkline={[...exposureSpark, exposureIndex]}
          tone="strategic"
          format={(v) => v.toFixed(1)}
          driver={
            offsets.exposureIndex > 0
              ? { label: 'Oil shock +12%', time: 'just now' }
              : { label: 'EUR/USD drift',  time: '08:42'    }
          }
        />
        <KpiCard
          label="Active Threats"
          value={threats}
          unit="open"
          horizon="elevated+"
          delta={offsets.activeThreats * 8}
          invertDeltaColor
          sparkline={[...threatsSpark, threats * 5]}
          tone="critical"
          format={(v) => Math.round(v).toString()}
          driver={
            offsets.activeThreats > 0
              ? { label: 'Energy chain ripple', time: 'just now' }
              : { label: 'FX volatility regime', time: '07:10'  }
          }
        />
        <KpiCard
          label="Opportunities Detected"
          value={opportunities}
          unit="open"
          horizon="vs 7d"
          delta={2.3 + offsets.opportunities * 6}
          sparkline={[...oppSpark, opportunities * 5]}
          tone="positive"
          format={(v) => Math.round(v).toString()}
          driver={
            offsets.opportunities > 0
              ? { label: 'Refining crack spread', time: 'just now' }
              : { label: 'TND deposit carry', time: '09:15'        }
          }
        />
        <KpiCard
          label="AI Confidence"
          value={aiConfidence * 100}
          unit="avg"
          horizon="reasoning bench"
          delta={offsets.aiConfidence * 12 || -0.2}
          sparkline={[...confSpark, aiConfidence * 100]}
          tone="intel"
          format={(v) => v.toFixed(1) + '%'}
          driver={{ label: 'Bench rolling 24h', time: 'live' }}
        />
      </div>
    </div>
  );
}
