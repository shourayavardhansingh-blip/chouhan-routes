export type TravelCurrency = "USD" | "EUR" | "GBP" | "INR";

/**
 * Indicative static exchange rates relative to USD.
 * NOTE: [PLACEHOLDER] values for client demo and layout testing.
 * To be replaced by live daily rates feed in production (see docs/claims-to-verify.md CLM-013).
 */
export const STATIC_EXCHANGE_RATES: Record<TravelCurrency, number> = {
  USD: 1.0,
  EUR: 0.92,
  GBP: 0.79,
  INR: 83.5,
};

export const CURRENCY_SYMBOLS: Record<TravelCurrency, string> = {
  USD: "$",
  EUR: "€",
  GBP: "£",
  INR: "₹",
};

/**
 * Converts a base USD price to the target currency with sensible rounding
 * (nearest 50 for EUR/GBP, nearest 500 for INR, nearest 10 for USD) so converted
 * prices look intentional and premium.
 */
export function convertPrice(usdAmount: number, targetCurrency: TravelCurrency): number {
  if (targetCurrency === "USD") {
    return Math.round(usdAmount / 10) * 10;
  }
  const rate = STATIC_EXCHANGE_RATES[targetCurrency] || 1.0;
  const raw = usdAmount * rate;

  if (targetCurrency === "INR") {
    // Round to nearest 500 for INR
    return Math.round(raw / 500) * 500;
  }

  // Round to nearest 50 for EUR and GBP
  return Math.round(raw / 50) * 50;
}

/**
 * Formats a currency amount using Intl.NumberFormat without decimals.
 * Uses en-IN grouping for INR (e.g. ₹3,95,000) and en-US grouping for USD/EUR/GBP.
 */
export function formatPrice(
  amount: number,
  currency: TravelCurrency,
  includeSymbol: boolean = true
): string {
  const locale = currency === "INR" ? "en-IN" : "en-US";
  const formattedNumber = new Intl.NumberFormat(locale, {
    maximumFractionDigits: 0,
    minimumFractionDigits: 0,
  }).format(amount);

  if (!includeSymbol) {
    return formattedNumber;
  }

  const symbol = CURRENCY_SYMBOLS[currency] || "$";
  return `${symbol}${formattedNumber}`;
}
