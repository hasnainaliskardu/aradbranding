import React from 'react';
import { useCurrency } from '../hooks/useCurrency';
import { Currency } from '../types';

const CurrencySwitcher = () => {
    const { currency, setCurrency } = useCurrency();

    const handleCurrencyChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setCurrency(e.target.value as Currency);
    };

    return (
        <div className="relative">
            <select
                value={currency}
                onChange={handleCurrencyChange}
                className="appearance-none bg-transparent text-gray-700 dark:text-gray-300 font-medium py-1 pl-2 pr-6 rounded-md focus:outline-none focus:ring-2 focus:ring-gold"
                aria-label="Select currency"
            >
                <option value="USD">USD</option>
                <option value="PKR">PKR</option>
                <option value="SAR">SAR</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-1 text-gray-700 dark:text-gray-300">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
            </div>
        </div>
    );
};

export default CurrencySwitcher;
