import React, { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import { Currency } from '../types';

// Approximate conversion rates for demonstration
const CONVERSION_RATES: { [key in Currency]: number } = {
  USD: 1,
  PKR: 278.50,
  SAR: 3.75,
  INR: 83.50,
};

interface CurrencyContextType {
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  formatPrice: (priceUSD: number, targetCurrency?: Currency) => string;
  getRate: (currency: Currency) => number;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

export const CurrencyProvider = ({ children }: { children: ReactNode }) => {
  const [currency, setCurrency] = useState<Currency>('USD');

  const getRate = (c: Currency) => CONVERSION_RATES[c];

  const formatPrice = useCallback((priceUSD: number, targetCurrency?: Currency) => {
    const displayCurrency = targetCurrency || currency;
    const rate = CONVERSION_RATES[displayCurrency];
    const convertedPrice = priceUSD * rate;
    
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: displayCurrency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(convertedPrice);
  }, [currency]);

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, formatPrice, getRate }}>
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = (): CurrencyContextType => {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
};