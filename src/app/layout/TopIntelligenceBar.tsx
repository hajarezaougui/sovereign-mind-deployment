import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Bell, Command, Search, User } from 'lucide-react';
import { useScenarioControllerCtx } from '@/app/providers/ScenarioControllerProvider';
import { useStore } from '@/state/store';
import { useI18n } from '@/i18n';
import type { Lang } from '@/i18n';
import { cn } from '@/lib/cn';

/**
 * TopIntelligenceBar — minimal MVP header.
 * Brand · search stub · run-demo control · language toggle · alerts · user.
 * (No ticker, no "AI Online" status — removed for the clean MVP.)
 */
export function TopIntelligenceBar() {
  const { start } = useScenarioControllerCtx();
  const { t } = useI18n();
  const setScene = useStore((s) => s.setScene);
  const events      = useStore((s) => s.events);
  const autoStarted = useRef(false);

  const elevatedCount = events.filter(
    (e) => e.severity === 'elevated' || e.severity === 'critical',
  ).length;

  // Auto-start once on mount for a live first impression
  useEffect(() => {
    if (autoStarted.current) return;
    autoStarted.current = true;
    const tmr = setTimeout(() => start(), 1400);
    return () => clearTimeout(tmr);
  }, [start]);

  return (
    <header className="h-14 border-b border-hairline bg-surface/85 backdrop-blur-md flex items-center px-3 sm:px-4 gap-2 sm:gap-4 z-30 relative shrink-0">
      <Brand />

      <div className="flex-1" />

      <span
        title={t('topbar.simHint')}
        className="hidden md:inline-flex items-center gap-1.5 h-7 px-2.5 rounded-sm border border-sev-watch/30 bg-sev-watch/8 text-[10.5px] font-medium text-sev-watch"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-sev-watch" />
        {t('topbar.simBadge')}
      </span>

      <CommandPaletteStub />

      <LangToggle />

      <AlertBadge count={elevatedCount} onClick={() => setScene('analysis')} label={t('topbar.openAlerts')} />

      <button
        disabled
        aria-label={t('common.unavailable')}
        title={t('common.unavailable')}
        className="w-8 h-8 rounded-full bg-surface-2 border border-hairline flex items-center justify-center text-ink-tertiary opacity-60 cursor-not-allowed"
      >
        <User size={14} />
      </button>

      <span
        aria-hidden
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-intel/30 to-transparent"
      />
    </header>
  );
}

// ─── Alert badge ──────────────────────────────────────────────────────────────
function AlertBadge({ count, onClick, label }: { count: number; onClick: () => void; label: string }) {
  return (
    <div className="relative shrink-0">
      <button
        onClick={onClick}
        aria-label={label}
        title={label}
        className={cn(
          'w-8 h-8 rounded-sm border flex items-center justify-center transition-all duration-300',
          count > 0
            ? 'bg-sev-elevated/8 border-sev-elevated/30 text-sev-elevated animate-glow-pulse'
            : 'bg-surface-2 border-hairline text-ink-tertiary hover:text-ink-secondary',
        )}
      >
        {count > 0 ? <AlertTriangle size={14} /> : <Bell size={14} />}
      </button>

      <AnimatePresence>
        {count > 0 && (
          <motion.span
            key={count}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 500, damping: 28 }}
            className="absolute -top-1 -right-1 min-w-[14px] h-[14px] rounded-full bg-sev-elevated text-white text-[8.5px] font-bold font-mono flex items-center justify-center px-0.5 leading-none"
          >
            {count > 99 ? '99+' : count}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Language toggle ──────────────────────────────────────────────────────────
function LangToggle() {
  const language    = useStore((s) => s.language) as Lang;
  const setLanguage = useStore((s) => s.setLanguage);

  return (
    <div className="flex items-center gap-0.5 h-8 px-1 rounded-sm border border-hairline bg-surface-2">
      {(['en', 'fr'] as Lang[]).map((lang) => (
        <button
          key={lang}
          onClick={() => setLanguage(lang)}
          className={cn(
            'w-7 h-6 rounded-xs text-[10.5px] font-semibold uppercase tracking-widest transition-all duration-200',
            language === lang
              ? 'bg-surface text-accent-intel border border-hairline shadow-sm'
              : 'text-ink-disabled hover:text-ink-secondary',
          )}
        >
          {lang}
        </button>
      ))}
    </div>
  );
}

// ─── Brand ────────────────────────────────────────────────────────────────────
function Brand() {
  const { t } = useI18n();
  return (
    <div className="flex items-center gap-2.5 shrink-0">
      <img
        src="/logo.svg"
        alt="Sovereign Mind logo"
        style={{ height: 36, width: 36, objectFit: 'contain', display: 'block' }}
      />
      <div className="flex flex-col leading-none gap-0.5">
        <span className="text-[13px] font-bold tracking-tight text-ink-primary">SOVEREIGN MIND</span>
        <span className="text-[9px] text-ink-disabled tracking-widest uppercase font-medium">
          {t('topbar.subtitle')}
        </span>
      </div>
    </div>
  );
}

// ─── Command palette stub ─────────────────────────────────────────────────────
function CommandPaletteStub() {
  const { t } = useI18n();
  return (
    <button
      disabled
      aria-label={t('common.unavailable')}
      title={t('common.unavailable')}
      className="hidden sm:flex items-center gap-2 px-3 h-8 rounded-sm bg-surface-2 border border-hairline text-ink-tertiary opacity-60 cursor-not-allowed"
    >
      <Search size={14} />
      <span className="text-[12px]">{t('topbar.search')}</span>
      <span className="flex items-center gap-0.5 text-[10px] font-mono text-ink-disabled ml-2">
        <Command size={10} />K
      </span>
    </button>
  );
}
