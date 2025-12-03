import React from 'react';
import { useWallet } from '../context/WalletContext';
import { Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Wallet: React.FC = () => {
    const { myCards, removeCard } = useWallet();

    return (
        <div className="space-y-6">
            <header>
                <h1 className="text-2xl font-bold text-white">My Wallet</h1>
                <p className="text-gray-400 text-sm">Manage your credit cards</p>
            </header>

            {myCards.length === 0 ? (
                <div className="text-center py-12">
                    <div className="bg-gray-800/50 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                        <span className="text-2xl">💳</span>
                    </div>
                    <h3 className="text-lg font-medium text-white mb-2">Your wallet is empty</h3>
                    <p className="text-gray-400 text-sm mb-6">Add cards to get personalized recommendations.</p>
                    <Link
                        to="/add-card"
                        className="inline-block bg-blue-600 hover:bg-blue-500 text-white font-medium py-2 px-6 rounded-lg transition-colors"
                    >
                        Add a Card
                    </Link>
                </div>
            ) : (
                <div className="grid gap-4">
                    {myCards.map((card) => (
                        <div
                            key={card.id}
                            className="bg-gray-800 rounded-xl p-4 border border-gray-700 flex justify-between items-center group"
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

                            <button
                                onClick={() => removeCard(card.id)}
                                className="p-2 text-gray-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
                                aria-label="Remove card"
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>
                    ))}

                    <Link
                        to="/add-card"
                        className="block w-full py-3 border-2 border-dashed border-gray-700 text-gray-400 rounded-xl text-center hover:border-gray-500 hover:text-gray-300 transition-colors"
                    >
                        + Add another card
                    </Link>
                </div>
            )}
        </div>
    );
};
