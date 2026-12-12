/**
 * useAmbientGenerator — owns the lifetime of the ambient event generator and
 * mirrors its on/off state into the orchestration slice.
 *
 * Pass `enabled = false` to keep the generator dormant (useful for testing,
 * presentation modes, or while a scripted scenario is running and we don't
 * want noise).
 */
export declare function useAmbientGenerator(enabled?: boolean): void;
