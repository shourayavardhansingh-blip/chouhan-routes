/**
 * Content Models for Chouhan Travels
 * Footprint: Golden Triangle (Delhi, Agra, Jaipur) and All of Rajasthan
 * All service claims and guarantees must carry placeholder flags per /docs/claims-to-verify.md
 */

export type ServiceableRegion =
  | "golden-triangle"
  | "pink-city-and-shekhawati"
  | "lakes-and-mewar"
  | "marwar-and-thar-desert"
  | "wildlife-and-hill"
  | "sacred-and-central";

export type TravelCurrency = "USD" | "EUR" | "GBP" | "INR";

export type TourPace = "Unhurried & Restorative" | "Balanced & Cultural" | "Active & Immersive";

export type PhysicalGrade = "Gentle & Relaxed" | "Moderate Walking" | "Active Excursions";

export type AccommodationStyle =
  | "Grand Living Palaces"
  | "Historic Royal Havelis"
  | "Luxury Wilderness Tented Camps"
  | "Curated Boutique Forts";

export type TravelTheme =
  | "Royal Palaces & Forts"
  | "Wildlife & Tiger Safaris"
  | "Desert Camps & Stargazing"
  | "Wellness & Ayurveda"
  | "Culinary & Royal Feasts"
  | "Heritage Railways"
  | "Honeymoons & Romance"
  | "Textiles, Gems & Artisans"
  | "Festivals & Sacred Gatherings";

export interface Destination {
  id: string;
  slug: string;
  name: string;
  region: ServiceableRegion;
  regionName: string;
  state: "Rajasthan" | "Delhi" | "Uttar Pradesh"; // Uttar Pradesh strictly for Agra; Delhi strictly for New Delhi
  tagline: string;
  description: string;
  heroImage: string;
  galleryImages: string[];
  bestTimeToVisit: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  signatureExperiences: string[];
  nearbyAddons: string[];
  drivingTimeFromJaipurHours?: number;
  drivingTimeFromDelhiHours?: number;
}

export interface Hotel {
  id: string;
  slug: string;
  name: string;
  destinationId: string;
  destinationName: string;
  category: AccommodationStyle;
  tagline: string;
  description: string;
  heroImage: string;
  galleryImages: string[];
  roomTiers: {
    name: string;
    description: string;
    sqMeters: number;
    view: string;
  }[];
  partnerPrivileges: string[]; // e.g. "Complimentary room upgrade", "Welcome high tea"
  isPlaceholderData: boolean;
}

export interface ItineraryDay {
  dayNumber: number;
  title: string;
  location: string;
  morningNarrative: string;
  afternoonNarrative: string;
  eveningNarrative: string;
  includedMeals: ("Breakfast" | "Lunch" | "Afternoon Tea" | "Dinner")[];
  hotelName: string;
  hotelRoomTier: string;
  transferDetails?: {
    from: string;
    to: string;
    durationHours: number;
    distanceKm: number;
    comfortNotes: string; // e.g. "Chilled bottled water, scenic stop at Abhaneri Stepwell"
  };
}

export interface Tour {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  durationDays: number;
  durationNights: number;
  regions: ServiceableRegion[];
  primaryTheme: TravelTheme;
  secondaryThemes: TravelTheme[];
  heroImage: string;
  galleryImages: string[];
  startCity: string;
  endCity: string;
  pace: TourPace;
  physicalGrade: PhysicalGrade;
  fromPrice: {
    USD: number;
    EUR: number;
    GBP: number;
    INR: number;
  };
  pricingNote: string; // e.g. "[PLACEHOLDER] Based on twin-share in premier palace suites"
  overviewNarrative: string;
  days: ItineraryDay[];
  signatureInclusions: string[];
  standardExclusions: string[];
  faqs: {
    question: string;
    answer: string;
  }[];
  isFeatured: boolean;
  isPlaceholderPricing: boolean;
  wildlifeDisclaimer?: string;
  monumentNotes?: string[];
  bookingTerms?: {
    occupancy?: string;
    validity?: string;
    taxes?: string;
    cancellationPolicy?: string;
  };
}

export interface RouteStop {
  destinationId: string;
  destinationName: string;
  nights: number;
}

export interface RouteCalculationResult {
  orderedStops: RouteStop[];
  totalNights: number;
  totalDistanceKm: number;
  totalDrivingHours: number;
  segments: {
    from: string;
    to: string;
    distanceKm: number;
    drivingHours: number;
    recommendedStop?: string;
  }[];
  recommendedPace: TourPace;
}

export interface EnquiryLead {
  id?: string;
  travelParty: "Solo" | "Couple" | "Family with Children" | "Friends / Private Group";
  guestCount: number;
  passions: TravelTheme[];
  preferredDuration: string;
  targetMonth: string;
  targetYear: number;
  accommodationStyle: AccommodationStyle;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  prefersWhatsApp: boolean;
  clientTimezone: string;
  preferredCallWindow?: string;
  specialRequests?: string;
  configuredRoute?: RouteStop[];
  status?: "new" | "contacted" | "proposal_sent" | "booked" | "archived";
  createdAt?: string;
}

export interface Review {
  id: string;
  tourId?: string;
  tourTitle?: string;
  authorName: string;
  authorLocation: string; // e.g. "San Francisco, California"
  rating: number; // e.g. 5
  title: string;
  comment: string;
  travelDate: string;
  verifiedGuest: boolean;
  isPlaceholder: boolean;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: "Culture & Etiquette" | "Health & Wellbeing" | "Practical Planning" | "Seasonal Guidance";
  readTimeMinutes: number;
  authorName: string;
  authorRole: string;
  publishedAt: string;
  heroImage: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  specialityRegions: ServiceableRegion[];
  languagesSpoken: string[];
}
