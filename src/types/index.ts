export enum TierType {
    S = "S",
    A = "A",
    B = "B",
    C = "C",
    D = "D",
}

export interface Tool {
    id: string;
    name: string;
    tier: TierType;
    type: string;
    category: string;
    free: string;
    pedagogicalImpact: string;
    difficulty: string;
    timeSaved: string;
    description: string;
    useCase: string[];
    icon?: string;
}

export interface TierInfo {
    type: TierType;
    name: string;
    label: string;
    color: string;
    description: string;
}
