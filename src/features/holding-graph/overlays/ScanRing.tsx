import { motion, AnimatePresence } from 'framer-motion';
import { useReactFlow } from 'reactflow';

interface ScanRingProps {
  /** Origin in graph coordinates (React Flow space) */
  origin: { x: number; y: number } | null;
  /** Distinguishes repeated scans so the animation re-runs */
  scanId: string | null;
}

/**
 * ScanRing — one-shot expanding concentric ring emitted from the entry node
 * when a high-severity event lands. Anchored to graph coordinates and
 * projected through React Flow's viewport so it follows pan/zoom.
 */
export function ScanRing({ origin, scanId }: ScanRingProps) {
  const { flowToScreenPosition } = useReactFlow();
  if (!origin || !scanId) return null;
  const screen = flowToScreenPosition(origin);

  return (
    <AnimatePresence>
      <motion.div
        key={scanId}
        initial={{ opacity: 0.5, scale: 0.5 }}
        animate={{ opacity: 0, scale: 5.5 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        style={{ left: screen.x, top: screen.y }}
        className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 z-20"
      >
        <div className="w-[140px] h-[140px] rounded-full border-2 border-accent-intel/50 shadow-[0_0_40px_rgba(46,107,230,0.25)]" />
      </motion.div>
      <motion.div
        key={`${scanId}-2`}
        initial={{ opacity: 0.35, scale: 0.4 }}
        animate={{ opacity: 0, scale: 4 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1], delay: 0.18 }}
        style={{ left: screen.x, top: screen.y }}
        className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 z-20"
      >
        <div className="w-[140px] h-[140px] rounded-full border border-accent-intel/35" />
      </motion.div>
    </AnimatePresence>
  );
}
