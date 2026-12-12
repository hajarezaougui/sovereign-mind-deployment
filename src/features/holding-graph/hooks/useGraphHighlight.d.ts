interface HighlightResult {
    focusId: string | null;
    isFocused: (id: string) => boolean;
    isConnected: (id: string) => boolean;
    shouldDim: (id: string) => boolean;
}
/**
 * useGraphHighlight — derives, for every node, whether it should be
 * highlighted (connected to the current focus) or dimmed (not connected).
 *
 * Selection wins over hover. When there is no focus, nothing is dimmed.
 */
export declare function useGraphHighlight(): HighlightResult;
export {};
