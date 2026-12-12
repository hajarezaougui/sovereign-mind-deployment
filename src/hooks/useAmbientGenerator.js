import { useEffect, useRef } from 'react';
import { createAmbientGenerator } from '@/realtime/adapters/AmbientGenerator';
import { useStore } from '@/state/store';
/**
 * useAmbientGenerator — owns the lifetime of the ambient event generator and
 * mirrors its on/off state into the orchestration slice.
 *
 * Pass `enabled = false` to keep the generator dormant (useful for testing,
 * presentation modes, or while a scripted scenario is running and we don't
 * want noise).
 */
export function useAmbientGenerator(enabled = true) {
    const controllerRef = useRef(null);
    const setAmbientActive = useStore((s) => s.setAmbientActive);
    useEffect(() => {
        if (!enabled) {
            controllerRef.current?.stop();
            setAmbientActive(false);
            return;
        }
        if (!controllerRef.current) {
            controllerRef.current = createAmbientGenerator();
        }
        controllerRef.current.start();
        setAmbientActive(true);
        return () => {
            controllerRef.current?.stop();
            setAmbientActive(false);
        };
    }, [enabled, setAmbientActive]);
}
