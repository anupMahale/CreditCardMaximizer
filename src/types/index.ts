export type Category = 'Dining' | 'Grocery' | 'Travel' | 'Fuel' | 'Shopping' | 'Utilities' | 'Entertainment' | 'Other';

export interface RewardRate {
    category: Category;
    rate: number; // Decimal (e.g., 0.05 for 5%)
    description?: string; // e.g., "5% Cashback on Amazon"
}

export interface Offer {
    id: string;
    portal: 'PayZapp' | 'SmartBuy' | 'Amazon' | 'Cred' | 'Other';
    multiplier: number; // e.g., 3 for 3x points, or 0.05 for +5% cashback
    description: string;
    type: 'multiplier' | 'cashback'; // multiplier multiplies base rate, cashback adds to it
}

export interface Milestone {
    spendTarget: number;
    bonusPoints: number; // Value in currency terms (approx)
    description: string;
}

export interface CreditCard {
    id: string;
    name: string;
    issuer: string;
    image?: string;
    baseRewardRate: number;
    specialRewards: RewardRate[];
    offers?: Offer[];
    milestones?: Milestone[];
    color: string; // Hex code for card background
}

export interface UserCard extends CreditCard {
    addedAt: number;
}
