import React from 'react';
import { useLocation } from '../context/LocationContext';
import { useWallet } from '../context/WalletContext';
import { getRankedCards } from '../utils/recommendations';
import { MOCK_STORES } from '../data/mockStores';
import { MapPin, Trophy, Tag } from 'lucide-react';

export const Home: React.FC = () => {
    const { currentStore, setMockStore } = useLocation();
    const { myCards } = useWallet();

    const rankedCards = currentStore ? getRankedCards(currentStore.category, myCards) : [];
    const bestCard = rankedCards.length > 0 ? rankedCards[0] : null;

    return (
        <div className="space-y-6">
            <header className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-white">Maximizer</h1>
                    <p className="text-gray-400 text-sm">Best card for every spend</p>
                </div>
            </header>

            {/* Location Section */}
            <section className="bg-gray-800 rounded-xl p-4 border border-gray-700">
                <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-blue-500/20 text-blue-400 rounded-full">
                        <MapPin size={20} />
                    </div>
                    <div>
                        <h2 className="font-semibold text-lg">Current Location</h2>
                        <p className="text-sm text-gray-400">
                            {currentStore ? currentStore.name : "Select a location"}
                        </p>
                    </div>
                </div>

                {/* Mock Location Selector */}
                <div className="grid grid-cols-2 gap-2">
                    {MOCK_STORES.map((store) => (
                        <button
                            key={store.id}
                            onClick={() => setMockStore(store)}
                            className={`p-2 text-xs rounded-lg border transition-all ${currentStore?.id === store.id
                                ? 'bg-blue-600 border-blue-500 text-white'
                                : 'bg-gray-700 border-gray-600 text-gray-300 hover:bg-gray-600'
                                }`}
                        >
                            {store.name}
                        </button>
                    ))}
                </div>
            </section>

            {/* Recommendation Section */}
            {currentStore && (
                <section className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-4">
                    <h2 className="text-lg font-semibold">Recommendations</h2>

                    {myCards.length === 0 ? (
                        <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-xl p-6 text-center">
                            <p className="text-yellow-200 mb-2">No cards in wallet</p>
                            <p className="text-sm text-gray-400">Add your credit cards to get recommendations.</p>
                        </div>
                    ) : bestCard ? (
                        <>
                            {/* Top Pick */}
                            <div
                                className="relative overflow-hidden rounded-2xl p-6 shadow-lg transition-transform hover:scale-[1.02] border border-white/10"
                                style={{ backgroundColor: bestCard.card.color }}
                            >
                                <div className="relative z-10">
                                    <div className="flex justify-between items-start mb-2">
                                        <p className="text-white/80 text-sm font-medium">{bestCard.card.issuer}</p>
                                        <div className="bg-white/20 backdrop-blur-md px-2 py-1 rounded-full flex items-center gap-1">
                                            <Trophy size={14} className="text-yellow-300" />
                                            <span className="text-xs font-bold text-white">Best Pick</span>
                                        </div>
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-4">{bestCard.card.name}</h3>

                                    <div className="bg-black/20 backdrop-blur-sm rounded-lg p-3 inline-block mb-2">
                                        <p className="text-white/90 text-sm">
                                            <span className="font-bold text-lg">{(bestCard.effectiveRate * 100).toFixed(1)}%</span> Return
                                        </p>
                                        <p className="text-white/70 text-xs">{bestCard.reason}</p>
                                    </div>

                                    {/* Potential Offers for Top Pick */}
                                    {bestCard.potentialOffers && bestCard.potentialOffers.length > 0 && (
                                        <div className="mt-2 space-y-1">
                                            {bestCard.potentialOffers.map((offer, idx) => (
                                                <div key={idx} className="flex items-center gap-2 text-xs text-white/90 bg-white/10 px-2 py-1 rounded">
                                                    <Tag size={12} />
                                                    <span>{offer}</span>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {/* Decorative circles */}
                                <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/10 rounded-full blur-xl" />
                                <div className="absolute -left-4 -bottom-4 w-32 h-32 bg-black/10 rounded-full blur-xl" />
                            </div>

                            {/* Runners Up */}
                            {rankedCards.length > 1 && (
                                <div className="space-y-2 mt-4">
                                    <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider">Alternatives</h3>
                                    {rankedCards.slice(1).map((result) => (
                                        <div key={result.card.id} className="bg-gray-800 p-4 rounded-xl border border-gray-700 flex justify-between items-center">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-5 rounded" style={{ backgroundColor: result.card.color }} />
                                                <div>
                                                    <h4 className="text-sm font-medium text-white">{result.card.name}</h4>
                                                    <p className="text-xs text-gray-400">{result.reason}</p>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <span className="text-sm font-bold text-green-400">{(result.effectiveRate * 100).toFixed(1)}%</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </>
                    ) : (
                        <div className="bg-gray-800 rounded-xl p-6 text-center">
                            <p>No specific recommendation found.</p>
                        </div>
                    )}
                </section>
            )}
        </div>
    );
};
