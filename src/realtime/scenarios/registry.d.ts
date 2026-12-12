import type { ScenarioDefinition } from './types';
export declare const scenarios: Record<string, ScenarioDefinition>;
export declare const scenarioList: ScenarioDefinition[];
export declare const defaultScenarioId: string;
export declare function getScenario(id: string): ScenarioDefinition | undefined;
