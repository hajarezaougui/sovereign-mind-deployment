import { useEffect, type ReactNode } from 'react';
import { useStore } from '@/state/store';

/**
 * ReducedMotionProvider — syncs the OS `prefers-reduced-motion` setting into
 * the UI slice on mount + when the user toggles it.
 */
export function ReducedMotionProvider({ children }: { children: ReactNode }) {
  const setReducedMotion = useStore((s) => s.setReducedMotion);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, [setReducedMotion]);

  return <>{children}</>;
}
