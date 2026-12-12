import type { NewsEvent, Reasoning, Recommendation, PropagationStep } from '@/domain/models/types';
export type RealtimeMessage = {
    type: 'event';
    payload: NewsEvent;
} | {
    type: 'reasoning';
    payload: Reasoning;
} | {
    type: 'recommendation';
    payload: Recommendation;
} | {
    type: 'propagation';
    payload: PropagationStep[];
} | {
    type: 'kpi-tick';
    payload: {
        entityId: string;
        kpi: string;
        value: number;
    };
} | {
    type: 'system';
    payload: {
        message: string;
    };
};
type Listener = (msg: RealtimeMessage) => void;
declare class RealtimeBus {
    private listeners;
    subscribe(fn: Listener): () => void;
    emit(msg: RealtimeMessage): void;
    clearListeners(): void;
}
export declare const bus: RealtimeBus;
export {};
