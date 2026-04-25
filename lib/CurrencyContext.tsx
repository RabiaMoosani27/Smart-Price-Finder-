'use client';

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

const RATES: Record<string, number> = {
  PKR: 1,
  USD: 0.00357,
  GBP: 0.00282,
  EUR: 0.00328,
  AED: 0.01316,
};

const SYMBOLS: Record<string, string> = {
  PKR: 'Rs.',
  USD: '$',
  GBP: '£',
  EUR: '€',
  AED: 'AED ',
};

export interface CurrencyContextType {
  currency: string;
  setCurrency: (c: string) => void;
  format: (pkrAmount: number) => string;
}

const defaultFormat = (n: number) => `Rs.${n.toLocaleString('en-PK')}`;

const CurrencyContext = createContext<CurrencyContextType>({
  currency: 'PKR',
  setCurrency: () => {},
  format: defaultFormat,
});

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrency] = useState('PKR');

  const format = useCallback(
    (pkrAmount: number) => {
      const rate = RATES[currency] ?? RATES.PKR;
      const sym = SYMBOLS[currency] ?? SYMBOLS.PKR;
      const converted = pkrAmount * rate;
      const formatted =
        converted >= 1
          ? converted.toLocaleString('en-US', { maximumFractionDigits: 0 })
          : converted.toFixed(2);
      return `${sym}${formatted}`;
    },
    [currency]
  );

  const value = useMemo(
    () => ({ currency, setCurrency, format }),
    [currency, format]
  );

  return (
    <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>
  );
}

export function useCurrency(): CurrencyContextType {
  return useContext(CurrencyContext);
}
