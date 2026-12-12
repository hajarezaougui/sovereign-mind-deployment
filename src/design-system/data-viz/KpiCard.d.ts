interface KpiCardProps {
    label: string;
    value: number;
    unit?: string;
    horizon?: string;
    delta?: number;
    invertDeltaColor?: boolean;
    sparkline?: number[];
    driver?: {
        label: string;
        time?: string;
    };
    tone?: 'positive' | 'critical' | 'intel' | 'strategic' | 'neutral';
    format?: (v: number) => string;
    className?: string;
}
export declare function KpiCard({ label, value, unit, horizon, delta, invertDeltaColor, sparkline, driver, tone, format, className, }: KpiCardProps): import("react/jsx-runtime").JSX.Element;
export {};
