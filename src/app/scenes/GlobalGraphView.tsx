import { HoldingGraph } from '@/features/holding-graph/HoldingGraph';
import { GraphLegend } from '@/app/layout/GraphLegend';
import { GraphModeToggle } from '@/app/layout/GraphModeToggle';
import { EntityDetailCard } from '@/app/layout/EntityDetailCard';
import { ScenarioLauncher } from '@/app/layout/ScenarioLauncher';
import { useStore } from '@/state/store';

export function GlobalGraphView() {
  const isRunning = useStore((s) => s.scenarioStatus === 'running');

  return (
    <div className="flex-1 relative min-h-0 bg-surface">
      {/* Ambient backdrop + scan beam */}
      <div className="graph-canvas-ambient" />
      {isRunning && <div className="graph-scan-beam" />}

      {/* Graph overlays */}
      <GraphLegend />
      <GraphModeToggle />
      <ScenarioLauncher className="absolute top-[88px] left-4" />

      {/* The canvas */}
      <HoldingGraph />

      {/* Entity inspector (slides in on node click) */}
      <EntityDetailCard />
    </div>
  );
}
