import React, { createContext, useContext, useState } from 'react';
import { type MockStore } from '../data/mockStores';

interface LocationContextType {
    location: GeolocationCoordinates | null;
    error: string | null;
    isLoading: boolean;
    currentStore: MockStore | null;
    setMockStore: (store: MockStore | null) => void;
    detectLocation: () => void;
}

const LocationContext = createContext<LocationContextType | undefined>(undefined);

export const LocationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [location, setLocation] = useState<GeolocationCoordinates | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [currentStore, setCurrentStore] = useState<MockStore | null>(null);

    const detectLocation = () => {
        if (!navigator.geolocation) {
            setError('Geolocation is not supported by your browser');
            return;
        }

        setIsLoading(true);
        setError(null);

        navigator.geolocation.getCurrentPosition(
            (position) => {
                setLocation(position.coords);
                setIsLoading(false);
                // In a real app, we would call an API here to get the store.
                // For MVP, we just get the coords.
            },
            (err) => {
                setError(err.message);
                setIsLoading(false);
            }
        );
    };

    // Auto-detect on mount (optional, maybe better to wait for user action)
    // useEffect(() => {
    //   detectLocation();
    // }, []);

    return (
        <LocationContext.Provider value={{ location, error, isLoading, currentStore, setMockStore: setCurrentStore, detectLocation }}>
            {children}
        </LocationContext.Provider>
    );
};

export const useLocation = () => {
    const context = useContext(LocationContext);
    if (context === undefined) {
        throw new Error('useLocation must be used within a LocationProvider');
    }
    return context;
};
