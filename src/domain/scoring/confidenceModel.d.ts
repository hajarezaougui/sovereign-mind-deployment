import type { Severity } from '@/domain/models/types';
/**
 * Produce a defensible confidence score for synthetic reasoning output.
 * The output is the value an institutional user can be shown without raising
 * eyebrows — never 100%, never absurdly low.
 */
export declare function syntheticConfidence(opts: {
    severity: Severity;
    sourcesCount: number;
    hopsTraversed: number;
}): number;
/**
 * Severity escalation rule — combine the event severity and the strongest
 * exposure score into the severity to apply on the impacted entity.
 */
export declare function escalatedSeverity(eventSeverity: Severity, exposureScore: number): Severity;
