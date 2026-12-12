import { Fragment as _Fragment, jsx as _jsx } from "react/jsx-runtime";
import { useEffect } from 'react';
import { useStore } from '@/state/store';
/**
 * ReducedMotionProvider — syncs the OS `prefers-reduced-motion` setting into
 * the UI slice on mount + when the user toggles it.
 */
export function ReducedMotionProvider({ children }) {
    const setReducedMotion = useStore((s) => s.setReducedMotion);
    useEffect(() => {
        if (typeof window === 'undefined' || !window.matchMedia)
            return;
        const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
        setReducedMotion(mq.matches);
        const handler = (e) => setReducedMotion(e.matches);
        mq.addEventListener('change', handler);
        return () => mq.removeEventListener('change', handler);
    }, [setReducedMotion]);
    return _jsx(_Fragment, { children: children });
}
