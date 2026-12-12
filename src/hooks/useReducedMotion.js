import { useEffect, useState } from 'react';
import { useStore } from '@/state/store';
/**
 * useReducedMotion — combines the user OS preference with the in-app setting
 * so components have one source of truth.
 */
export function useReducedMotion() {
    const inApp = useStore((s) => s.reducedMotion);
    const [systemPrefers, setSystemPrefers] = useState(false);
    useEffect(() => {
        if (typeof window === 'undefined' || !window.matchMedia)
            return;
        const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
        setSystemPrefers(mq.matches);
        const handler = (e) => setSystemPrefers(e.matches);
        mq.addEventListener('change', handler);
        return () => mq.removeEventListener('change', handler);
    }, []);
    return inApp || systemPrefers;
}
