import { z } from "zod";

export const ServiceableRegionSchema = z.enum([
  "golden-triangle",
  "pink-city-and-shekhawati",
  "lakes-and-mewar",
  "marwar-and-thar-desert",
  "wildlife-and-hill",
  "sacred-and-central",
]);

export const TravelCurrencySchema = z.enum(["USD", "EUR", "GBP", "INR"]);

export const EnquiryLeadSchema = z.object({
  travelParty: z.enum([
    "Solo",
    "Couple",
    "Family with Children",
    "Friends / Private Group",
  ]),
  guestCount: z.number().int().min(1).max(20),
  passions: z.array(z.string()).min(1, "Please select at least one passion"),
  preferredDuration: z.string().min(1, "Please choose a preferred duration"),
  targetMonth: z.string().min(1, "Please select a target month"),
  targetYear: z.number().int().min(2026).max(2030),
  accommodationStyle: z.enum([
    "Grand Living Palaces",
    "Historic Royal Havelis",
    "Luxury Wilderness Tented Camps",
    "Curated Boutique Forts",
  ]),
  clientName: z.string().min(2, "Full name is required"),
  clientEmail: z.string().email("Valid email is required"),
  clientPhone: z.string().min(6, "Valid contact telephone is required"),
  prefersWhatsApp: z.boolean().default(false),
  clientTimezone: z.string().default("America/New_York"),
  preferredCallWindow: z.string().optional(),
  specialRequests: z.string().max(2000).optional(),
});

export const RouteStopSchema = z.object({
  destinationId: z.string(),
  destinationName: z.string(),
  nights: z.number().int().min(1).max(14),
});

export const RouteBuilderRequestSchema = z.object({
  selectedCityIds: z.array(z.string()).min(2, "Select at least two destinations to build a route"),
  preferredPace: z.enum([
    "Unhurried & Restorative",
    "Balanced & Cultural",
    "Active & Immersive",
  ]).default("Unhurried & Restorative"),
});
