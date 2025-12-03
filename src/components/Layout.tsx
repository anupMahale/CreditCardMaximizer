import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, CreditCard, PlusCircle } from 'lucide-react';
import clsx from 'clsx';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const location = useLocation();

    const navItems = [
        { path: '/', icon: Home, label: 'Home' },
        { path: '/wallet', icon: CreditCard, label: 'My Wallet' },
        { path: '/add-card', icon: PlusCircle, label: 'Add Card' },
    ];

    return (
        <div className="min-h-screen bg-gray-900 text-white pb-20">
            <main className="p-4 max-w-md mx-auto">
                {children}
            </main>

            <nav className="fixed bottom-0 left-0 right-0 bg-gray-800 border-t border-gray-700 p-2 safe-area-pb">
                <div className="flex justify-around items-center max-w-md mx-auto">
                    {navItems.map(({ path, icon: Icon, label }) => (
                        <Link
                            key={path}
                            to={path}
                            className={clsx(
                                "flex flex-col items-center p-2 rounded-lg transition-colors",
                                location.pathname === path
                                    ? "text-blue-400 bg-gray-700/50"
                                    : "text-gray-400 hover:text-gray-200"
                            )}
                        >
                            <Icon size={24} />
                            <span className="text-xs mt-1">{label}</span>
                        </Link>
                    ))}
                </div>
            </nav>
        </div>
    );
};
