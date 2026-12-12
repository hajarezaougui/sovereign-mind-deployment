import type { Entity } from '@/domain/models/types';
export declare const entities: Entity[];
export declare const entitiesById: Record<string, Entity>;
export declare const children: (parentId: string | null) => Entity[];
