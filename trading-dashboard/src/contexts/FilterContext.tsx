import React, { createContext, useContext, useState } from 'react';

interface FilterContextType {
    symbolFilter: string;
    setSymbolFilter: (symbol: string) => void;
    dateRange: string;
    setDateRange: (range: string) => void;
    assetClass: string;
    setAssetClass: (asset: string) => void;
}

const FilterContext = createContext<FilterContextType | undefined>(undefined);

export const FilterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [symbolFilter, setSymbolFilter] = useState('ALL');
    const [dateRange, setDateRange] = useState('7D');
    const [assetClass, setAssetClass] = useState('CRYPTO');

    return (
        <FilterContext.Provider value={{
            symbolFilter,
            setSymbolFilter,
            dateRange,
            setDateRange,
            assetClass,
            setAssetClass
        }}>
            {children}
        </FilterContext.Provider>
    );
};

export const useFilter = () => {
    const context = useContext(FilterContext);
    if (context === undefined) {
        throw new Error('useFilter must be used within a FilterProvider');
    }
    return context;
};
