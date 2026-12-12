import { useState } from 'react';
import { Play, RotateCcw, Square } from 'lucide-react';
import { GlassPanel } from '@/design-system/primitives/GlassPanel';
import { Button } from '@/design-system/primitives/Button';
import { useScenarioControllerCtx } from '@/app/providers/ScenarioControllerProvider';
import { scenarioList, getScenario } from '@/realtime/scenarios/registry';
import { useStore } from '@/state/store';
import { useI18n } from '@/i18n';

/**
 * ScenarioLauncher — choose any of the scripted scenarios, run it, replay it
 * or stop it. All scenarios are fictional simulations.
 */
export function ScenarioLauncher({ className = '' }: { className?: string }) {
  const { t } = useI18n();
  const { activeScenarioId, progress, start, stop } = useScenarioControllerCtx();
  const status = useStore((s) => s.scenarioStatus);
  const [selected, setSelected] = useState(activeScenarioId);

  const running = status === 'running';
  const hasRun = status === 'complete' || (running && progress > 0);
  const scenario = getScenario(selected);

  return (
    <GlassPanel className={`p-3 w-[264px] z-10 ${className}`}>
      <div className="text-[12px] font-semibold text-ink-primary leading-tight">{t('graph.triggers')}</div>
      <div className="text-[10.5px] text-ink-tertiary mb-2">{t('graph.triggersSub')}</div>

      <label className="sr-only" htmlFor="scenario-select">{t('graph.triggers')}</label>
      <select
        id="scenario-select"
        value={selected}
        disabled={running}
        onChange={(e) => setSelected(e.target.value)}
        className="w-full h-8 rounded-sm border border-hairline bg-surface px-2 text-[12px] text-ink-primary focus-visible:outline-none focus-visible:shadow-focus disabled:opacity-60"
      >
        {scenarioList.map((s) => (
          <option key={s.id} value={s.id}>{s.name}</option>
        ))}
      </select>

      {scenario && (
        <p className="mt-2 text-[10.5px] leading-snug text-ink-secondary">
          {scenario.impactSummary ?? scenario.description}
        </p>
      )}

      <div className="mt-2.5 flex items-center gap-2">
        {running ? (
          <Button size="sm" variant="secondary" onClick={stop} className="flex-1">
            <Square size={11} /> {t('topbar.stop')}
          </Button>
        ) : (
          <Button size="sm" variant="intel" onClick={() => start(selected)} className="flex-1">
            {hasRun ? <RotateCcw size={11} /> : <Play size={11} />}
            {hasRun ? t('graph.replay') : t('topbar.runDemo')}
          </Button>
        )}
      </div>

      <div
        className="mt-2.5 h-0.5 rounded-full bg-surface-2 overflow-hidden"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress * 100)}
      >
        <div className="h-full bg-accent-intel transition-[width] duration-200" style={{ width: `${Math.round(progress * 100)}%` }} />
      </div>
      <div className="mt-1 text-[10px] text-ink-tertiary">{t('topbar.simBadge')}</div>
    </GlassPanel>
  );
}
