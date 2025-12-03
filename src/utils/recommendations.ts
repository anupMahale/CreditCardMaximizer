import type { UserCard, Category } from '../types';

export interface RecommendationResult {
    card: UserCard;
    effectiveRate: number;
    reason: string;
    potentialOffers?: string[];
}

export const getRankedCards = (category: Category, userCards: UserCard[]): RecommendationResult[] => {
    if (userCards.length === 0) return [];

    const results: RecommendationResult[] = userCards.map((card) => {
        let rate = card.baseRewardRate;
        let reason = `${(card.baseRewardRate * 100).toFixed(1)}% Base Rate`;
        const potentialOffers: string[] = [];

        // 1. Check Category Specific Rewards
        const specialReward = card.specialRewards.find((r) => r.category === category);
        if (specialReward) {
            rate = specialReward.rate;
            reason = specialReward.description || `${(rate * 100).toFixed(1)}% on ${category}`;
        }

        // 2. Check Offers (Simple logic: if category matches portal type loosely)
        // In a real app, we'd match 'Amazon' category to 'Amazon' portal offer.
        if (card.offers) {
            card.offers.forEach(offer => {
                // Heuristic: If category is Shopping, suggest SmartBuy/Amazon offers
                if (category === 'Shopping' && (offer.portal === 'SmartBuy' || offer.portal === 'Amazon')) {
                    potentialOffers.push(`${offer.description} (${offer.portal})`);
                    // We don't automatically apply offer rate unless we know for sure, 
                    // but for ranking we can boost score or just list it.
                    // Let's boost if it's a multiplier
                    if (offer.type === 'multiplier') {
                        // rate *= offer.multiplier; // Don't apply blindly, just list it
                    }
                }
                // Heuristic: PayZapp for Utilities/Shopping
                if ((category === 'Utilities' || category === 'Shopping') && offer.portal === 'PayZapp') {
                    potentialOffers.push(`${offer.description} via PayZapp`);
                }
            });
        }

        // 3. Milestones (Simple logic: just list them as potential)
        if (card.milestones) {
            card.milestones.forEach(m => {
                potentialOffers.push(`Target: ${m.description}`);
            });
        }

        return {
            card,
            effectiveRate: rate,
            reason,
            potentialOffers
        };
    });

    // Sort by effective rate descending
    return results.sort((a, b) => b.effectiveRate - a.effectiveRate);
};

// Keep old function for backward compatibility if needed, or remove
export const getBestCard = (category: Category, userCards: UserCard[]): UserCard | null => {
    const ranked = getRankedCards(category, userCards);
    return ranked.length > 0 ? ranked[0].card : null;
};
