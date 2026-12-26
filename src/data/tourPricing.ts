import { TravelCurrency } from "@/types/content";

export interface TourPriceTable {
  INR: number;
  USD: number;
  EUR: number;
  GBP: number;
}

export interface TourPricingEntry {
  id: string;
  slug: string;
  title: string;
  durationDays: number;
  durationNights: number;
  prices: TourPriceTable;
}

/**
 * Central Pricing Configuration for all Chouhan Travels circuits.
 * All prices are PER PERSON based on twin-sharing occupancy (two guests sharing one room).
 * Fixed commercial prices are defined per currency — never derived via exchange-rate conversion.
 */
export const TOUR_PRICING: Record<string, TourPricingEntry> = {
  // === 12 Core Circuits (Official Commercial Pricing Table) ===
  "golden-triangle-express-6d": {
    id: "golden-triangle-express",
    slug: "golden-triangle-express-6d",
    title: "The Express Golden Triangle",
    durationDays: 6,
    durationNights: 5,
    prices: { INR: 379133, USD: 4199, EUR: 3899, GBP: 3299 },
  },
  "wildlife-and-heritage-8d": {
    id: "wildlife-and-heritage",
    slug: "wildlife-and-heritage-8d",
    title: "Golden Triangle & Ranthambore Tigers",
    durationDays: 8,
    durationNights: 7,
    prices: { INR: 900568, USD: 9899, EUR: 9199, GBP: 7699 },
  },
  "royal-rajasthan-grand-10d": {
    id: "royal-rajasthan-grand",
    slug: "royal-rajasthan-grand-10d",
    title: "Royal Rajasthan & Lake Pichola",
    durationDays: 10,
    durationNights: 9,
    prices: { INR: 871934, USD: 9499, EUR: 8999, GBP: 7499 },
  },
  "sacred-pushkar-ajmer-pilgrim-5d": {
    id: "sacred-pushkar-ajmer-pilgrim",
    slug: "sacred-pushkar-ajmer-pilgrim-5d",
    title: "Sacred Ghats & Sufi Shrines of Central Rajasthan",
    durationDays: 5,
    durationNights: 4,
    prices: { INR: 308000, USD: 3399, EUR: 3199, GBP: 2699 },
  },
  "royal-culinary-odyssey-9d": {
    id: "royal-culinary-odyssey",
    slug: "royal-culinary-odyssey-9d",
    title: "Royal Rajasthan Culinary & Feast Journey",
    durationDays: 9,
    durationNights: 8,
    prices: { INR: 700000, USD: 7699, EUR: 7199, GBP: 5999 },
  },
  "palaces-and-deserts-12d": {
    id: "palaces-and-deserts",
    slug: "palaces-and-deserts-12d",
    title: "Palaces & Thar Desert Expeditions",
    durationDays: 12,
    durationNights: 11,
    prices: { INR: 770000, USD: 8499, EUR: 7999, GBP: 6699 },
  },
  "mount-abu-serenity-escape-5d": {
    id: "mount-abu-serenity-escape",
    slug: "mount-abu-serenity-escape-5d",
    title: "Mount Abu & Dilwara Marble Sanctuaries",
    durationDays: 5,
    durationNights: 4,
    prices: { INR: 161000, USD: 1799, EUR: 1699, GBP: 1399 },
  },
  "mewar-lakes-and-forts-7d": {
    id: "mewar-lakes-and-forts",
    slug: "mewar-lakes-and-forts-7d",
    title: "Mewar Lakes & Citadel Walls",
    durationDays: 7,
    durationNights: 6,
    prices: { INR: 378000, USD: 4199, EUR: 3999, GBP: 3299 },
  },
  "jawai-leopards-rabari-culture-6d": {
    id: "jawai-leopards-rabari-culture",
    slug: "jawai-leopards-rabari-culture-6d",
    title: "Wild Leopards of Jawai & Rabari Nomads",
    durationDays: 6,
    durationNights: 5,
    prices: { INR: 623000, USD: 6999, EUR: 6499, GBP: 5499 },
  },
  "jaisalmer-thar-dunes-retreat-8d": {
    id: "jaisalmer-thar-dunes-retreat",
    slug: "jaisalmer-thar-dunes-retreat-8d",
    title: "Thar Desert Stargazing & Golden Fortress",
    durationDays: 8,
    durationNights: 7,
    prices: { INR: 413000, USD: 4599, EUR: 4299, GBP: 3599 },
  },
  "alwar-sariska-tiger-citadel-5d": {
    id: "alwar-sariska-tiger-citadel",
    slug: "alwar-sariska-tiger-citadel-5d",
    title: "Sariska Tigers & Neemrana Sandstone Fort",
    durationDays: 5,
    durationNights: 4,
    prices: { INR: 217000, USD: 2499, EUR: 2299, GBP: 1899 },
  },
  "rajasthan-grand-circuit-15d": {
    id: "rajasthan-grand-circuit",
    slug: "rajasthan-grand-circuit-15d",
    title: "The Rajasthan Grand Circuit",
    durationDays: 15,
    durationNights: 14,
    prices: { INR: 1155000, USD: 12999, EUR: 11999, GBP: 9999 },
  },

  // === Additional Existing Circuits ===
  "jaipur-udaipur-honeymoon-7d": {
    id: "jaipur-udaipur-honeymoon",
    slug: "jaipur-udaipur-honeymoon-7d",
    title: "Jaipur & Udaipur Royal Honeymoon",
    durationDays: 7,
    durationNights: 6,
    prices: { INR: 560000, USD: 6850, EUR: 6300, GBP: 5400 },
  },
  "frescoed-havelis-shekhawati-7d": {
    id: "frescoed-havelis-shekhawati",
    slug: "frescoed-havelis-shekhawati-7d",
    title: "Frescoed Havelis & Forts of Shekhawati",
    durationDays: 7,
    durationNights: 6,
    prices: { INR: 430000, USD: 5200, EUR: 4800, GBP: 4100 },
  },
  "bikaner-deserts-camel-heritage-6d": {
    id: "bikaner-deserts-camel-heritage",
    slug: "bikaner-deserts-camel-heritage-6d",
    title: "Bikaner Royal Fortress & Desert Outpost",
    durationDays: 5,
    durationNights: 4,
    prices: { INR: 380000, USD: 4600, EUR: 4250, GBP: 3650 },
  },
  "chittorgarh-kumbhalgarh-bastions-6d": {
    id: "chittorgarh-kumbhalgarh-bastions",
    slug: "chittorgarh-kumbhalgarh-bastions-6d",
    title: "Fortresses of Chivalry: Mewar Ramparts",
    durationDays: 6,
    durationNights: 5,
    prices: { INR: 395000, USD: 4800, EUR: 4400, GBP: 3800 },
  },
  "ranakpur-jain-temples-retreat-5d": {
    id: "ranakpur-jain-temples-retreat",
    slug: "ranakpur-jain-temples-retreat-5d",
    title: "Marble Columns & Aravali Wilderness",
    durationDays: 5,
    durationNights: 4,
    prices: { INR: 340000, USD: 4100, EUR: 3750, GBP: 3250 },
  },
  "bundi-kota-painted-heritage-6d": {
    id: "bundi-kota-painted-heritage",
    slug: "bundi-kota-painted-heritage-6d",
    title: "Bundi Stepwells & Hadoti Royal Murals",
    durationDays: 6,
    durationNights: 5,
    prices: { INR: 350000, USD: 4300, EUR: 3950, GBP: 3400 },
  },
  "bharatpur-birds-deeg-palaces-4d": {
    id: "bharatpur-birds-deeg-palaces",
    slug: "bharatpur-birds-deeg-palaces-4d",
    title: "Bharatpur Bird Sanctuary & Water Palaces",
    durationDays: 4,
    durationNights: 3,
    prices: { INR: 240000, USD: 2950, EUR: 2700, GBP: 2350 },
  },
  "textiles-gems-artisan-trail-8d": {
    id: "textiles-gems-artisan-trail",
    slug: "textiles-gems-artisan-trail-8d",
    title: "Master Artisans: Textiles, Gems & Indigo Trail",
    durationDays: 8,
    durationNights: 7,
    prices: { INR: 470000, USD: 5750, EUR: 5250, GBP: 4550 },
  },
};

export function getPriceForCurrency(
  prices: TourPriceTable | number,
  currency: TravelCurrency
): number {
  if (typeof prices === "number") {
    return prices;
  }
  return prices[currency] ?? prices.INR;
}
