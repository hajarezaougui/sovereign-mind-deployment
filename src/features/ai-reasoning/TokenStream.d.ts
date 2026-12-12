interface TokenStreamProps {
    tokens: string[];
    speedTokensPerSecond?: number;
    onDone?: () => void;
}
export declare function TokenStream({ tokens, speedTokensPerSecond, onDone }: TokenStreamProps): import("react/jsx-runtime").JSX.Element;
export {};
