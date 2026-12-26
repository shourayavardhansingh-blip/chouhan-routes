"use client";

import React from "react";
import { TravelCurrency } from "@/types/content";
import { useCurrency } from "@/context/CurrencyContext";
import { getPriceForCurrency } from "@/data/tourPricing";
import { cn } from "@/lib/utils";

interface PriceBadgeProps {
  prices:
    | {
        USD: number;
        EUR: number;
        GBP: number;
        INR: number;
      }
    | number;
  currency?: TravelCurrency;
  className?: string;
  showPrefix?: boolean;
}

export function PriceBadge({
  prices,
  currency,
  className,
  showPrefix = true,
}: PriceBadgeProps) {
  const { currency: contextCurrency, formatPrice } = useCurrency();
  const activeCurrency = currency || contextCurrency;
  const exactAmount = getPriceForCurrency(prices, activeCurrency);
  const formattedWithSymbol = formatPrice(exactAmount, activeCurrency);

  return (
    <div className={cn("inline-flex items-baseline gap-1 font-sans", className)}>
      {showPrefix && (
        <span className="text-xs uppercase tracking-wider text-charcoal">From</span>
      )}
      <span className="text-xl font-semibold text-indigo tracking-tight">
        {formattedWithSymbol}
      </span>
      <span className="text-xs text-charcoal tracking-wide">pp</span>
    </div>
  );
}
