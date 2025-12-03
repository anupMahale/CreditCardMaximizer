import type { Category } from '../types';

export interface MockStore {
    id: string;
    name: string;
    category: Category;
    address: string;
}

export const MOCK_STORES: MockStore[] = [
    { id: 'phoenix-mall', name: 'Phoenix Marketcity', category: 'Shopping', address: 'Whitefield, Bangalore' },
    { id: 'ratnadeep', name: 'Ratnadeep Supermarket', category: 'Grocery', address: 'Indiranagar, Bangalore' },
    { id: 'truffles', name: 'Truffles', category: 'Dining', address: 'Koramangala, Bangalore' },
    { id: 'shell-fuel', name: 'Shell Petrol Pump', category: 'Fuel', address: 'Old Airport Road, Bangalore' },
    { id: 'pvr-cinemas', name: 'PVR Cinemas', category: 'Entertainment', address: 'VR Mall, Bangalore' },
    { id: 'bescom', name: 'BESCOM Office', category: 'Utilities', address: 'MG Road, Bangalore' },
];
