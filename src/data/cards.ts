import type { CreditCard } from '../types';

export const SUPPORTED_CARDS: CreditCard[] = [
    {
        id: 'sbi-cashback',
        name: 'Cashback SBI Card',
        issuer: 'SBI Card',
        baseRewardRate: 0.01,
        specialRewards: [
            { category: 'Shopping', rate: 0.05, description: '5% Cashback on Online Spending' },
            { category: 'Dining', rate: 0.05, description: '5% Cashback if Online' },
        ],
        offers: [
            { id: 'sbic-amazon', portal: 'Amazon', multiplier: 0.05, description: '5% Sale Offer', type: 'cashback' }
        ],
        milestones: [
            { spendTarget: 100000, bonusPoints: 0, description: 'Waive annual fee on 2L spend' }
        ],
        color: '#1a237e',
    },
    {
        id: 'hdfc-infinia',
        name: 'HDFC Infinia Metal',
        issuer: 'HDFC Bank',
        baseRewardRate: 0.033,
        specialRewards: [
            { category: 'Travel', rate: 0.165, description: 'Up to 16.5% on SmartBuy Flights/Hotels' },
            { category: 'Shopping', rate: 0.165, description: 'Up to 16.5% on SmartBuy Instant Vouchers' },
        ],
        offers: [
            { id: 'inf-smartbuy', portal: 'SmartBuy', multiplier: 5, description: '5x Reward Points on SmartBuy', type: 'multiplier' },
            { id: 'inf-payzapp', portal: 'PayZapp', multiplier: 0.05, description: 'Extra 5% on PayZapp vouchers', type: 'cashback' }
        ],
        color: '#212121',
    },
    {
        id: 'axis-ace',
        name: 'Axis Ace',
        issuer: 'Axis Bank',
        baseRewardRate: 0.02,
        specialRewards: [
            { category: 'Utilities', rate: 0.05, description: '5% on Google Pay Bill Payments' },
            { category: 'Dining', rate: 0.04, description: '4% on Swiggy/Zomato' },
            { category: 'Travel', rate: 0.04, description: '4% on Ola' },
        ],
        color: '#b71c1c',
    },
    {
        id: 'amex-plat-travel',
        name: 'American Express Platinum Travel',
        issuer: 'American Express',
        baseRewardRate: 0.015,
        specialRewards: [
            { category: 'Travel', rate: 0.08, description: 'Approx 8% return on hitting 4L milestone' },
        ],
        milestones: [
            { spendTarget: 190000, bonusPoints: 1500, description: '15K points on 1.9L spend' },
            { spendTarget: 400000, bonusPoints: 2500, description: '25K points on 4L spend' }
        ],
        color: '#cfd8dc',
    },
    {
        id: 'icici-amazon',
        name: 'Amazon Pay ICICI',
        issuer: 'ICICI Bank',
        baseRewardRate: 0.01,
        specialRewards: [
            { category: 'Shopping', rate: 0.05, description: '5% on Amazon for Prime Members' },
            { category: 'Dining', rate: 0.02, description: '2% on Partner Merchants' },
        ],
        color: '#ff9800',
    },
];
