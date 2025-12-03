import React, { createContext, useContext, useState, useEffect } from 'react';
import { type UserCard } from '../types';
import { SUPPORTED_CARDS } from '../data/cards';

interface WalletContextType {
    myCards: UserCard[];
    addCard: (cardId: string) => void;
    removeCard: (cardId: string) => void;
    isCardInWallet: (cardId: string) => boolean;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export const WalletProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [myCards, setMyCards] = useState<UserCard[]>(() => {
        const saved = localStorage.getItem('myCards');
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem('myCards', JSON.stringify(myCards));
    }, [myCards]);

    const addCard = (cardId: string) => {
        const card = SUPPORTED_CARDS.find((c) => c.id === cardId);
        if (card && !myCards.find((c) => c.id === cardId)) {
            const newCard: UserCard = { ...card, addedAt: Date.now() };
            setMyCards((prev) => [...prev, newCard]);
        }
    };

    const removeCard = (cardId: string) => {
        setMyCards((prev) => prev.filter((c) => c.id !== cardId));
    };

    const isCardInWallet = (cardId: string) => {
        return myCards.some((c) => c.id === cardId);
    };

    return (
        <WalletContext.Provider value={{ myCards, addCard, removeCard, isCardInWallet }}>
            {children}
        </WalletContext.Provider>
    );
};

export const useWallet = () => {
    const context = useContext(WalletContext);
    if (context === undefined) {
        throw new Error('useWallet must be used within a WalletProvider');
    }
    return context;
};
