import { motion } from 'framer-motion';
import { Activity, Settings, Shield } from 'lucide-react';
import { sceneRegistry } from '@/app/router/scenes';
import { useStore } from '@/state/store';
import { useI18n } from '@/i18n';
import { cn } from '@/lib/cn';

/**
 * Sidebar — MVP navigation.
 * Two large nav targets only (Global View / AI Analysis) plus a slim
 * status footer. No health card, no watchlists, no scenario list.
 */
export function Sidebar() {
  const { t } = useI18n();
  const scene    = useStore((s) => s.scene);
  const setScene = useStore((s) => s.setScene);
  const isRunning = useStore((s) => s.scenarioStatus === 'running');

  return (
    <aside className="w-[60px] md:w-[236px] shrink-0 border-r border-hairline bg-surface-2/40 flex flex-col h-full">

      {/* Navigation */}
      <nav className="flex-1 px-2 md:px-3 pt-5 space-y-2">
        {sceneRegistry.map((s) => {
          const Icon   = s.icon;
          const active = scene === s.id;
          return (
            <button
              key={s.id}
              onClick={() => setScene(s.id)}
              aria-label={t(s.labelKey)}
              title={t(s.labelKey)}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'relative w-full flex items-start gap-3 px-3 py-3 rounded-xl text-left transition-all duration-200',
                active
                  ? 'bg-surface text-ink-primary border border-hairline shadow-card'
                  : 'text-ink-secondary border border-transparent hover:bg-surface/70 hover:text-ink-primary',
              )}
            >
              <span
                className={cn(
                  'w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors',
                  active ? 'bg-accent-intel/10 text-accent-intel' : 'bg-surface-2 text-ink-tertiary',
                )}
              >
                <Icon size={15} />
              </span>

              <span className="hidden md:block flex-1 min-w-0 pt-0.5">
                <span className="block text-[13px] font-semibold leading-tight">
                  {t(s.labelKey)}
                </span>
                <span className="block text-[10.5px] text-ink-tertiary leading-snug mt-0.5">
                  {t(s.descKey)}
                </span>
              </span>

              {active && (
                <motion.span
                  layoutId="sidebar-active"
                  className="absolute left-0 top-3 bottom-3 w-0.5 rounded-r-full bg-accent-intel"
                />
              )}
            </button>
          );
        })}
      </nav>

      {/* Slim status footer */}
      <div className="hidden md:block border-t border-hairline px-3 py-3 space-y-2">
        <div className="flex items-center gap-2 px-1">
          <Activity size={11} className={isRunning ? 'text-accent-intel' : 'text-accent-positive'} />
          <span className="text-[10.5px] text-ink-tertiary flex-1">{t('sidebar.engine')}</span>
          <span className={cn(
            'text-[10.5px] font-mono font-medium',
            isRunning ? 'text-accent-intel' : 'text-accent-positive',
          )}>
            {isRunning ? 'Running' : t('sidebar.engineLocal')}
          </span>
          {isRunning && <span className="w-1 h-1 bg-accent-intel rounded-full animate-pulse" />}
        </div>
        <div className="flex items-center gap-2 px-1">
          <Shield size={11} className="text-ink-tertiary" />
          <span className="text-[10.5px] text-ink-tertiary flex-1">{t('topbar.simBadge')}</span>
        </div>

        <button
          disabled
          title={t('common.unavailable')}
          className="w-full flex items-center gap-2.5 px-1 h-8 mt-1 rounded-lg text-[12px] text-ink-secondary opacity-60 cursor-not-allowed"
        >
          <Settings size={13} className="text-ink-tertiary" />
          {t('sidebar.settings')}
        </button>
      </div>
    </aside>
  );
}
