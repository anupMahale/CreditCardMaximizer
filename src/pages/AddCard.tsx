import React, { useState } from 'react';
import { useWallet } from '../context/WalletContext';
import { SUPPORTED_CARDS } from '../data/cards';
import { Search, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const AddCard: React.FC = () => {
    const { addCard, isCardInWallet } = useWallet();
    const [search, setSearch] = useState('');
    const navigate = useNavigate();

    const filteredCards = SUPPORTED_CARDS.filter(c =>
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.issuer.toLowerCase().includes(search.toLowerCase())
    );

    const handleAdd = (id: string) => {
        addCard(id);
        // Optional: Show toast or feedback
        navigate('/wallet');
    };

    return (
        <div className="space-y-6">
            <header>
                <h1 className="text-2xl font-bold text-white">Add Card</h1>
                <p className="text-gray-400 text-sm">Search for your credit card</p>
            </header>

            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                <input
                    type="text"
                    placeholder="Search by card name or bank..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full bg-gray-800 border border-gray-700 text-white rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:border-blue-500 transition-colors"
                />
            </div>

            <div className="space-y-3">
                {filteredCards.map((card) => {
                    const added = isCardInWallet(card.id);
                    return (
                        <button
                            key={card.id}
                            onClick={() => !added && handleAdd(card.id)}
                            disabled={added}
                            className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between ${added
                                    ? 'bg-gray-800/50 border-gray-800 opacity-60 cursor-default'
                                    : 'bg-gray-800 border-gray-700 hover:border-gray-600 hover:bg-gray-750'
                                }`}
                        >
                            <div className="flex items-center gap-4">
                                <div
                                    className="w-12 h-8 rounded-md shadow-sm"
                                    style={{ backgroundColor: card.color }}
                                />
                                <div>
                                    <h3 className="font-medium text-white">{card.name}</h3>
                                    <p className="text-xs text-gray-400">{card.issuer}</p>
                                </div>
                            </div>

                            {added && (
                                <div className="flex items-center gap-1 text-green-500 text-xs font-medium bg-green-500/10 px-2 py-1 rounded-full">
                                    <Check size={12} />
                                    <span>Added</span>
                                </div>
                            )}
                        </button>
                    );
                })}

                {filteredCards.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                        <p>No cards found matching "{search}"</p>
                    </div>
                )}
            </div>
        </div>
    );
};
