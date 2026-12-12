import { type RealtimeMessage } from '@/realtime/RealtimeBus';
type Listener = (msg: RealtimeMessage) => void;
/**
 * useRealtimeStream — declarative subscription to the global realtime bus.
 * Component receives every message; filter inside the handler.
 *
 * Don't use for state-driven UI — that's what the store is for. Use for
 * imperative side-effects (toast on system message, scroll to bottom on
 * new event, sound chime on critical alert, etc.).
 */
export declare function useRealtimeStream(listener: Listener, deps?: React.DependencyList): void;
export {};
