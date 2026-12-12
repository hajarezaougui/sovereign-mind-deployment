export type RelationshipKind = 'operational' | 'exposure' | 'market' | 'supply' | 'financial';
export interface Relationship {
    from: string;
    to: string;
    kind: RelationshipKind;
    weight: number;
    label?: string;
}
export declare const relationships: Relationship[];
export declare function buildAdjacency(): Map<string, Set<string>>;
