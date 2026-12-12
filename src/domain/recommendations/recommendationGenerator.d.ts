import type { NewsEvent, Recommendation, Reasoning } from '@/domain/models/types';
export declare function generateRecommendations(event: NewsEvent, reasoning: Reasoning): Recommendation[];
