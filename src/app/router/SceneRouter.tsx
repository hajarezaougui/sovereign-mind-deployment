import { lazy, Suspense } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useStore } from '@/state/store';
import { transitions }     from '@/design-system/tokens/motion';
import type { SceneId }    from '@/state/slices/uiSlice';

// Each scene is its own chunk: the graph loads first, the heavier
// analysis and regulatory views are fetched on first visit.
const GlobalGraphView = lazy(() =>
  import('@/app/scenes/GlobalGraphView').then((m) => ({ default: m.GlobalGraphView })),
);
const DashboardView = lazy(() =>
  import('@/app/scenes/DashboardView').then((m) => ({ default: m.DashboardView })),
);
const AnalysisView = lazy(() =>
  import('@/app/scenes/AnalysisView').then((m) => ({ default: m.AnalysisView })),
);
const VeilleReglementaire = lazy(
  // @ts-ignore — plain JSX module without type declarations
  () => import('@/pages/VeilleReglementaire').then((m) => ({ default: m.VeilleReglementaire })),
);

function SceneFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex-1 flex items-center justify-center text-[12px] text-ink-secondary"
    >
      Loading view…
    </div>
  );
}

function renderScene(id: SceneId) {
  switch (id) {
    case 'graph':      return <GlobalGraphView />;
    case 'dashboard':   return <DashboardView />;
    case 'analysis':   return <AnalysisView />;
    case 'regulatory': return <VeilleReglementaire />;
    default: {
      const _exhaustive: never = id;
      return _exhaustive;
    }
  }
}

export function SceneRouter() {
  const scene = useStore((s) => s.scene);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={scene}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -4 }}
        transition={transitions.smoothShort}
        className="flex-1 flex flex-col min-w-0 min-h-0"
      >
        <Suspense fallback={<SceneFallback />}>{renderScene(scene)}</Suspense>
      </motion.div>
    </AnimatePresence>
  );
}
