export interface ScenarioBeat {
    offsetMs: number;
    type: 'event' | 'reasoning' | 'propagation' | 'recommendation' | 'kpi-tick';
    payload: unknown;
}
export declare const opecScenario: ScenarioBeat[];
export declare const opecScenarioMeta: {
    id: string;
    name: string;
    description: string;
    totalDurationMs: number;
};
