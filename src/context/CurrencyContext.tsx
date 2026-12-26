"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import {
  TravelCurrency,
  convertPrice as convertHelper,
  formatPrice as formatHelper,
  CURRENCY_SYMBOLS,
} from "@/lib/currency";

interface CurrencyContextType {
  currency: TravelCurrency;
  setCurrency: (c: TravelCurrency) => void;
  convertPrice: (usdAmount: number, targetCurrency?: TravelCurrency) => number;
  formatPrice: (amount: number, targetCurrency?: TravelCurrency) => string;
  convertAndFormat: (usdAmount: number, targetCurrency?: TravelCurrency) => string;
  symbol: string;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

const STORAGE_KEY = "chouhan_currency_preference";

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState<TravelCurrency>("INR");
  const [isHydrated, setIsHydrated] = useState(false);

  // Read saved preference on mount to avoid server/client hydration mismatch
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (
        saved &&
        (saved === "USD" || saved === "EUR" || saved === "GBP" || saved === "INR")
      ) {
        setCurrencyState(saved as TravelCurrency);
      }
    } catch {
      // LocalStorage access may fail in restricted/private modes
    } finally {
      setIsHydrated(true);
    }
  }, []);

  const setCurrency = useCallback((newCurrency: TravelCurrency) => {
    setCurrencyState(newCurrency);
    try {
      localStorage.setItem(STORAGE_KEY, newCurrency);
    } catch {
      // Ignore write errors in restricted modes
    }
  }, []);

  const convertPrice = useCallback(
    (usdAmount: number, target?: TravelCurrency) => {
      return convertHelper(usdAmount, target || currency);
    },
    [currency]
  );

  const formatPrice = useCallback(
    (amount: number, target?: TravelCurrency) => {
      return formatHelper(amount, target || currency, true);
    },
    [currency]
  );

  const convertAndFormat = useCallback(
    (usdAmount: number, target?: TravelCurrency) => {
      const targetCurr = target || currency;
      const converted = convertHelper(usdAmount, targetCurr);
      return formatHelper(converted, targetCurr, true);
    },
    [currency]
  );

  const value = {
    currency,
    setCurrency,
    convertPrice,
    formatPrice,
    convertAndFormat,
    symbol: CURRENCY_SYMBOLS[currency] || "₹",
  };

  return (
    <CurrencyContext.Provider value={value}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency(): CurrencyContextType {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error("useCurrency must be used within a CurrencyProvider");
  }
  return context;
}
