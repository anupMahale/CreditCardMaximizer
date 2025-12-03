import type { Category } from '../types';

export const CATEGORIES: { id: Category; label: string; icon: string }[] = [
    { id: 'Dining', label: 'Dining', icon: 'Utensils' },
    { id: 'Grocery', label: 'Grocery', icon: 'ShoppingCart' },
    { id: 'Travel', label: 'Travel', icon: 'Plane' },
    { id: 'Fuel', label: 'Fuel', icon: 'Fuel' },
    { id: 'Shopping', label: 'Shopping', icon: 'ShoppingBag' },
    { id: 'Utilities', label: 'Utilities', icon: 'Zap' },
    { id: 'Entertainment', label: 'Entertainment', icon: 'Film' },
    { id: 'Other', label: 'Other', icon: 'CreditCard' },
];
