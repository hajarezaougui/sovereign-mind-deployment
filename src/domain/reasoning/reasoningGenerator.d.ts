import type { NewsEvent, Reasoning } from '@/domain/models/types';
import type { PropagationResult } from '@/domain/propagation/propagationEngine';
export declare function generateReasoning(event: NewsEvent, propagation: PropagationResult): Reasoning;
