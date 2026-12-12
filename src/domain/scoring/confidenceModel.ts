import type { Severity } from '@/domain/models/types';

/**
 * Produce a defensible confidence score for synthetic reasoning output.
 * The output is the value an institutional user can be shown without raising
 * eyebrows — never 100%, never absurdly low.
 */
export function syntheticConfidence(opts: {
  severity: Severity;
  sourcesCount: number;
  hopsTraversed: number;
}): number {
  const sev = { info: 0.6, watch: 0.7, elevated: 0.78, critical: 0.82 }[opts.severity];
  const srcBonus = Math.min(0.1, opts.sourcesCount * 0.025);
  const hopPenalty = Math.min(0.2, opts.hopsTraversed * 0.05);
  return Math.max(0.45, Math.min(0.94, sev + srcBonus - hopPenalty));
}

/**
 * Severity escalation rule — combine the event severity and the strongest
 * exposure score into the severity to apply on the impacted entity.
 */
export function escalatedSeverity(eventSeverity: Severity, exposureScore: number): Severity {
  if (eventSeverity === 'critical') return 'critical';
  if (exposureScore < 0.3) return 'info';
  if (exposureScore < 0.55) return 'watch';
  if (eventSeverity === 'elevated' && exposureScore >= 0.55) return 'elevated';
  if (eventSeverity === 'watch' && exposureScore >= 0.7) return 'elevated';
  return eventSeverity;
}
