import type { NewsEvent, Reasoning, Recommendation, PropagationStep } from '@/domain/models/types';

export type RealtimeMessage =
  | { type: 'event'; payload: NewsEvent }
  | { type: 'reasoning'; payload: Reasoning }
  | { type: 'recommendation'; payload: Recommendation }
  | { type: 'propagation'; payload: PropagationStep[] }
  | { type: 'kpi-tick'; payload: { entityId: string; kpi: string; value: number } }
  | { type: 'system'; payload: { message: string } };

type Listener = (msg: RealtimeMessage) => void;

class RealtimeBus {
  private listeners = new Set<Listener>();

  subscribe(fn: Listener): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  emit(msg: RealtimeMessage) {
    this.listeners.forEach((l) => l(msg));
  }

  clearListeners() {
    this.listeners.clear();
  }
}

export const bus = new RealtimeBus();
