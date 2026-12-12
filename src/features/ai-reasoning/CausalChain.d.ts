interface ChainStep {
    from: string;
    to: string;
    mechanism: string;
}
interface CausalChainProps {
    steps: ChainStep[];
    className?: string;
}
/**
 * CausalChain — renders a vertical causal flow from the pre-built
 * propagation steps in a Reasoning section. Each node is a pill and
 * connector lines carry the mechanism text.
 */
export declare function CausalChain({ steps, className }: CausalChainProps): import("react/jsx-runtime").JSX.Element | null;
export {};
