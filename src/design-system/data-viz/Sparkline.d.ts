interface SparklineProps {
    data: number[];
    width?: number;
    height?: number;
    tone?: 'positive' | 'critical' | 'intel' | 'strategic' | 'neutral';
    className?: string;
    fillArea?: boolean;
}
export declare function Sparkline({ data, width, height, tone, fillArea, className, }: SparklineProps): import("react/jsx-runtime").JSX.Element;
export {};
