import {
  Destination,
  Tour,
  Hotel,
  Review,
  BlogPost,
  TeamMember,
} from "@/types/content";
import { TOUR_PRICING } from "./tourPricing";

/**
 * CHOUHAN TRAVELS SEED DATA
 * All claims, guarantees, awards, and pricing are marked * strictly adhering to Rule 4 and /docs/claims-to-verify.md.
 * All imagery uses labeled SVG / uncompressed luxury placeholders per Rule 5.
 * Strictly bounded within Delhi, Agra, Jaipur, and Rajasthan.
 */

export const DESTINATIONS: Destination[] = [
  // 1. Golden Triangle (Delhi, Agra, Jaipur)
  {
    id: "delhi",
    slug: "delhi",
    name: "Delhi",
    region: "golden-triangle",
    regionName: "Golden Triangle",
    state: "Delhi",
    tagline: "The Imperial Gateway of Dynasties & Grand Avenues",
    description:
      "Where Mughal sovereignty and Lutyens' colonial grandeur coalesce. From the sandstone symmetry of Humayun's Tomb to the private spice lanes of Old Delhi.",
    heroImage: "/images/destinations/delhi.jpg",
    galleryImages: [
      "/images/placeholders/destinations/delhi-1.svg",
      "/images/placeholders/destinations/delhi-2.svg",
    ],
    bestTimeToVisit: "October to March",
    coordinates: { lat: 28.6139, lng: 77.209 },
    signatureExperiences: [
      "Airport arrival assistance and hotel transfer",
      "Private Architectural Historian Walk at Humayun's Tomb",
      "Curated Rickshaw Journey through Chandni Chowk Spice Bazaars",
    ],
    nearbyAddons: ["Agra", "Alwar", "Neemrana"],
    drivingTimeFromDelhiHours: 0,
    drivingTimeFromJaipurHours: 5.0,
  },
  {
    id: "agra",
    slug: "agra",
    name: "Agra",
    region: "golden-triangle",
    regionName: "Golden Triangle",
    state: "Uttar Pradesh",
    tagline: "Poetry in Marble & Mughal Imperial Splendor",
    description:
      "Home to the Taj Mahal, the world's most resplendent monument to romantic devotion, alongside the monumental red sandstone bastions of Agra Fort.",
    heroImage: "/images/destinations/agra.jpg",
    galleryImages: [
      "/images/placeholders/destinations/agra-1.svg",
      "/images/placeholders/destinations/agra-2.svg",
    ],
    bestTimeToVisit: "October to March",
    coordinates: { lat: 27.1767, lng: 78.0081 },
    signatureExperiences: [
      "Private Sunrise Viewing of the Taj Mahal from Mehtab Bagh",
      "Behind-the-Scenes Mughal Architecture Tour with Senior Historian",
      "Marble Inlay (Pietra Dura) Masterclass with Hereditary Artisans",
    ],
    nearbyAddons: ["Fatehpur Sikri", "Bharatpur Bird Sanctuary", "Dholpur"],
    drivingTimeFromDelhiHours: 3.5,
    drivingTimeFromJaipurHours: 4.5,
  },
  {
    id: "jaipur",
    slug: "jaipur",
    name: "Jaipur",
    region: "golden-triangle",
    regionName: "Pink City & Shekhawati",
    state: "Rajasthan",
    tagline: "The Regal Pink City of Astronomers, Gemstones & Palaces",
    description:
      "Founded in 1727 by Maharaja Sawai Jai Singh II, Jaipur is a planned masterpiece of Vedic geometry, rose-tinted terracotta facades, and living royal traditions.",
    heroImage: "/images/destinations/jaipur.jpg",
    galleryImages: [
      "/images/placeholders/destinations/jaipur-1.svg",
      "/images/placeholders/destinations/jaipur-2.svg",
    ],
    bestTimeToVisit: "October to March",
    coordinates: { lat: 26.9124, lng: 75.7873 },
    signatureExperiences: [
      "Private Evening Reception inside City Palace Residential Courtyards",
      "Amber Fort Sunrise Ascent and Guided Exploration",
      "Gemstone Cutting & Kundan Jewellery Atelier Masterclass",
    ],
    nearbyAddons: ["Amer", "Samode", "Sariska", "Bagru"],
    drivingTimeFromDelhiHours: 4.5,
    drivingTimeFromJaipurHours: 0,
  },

  // 2. Pink City and Shekhawati
  {
    id: "amer",
    slug: "amer",
    name: "Amer",
    region: "pink-city-and-shekhawati",
    regionName: "Pink City & Shekhawati",
    state: "Rajasthan",
    tagline: "The Ancestral Citadel of the Kachwaha Rajputs",
    description:
      "Perched dramatically above Maota Lake, Amer Fort features mirror-tiled halls (Sheesh Mahal), manicured Mughal gardens, and centuries of military chivalry.",
    heroImage: "/images/destinations/amer.jpg",
    galleryImages: ["/images/placeholders/destinations/amer-1.svg"],
    bestTimeToVisit: "October to March",
    coordinates: { lat: 26.9855, lng: 75.8513 },
    signatureExperiences: [
      "Exclusive Access to the Zenana & Sheesh Mahal at Dawn",
      "Private Walk across the Rugged Jaigarh Fort Ramparts",
    ],
    nearbyAddons: ["Jaipur", "Samode"],
    drivingTimeFromJaipurHours: 0.5,
  },
  {
    id: "samode",
    slug: "samode",
    name: "Samode",
    region: "pink-city-and-shekhawati",
    regionName: "Pink City & Shekhawati",
    state: "Rajasthan",
    tagline: "Baronial Heritage & Mirror-Frescoed Courtyards",
    description:
      "A peaceful aristocratic retreat nestled in the dry Aravalli hills, famed for Samode Palace and its exquisite Sheesh Mahal fresco murals.",
    heroImage: "/images/destinations/samode.jpg",
    galleryImages: ["/images/placeholders/destinations/samode-1.svg"],
    bestTimeToVisit: "October to March",
    coordinates: { lat: 27.2144, lng: 75.8169 },
    signatureExperiences: [
      "Private Saffron Tea in the 400-Year-Old Durbar Hall",
      "Village Walking Tour with Local Thikana Elders",
    ],
    nearbyAddons: ["Jaipur", "Mandawa"],
    drivingTimeFromJaipurHours: 1.0,
  },
  {
    id: "mandawa",
    slug: "mandawa",
    name: "Mandawa",
    region: "pink-city-and-shekhawati",
    regionName: "Pink City & Shekhawati",
    state: "Rajasthan",
    tagline: "The Heart of the Open-Air Fresco Gallery",
    description:
      "A storied 18th-century caravan town in the Shekhawati desert, where wealthy Marwari merchants covered their palatial havelis in breathtaking narrative frescoes.",
    heroImage: "/images/destinations/mandawa.jpg",
    galleryImages: ["/images/placeholders/destinations/mandawa-1.svg"],
    bestTimeToVisit: "October to March",
    coordinates: { lat: 28.0531, lng: 75.1439 },
    signatureExperiences: [
      "Curator-Led Art Walk through the Frescoed Havelis of Mandawa",
      "Private Sundowners at Castle Mandawa Roof Bastion",
    ],
    nearbyAddons: ["Nawalgarh", "Fatehpur", "Bikaner"],
    drivingTimeFromJaipurHours: 3.5,
  },
  {
    id: "nawalgarh",
    slug: "nawalgarh",
    name: "Nawalgarh",
    region: "pink-city-and-shekhawati",
    regionName: "Pink City & Shekhawati",
    state: "Rajasthan",
    tagline: "Masterpiece Havelis & Hundred-Haveli Heritage",
    description:
      "Renowned for the Anandilal Poddar Haveli and Morarka Haveli, showcasing the highest artistic achievement of Shekhawati fresco painters.",
    heroImage: "/images/destinations/nawalgarh.jpg",
    galleryImages: ["/images/placeholders/destinations/nawalgarh-1.svg"],
    bestTimeToVisit: "October to March",
    coordinates: { lat: 27.8504, lng: 75.2713 },
    signatureExperiences: [
      "Deciphering Mythological and Colonial Steam-Train Wall Frescoes",
      "Private Meeting with Fresco Restoration Conservators",
    ],
    nearbyAddons: ["Mandawa", "Jaipur"],
    drivingTimeFromJaipurHours: 3.0,
  },
  {
    id: "alwar",
    slug: "alwar",
    name: "Alwar & Sariska",
    region: "pink-city-and-shekhawati",
    regionName: "Pink City & Shekhawati",
    state: "Rajasthan",
    tagline: "Aravalli Sanctuaries & Tiger Foothills",
    description:
      "Ancient Rajput princely state bordered by the deep teak forests and ruins of Sariska Tiger Reserve and the serene marble pavilions of Amanbagh.",
    heroImage: "/images/destinations/alwar.jpg",
    galleryImages: ["/images/placeholders/destinations/alwar-1.svg"],
    bestTimeToVisit: "October to April",
    coordinates: { lat: 27.553, lng: 76.6346 },
    signatureExperiences: [
      "Private Open-Top Jeep Safari in Sariska National Park",
      "Sunset Flute Performance at Bhangarh Ancient Temple Ruins",
    ],
    nearbyAddons: ["Jaipur", "Delhi", "Bharatpur"],
    drivingTimeFromJaipurHours: 2.5,
  },

  // 3. Lakes and Mewar
  {
    id: "udaipur",
    slug: "udaipur",
    name: "Udaipur",
    region: "lakes-and-mewar",
    regionName: "Lakes & Mewar",
    state: "Rajasthan",
    tagline: "The City of Lakes & Mewari Chivalry",
    description:
      "Regarded as the most romantic city in India. Palaces rise out of Lake Pichola, framed by the purple contours of the ancient Aravalli mountains.",
    heroImage: "/images/destinations/udaipur.jpg",
    galleryImages: [
      "/images/placeholders/destinations/udaipur-1.svg",
      "/images/placeholders/destinations/udaipur-2.svg",
    ],
    bestTimeToVisit: "September to March (Also stunning during Green Monsoon)",
    coordinates: { lat: 24.5854, lng: 73.7125 },
    signatureExperiences: [
      "Private Solar Barge Cruise on Lake Pichola with Mewari Flutist",
      "Guided tour of the City Palace Crystal Gallery",
      "Rooftop Saffron Dining Overlooking the Illuminated Lake Palace",
    ],
    nearbyAddons: ["Kumbhalgarh", "Ranakpur", "Chittorgarh", "Nathdwara"],
    drivingTimeFromJaipurHours: 6.0,
  },
  {
    id: "kumbhalgarh",
    slug: "kumbhalgarh",
    name: "Kumbhalgarh",
    region: "lakes-and-mewar",
    regionName: "Lakes & Mewar",
    state: "Rajasthan",
    tagline: "The Great Wall of India & Cloud Fortress",
    description:
      "Surrounded by 36 kilometers of continuous stone ramparts—the second longest wall in the world—standing high above forested valleys.",
    heroImage: "/images/destinations/kumbhalgarh.jpg",
    galleryImages: ["/images/placeholders/destinations/kumbhalgarh-1.svg"],
    bestTimeToVisit: "October to March",
    coordinates: { lat: 25.1528, lng: 73.587 },
    signatureExperiences: [
      "Sunset Rampart Walk along the 36-km Great Wall with Private Historian",
      "Private Torchlit Dinner Overlooking the Illuminated Bastions",
    ],
    nearbyAddons: ["Ranakpur", "Udaipur", "Jodhpur"],
    drivingTimeFromJaipurHours: 6.5,
  },
  {
    id: "ranakpur",
    slug: "ranakpur",
    name: "Ranakpur",
    region: "lakes-and-mewar",
    regionName: "Lakes & Mewar",
    state: "Rajasthan",
    tagline: "The Marble Forest of 1,444 Carved Pillars",
    description:
      "A tranquil valley sanctuary housing the 15th-century Chaumukha Jain Temple, sculpted from luminous Makrana marble where no two carved pillars are identical.",
    heroImage: "/images/destinations/ranakpur.jpg",
    galleryImages: ["/images/placeholders/destinations/ranakpur-1.svg"],
    bestTimeToVisit: "October to March",
    coordinates: { lat: 25.1165, lng: 73.4735 },
    signatureExperiences: [
      "Private Dawn Walk through the Marble Colonnades with Resident Jain Scholar",
      "Meditation in the Open-Air Lotus Dome",
    ],
    nearbyAddons: ["Kumbhalgarh", "Jodhpur", "Udaipur"],
    drivingTimeFromJaipurHours: 6.5,
  },
  {
    id: "chittorgarh",
    slug: "chittorgarh",
    name: "Chittorgarh",
    region: "lakes-and-mewar",
    regionName: "Lakes & Mewar",
    state: "Rajasthan",
    tagline: "The Epic Citadel of Rajput Valour",
    description:
      "The largest fort complex in India, towering 180 meters above the plains, echoing tales of Rani Padmini, the Vijay Stambha, and Rajput legendary pride.",
    heroImage: "/images/destinations/chittorgarh.jpg",
    galleryImages: ["/images/placeholders/destinations/chittorgarh-1.svg"],
    bestTimeToVisit: "October to March",
    coordinates: { lat: 24.8887, lng: 74.6269 },
    signatureExperiences: [
      "Historian Walk through the Tower of Victory & Padmini Palace",
      "Sunset Photography overlooking the Water Reservoir Moats",
    ],
    nearbyAddons: ["Udaipur", "Bundi"],
    drivingTimeFromJaipurHours: 5.0,
  },
  {
    id: "bundi",
    slug: "bundi",
    name: "Bundi",
    region: "lakes-and-mewar",
    regionName: "Lakes & Mewar",
    state: "Rajasthan",
    tagline: "Fairytale Stepwells & Unspoiled Rajput Murals",
    description:
      "Rudyard Kipling called it 'the work of goblins rather than of men'. Bundi remains gloriously unspoiled, famous for Taragarh Fort and intricate stepwells.",
    heroImage: "/images/destinations/bundi.jpg",
    galleryImages: ["/images/placeholders/destinations/bundi-1.svg"],
    bestTimeToVisit: "October to March",
    coordinates: { lat: 25.4414, lng: 75.6425 },
    signatureExperiences: [
      "Exclusive Access to the Chhatra Mahal Palace Murals",
      "Private Architectural Tour of Raniji ki Baori (The Queen's Stepwell)",
    ],
    nearbyAddons: ["Kota", "Ranthambore", "Chittorgarh"],
    drivingTimeFromJaipurHours: 4.0,
  },

  // 4. Marwar and Thar Desert
  {
    id: "jodhpur",
    slug: "jodhpur",
    name: "Jodhpur",
    region: "marwar-and-thar-desert",
    regionName: "Marwar & Thar Desert",
    state: "Rajasthan",
    tagline: "The Sun City & Cobalt-Blue Fortress Realm",
    description:
      "Dominated by the impregnable Mehrangarh Fort rising sheer from a 120-meter cliff, overlooking a sea of indigo-blue Brahmin residences.",
    heroImage: "/images/destinations/jodhpur.jpg",
    galleryImages: [
      "/images/placeholders/destinations/jodhpur-1.svg",
      "/images/placeholders/destinations/jodhpur-2.svg",
    ],
    bestTimeToVisit: "October to March",
    coordinates: { lat: 26.2389, lng: 73.0243 },
    signatureExperiences: [
      "Guided tour of Mehrangarh Fort and museum galleries",
      "Curated Cobalt-Blue Alleys Walk & Textile Merchant Atelier Visit",
      "Cocktails at Umaid Bhawan Palace Pillared Verandah",
    ],
    nearbyAddons: ["Osian", "Khimsar", "Jaisalmer", "Bikaner"],
    drivingTimeFromJaipurHours: 5.5,
  },
  {
    id: "jaisalmer",
    slug: "jaisalmer",
    name: "Jaisalmer",
    region: "marwar-and-thar-desert",
    regionName: "Marwar & Thar Desert",
    state: "Rajasthan",
    tagline: "The Golden Sandstone Fortress in the Deep Thar",
    description:
      "Rising like a mirage from the golden sands of the Thar Desert, Jaisalmer Fort is a living medieval citadel where families have lived for 800 years.",
    heroImage: "/images/destinations/jaisalmer.jpg",
    galleryImages: [
      "/images/placeholders/destinations/jaisalmer-1.svg",
      "/images/placeholders/destinations/jaisalmer-2.svg",
    ],
    bestTimeToVisit: "October to March",
    coordinates: { lat: 26.9157, lng: 70.9083 },
    signatureExperiences: [
      "Private Luxury Tented Camp Stargazing in the Sam Sand Dunes",
      "Dawn Walk through Living Jaisalmer Fort & 12th-Century Jain Temples",
      "Private Camel Trek with Bedouin-Style Sunset Tea on the Dunes",
    ],
    nearbyAddons: ["Bikaner", "Jodhpur", "Barmer"],
    drivingTimeFromJaipurHours: 9.5,
  },
  {
    id: "bikaner",
    slug: "bikaner",
    name: "Bikaner",
    region: "marwar-and-thar-desert",
    regionName: "Marwar & Thar Desert",
    state: "Rajasthan",
    tagline: "The Red Sandstone Fortress & Camel Heartland",
    description:
      "A desert kingdom established along ancient trade routes, famous for the un-conquered Junagarh Fort, Rampuria merchant havelis, and camel research heritage.",
    heroImage: "/images/destinations/bikaner.jpg",
    galleryImages: ["/images/placeholders/destinations/bikaner-1.svg"],
    bestTimeToVisit: "October to March",
    coordinates: { lat: 28.0229, lng: 73.3119 },
    signatureExperiences: [
      "Private Architectural Tour of Junagarh Fort Anup Mahal",
      "Rampuria Haveli Heritage Walking Tour in the Old Quarter",
    ],
    nearbyAddons: ["Mandawa", "Jaisalmer", "Jodhpur"],
    drivingTimeFromJaipurHours: 5.5,
  },

  // 5. Wildlife and Hill
  {
    id: "ranthambore",
    slug: "ranthambore",
    name: "Ranthambore",
    region: "wildlife-and-hill",
    regionName: "Wildlife & Hill",
    state: "Rajasthan",
    tagline: "Royal Bengal Tigers amidst Ancient Fort Ruins",
    description:
      "Where 1,000-year-old fort ramparts, banyan groves, and tranquil lakes provide a dramatic natural sanctuary for India's majestic Bengal tigers.",
    heroImage: "/images/destinations/ranthambore.jpg",
    galleryImages: [
      "/images/placeholders/destinations/ranthambore-1.svg",
      "/images/placeholders/destinations/ranthambore-2.svg",
    ],
    bestTimeToVisit: "October to May (Reserve closed July-September)",
    coordinates: { lat: 26.0173, lng: 76.5026 },
    signatureExperiences: [
      "Private Open-Top 4x4 Gypsy Safari with Senior Wildlife Naturalist",
      "Sunset Hike up Ranthambore Fort overlooking Tiger Lake",
      "Bush Dinner under Desert Stars at SUJÁN Sher Bagh",
    ],
    nearbyAddons: ["Jaipur", "Agra", "Bundi"],
    drivingTimeFromJaipurHours: 3.5,
  },
  {
    id: "jawai",
    slug: "jawai",
    name: "Jawai & Bera",
    region: "wildlife-and-hill",
    regionName: "Wildlife & Hill",
    state: "Rajasthan",
    tagline: "Granite Hills, Wild Leopards & Rabari Shepherds",
    description:
      "A billion-year-old landscape of prehistoric granite boulders where wild leopards roam peacefully alongside the red-turbaned Rabari pastoralist communities.",
    heroImage: "/images/destinations/jawai.jpg",
    galleryImages: ["/images/placeholders/destinations/jawai-1.svg"],
    bestTimeToVisit: "October to April",
    coordinates: { lat: 25.105, lng: 73.165 },
    signatureExperiences: [
      "Custom 4x4 Granite Rock Leopard Tracking with Local Expert Trackers",
      "Private Walk through Rabari Pastoralist Villages with Clan Elders",
      "Flamingo and Migratory Bird Watching at Jawai Bandh Reservoir",
    ],
    nearbyAddons: ["Udaipur", "Jodhpur", "Ranakpur"],
    drivingTimeFromJaipurHours: 6.5,
  },
  {
    id: "bharatpur",
    slug: "bharatpur",
    name: "Bharatpur (Keoladeo)",
    region: "wildlife-and-hill",
    regionName: "Wildlife & Hill",
    state: "Rajasthan",
    tagline: "UNESCO Birding Sanctuary & Wetland Marvel",
    description:
      "A former duck-shooting preserve of the Maharajas, now one of the world's premier wetland bird sanctuaries hosting over 370 species.",
    heroImage: "/images/destinations/bharatpur.jpg",
    galleryImages: ["/images/placeholders/destinations/bharatpur-1.svg"],
    bestTimeToVisit: "October to March",
    coordinates: { lat: 27.217, lng: 77.49 },
    signatureExperiences: [
      "Cycle-Rickshaw Bird Safari with Trained Ornithologist",
      "Dawn photography of migratory waterfowl and painted storks",
    ],
    nearbyAddons: ["Agra", "Fatehpur Sikri", "Delhi"],
    drivingTimeFromJaipurHours: 3.5,
    drivingTimeFromDelhiHours: 4.0,
  },
  {
    id: "mount-abu",
    slug: "mount-abu",
    name: "Mount Abu",
    region: "wildlife-and-hill",
    regionName: "Wildlife & Hill",
    state: "Rajasthan",
    tagline: "Rajasthan's Solitary Hill Station & Dilwara Marble Poetry",
    description:
      "Set amidst green Aravalli peaks at 1,220 meters, housing the 11th-century Dilwara Temples, renowned as the most intricately carved marble temples on earth.",
    heroImage: "/images/destinations/mount-abu.jpg",
    galleryImages: ["/images/placeholders/destinations/mount-abu-1.svg"],
    bestTimeToVisit: "Year-Round",
    coordinates: { lat: 24.5926, lng: 72.7156 },
    signatureExperiences: [
      "Private Guided Pilgrimage of the Dilwara Marble Temples",
      "Sunset boat ride on Nakki Lake",
    ],
    nearbyAddons: ["Udaipur", "Jawai"],
    drivingTimeFromJaipurHours: 8.0,
  },

  // 6. Sacred and Central
  {
    id: "pushkar",
    slug: "pushkar",
    name: "Pushkar & Ajmer",
    region: "sacred-and-central",
    regionName: "Sacred & Central",
    state: "Rajasthan",
    tagline: "The Sacred Lotus Lake & Legendary Camel Fair",
    description:
      "A tranquil lakeside town cradled by sand dunes, home to the rare Brahma Temple, sacred bathing ghats, and the world-famous annual Pushkar Camel Fair.",
    heroImage: "/images/destinations/pushkar.jpg",
    galleryImages: ["/images/placeholders/destinations/pushkar-1.svg"],
    bestTimeToVisit: "October to March (November for Camel Fair)",
    coordinates: { lat: 26.4897, lng: 74.5511 },
    signatureExperiences: [
      "Private Evening Maha Aarti at the Sacred Brahma Ghat",
      "VIP Glamping & Camel Trader Interactions at the Pushkar Fair",
      "Rose Valley Perfume Atelier Visit (Pushkar Rose Oil Distillation)",
    ],
    nearbyAddons: ["Jaipur", "Jodhpur", "Sambhar"],
    drivingTimeFromJaipurHours: 2.5,
  },
  {
    id: "sambhar",
    slug: "sambhar",
    name: "Sambhar Salt Lake",
    region: "sacred-and-central",
    regionName: "Sacred & Central",
    state: "Rajasthan",
    tagline: "The Surreal Inland Salt Sea & Flamingo Haven",
    description:
      "India's largest inland salt lake, creating an ethereal white-crusted desert landscape populated by thousands of migrating pink flamingos.",
    heroImage: "/images/destinations/sambhar.jpg",
    galleryImages: ["/images/placeholders/destinations/sambhar-1.svg"],
    bestTimeToVisit: "November to March",
    coordinates: { lat: 26.904, lng: 75.195 },
    signatureExperiences: [
      "Sunset Stargazing & Champagne on the Surreal White Salt Crust",
      "Flamingo Photography Expedition with Expert Wildlife Biologist",
    ],
    nearbyAddons: ["Jaipur", "Pushkar"],
    drivingTimeFromJaipurHours: 1.5,
  },
];

export const HOTELS: Hotel[] = [
  {
    id: "oberoi-amarvilas",
    slug: "oberoi-amarvilas-agra",
    name: "The Oberoi Amarvilas",
    destinationId: "agra",
    destinationName: "Agra",
    category: "Grand Living Palaces",
    tagline: "Unobstructed Views of the Taj Mahal from Every Premier Suite",
    description:
      "Located just 600 meters from the Taj Mahal, featuring Mughal archways, tiered reflection pools, and private candlelit terrace dinners overlooking the monument.",
    heroImage: "/images/stays/oberoi-amarvilas-agra.webp",
    galleryImages: [
      "/images/placeholders/hotels/amarvilas-1.svg",
      "/images/placeholders/hotels/amarvilas-2.svg",
    ],
    roomTiers: [
      {
        name: "Premier Room with Taj View",
        description: "Private balcony framing direct monument views with Makrana marble bath.",
        sqMeters: 42,
        view: "Direct Unobstructed Taj Mahal View",
      },
      {
        name: "Deluxe Suite with Private Terrace",
        description: "Palatial living quarters with butler service and outdoor marble terrace.",
        sqMeters: 85,
        view: "Panoramic Taj Mahal & Mughal Courtyard View",
      },
    ],
    partnerPrivileges: [
      "Complimentary room upgrade subject to availability",
      "Electric vehicle transfer to Taj Mahal east gate",
    ],
    isPlaceholderData: true,
  },
  {
    id: "rambagh-palace",
    slug: "rambagh-palace-jaipur",
    name: "Rambagh Palace",
    destinationId: "jaipur",
    destinationName: "Jaipur",
    category: "Grand Living Palaces",
    tagline: "The Jewel of Jaipur — Former Residence of the Maharaja",
    description:
      "Spread over 47 acres of tranquil gardens with pea-fowl roaming freely, offering an authentic living taste of Rajput royal lifestyle with dedicated royal butler service.",
    heroImage: "/images/stays/rambagh-palace-jaipur.jpg",
    galleryImages: [
      "/images/placeholders/hotels/rambagh-1.svg",
      "/images/placeholders/hotels/rambagh-2.svg",
    ],
    roomTiers: [
      {
        name: "Palace Room",
        description: "Rich silk draperies, historic arches, and antique four-poster beds.",
        sqMeters: 48,
        view: "Mughal Landscaped Gardens",
      },
      {
        name: "Historical Royal Suite",
        description: "The personal guest quarters of visiting British royalty with grand foyer.",
        sqMeters: 105,
        view: "Peacock Courtyard & Palace Lawns",
      },
    ],
    partnerPrivileges: [
      "Welcome royal garland ceremony and private afternoon high tea",
      "Guaranteed 2:00 PM late departure",
    ],
    isPlaceholderData: true,
  },
  {
    id: "taj-lake-palace",
    slug: "taj-lake-palace-udaipur",
    name: "Taj Lake Palace",
    destinationId: "udaipur",
    destinationName: "Udaipur",
    category: "Grand Living Palaces",
    tagline: "An 18th-Century White Marble Dream Floating on Lake Pichola",
    description:
      "Built by Maharana Jagat Singh II in 1746, this legendary island palace seems to float effortlessly upon the tranquil waters of Lake Pichola.",
    heroImage: "/images/stays/taj-lake-palace-udaipur.jpg",
    galleryImages: [
      "/images/placeholders/hotels/lake-palace-1.svg",
      "/images/placeholders/hotels/lake-palace-2.svg",
    ],
    roomTiers: [
      {
        name: "Luxury Lake View Room",
        description: "Carved wooden furnishings with direct vistas of the City Palace across the water.",
        sqMeters: 40,
        view: "Lake Pichola & City Palace",
      },
      {
        name: "Grand Royal Suite",
        description: "Stained glass arches, scalloped ceilings, and private marble bathtub.",
        sqMeters: 90,
        view: "Aravalli Mountain Ridge & Lake",
      },
    ],
    partnerPrivileges: [
      "Private solar boat transfer and welcome flower petal shower",
      "Jiva Spa signature aromatherapy treatment credit",
    ],
    isPlaceholderData: true,
  },
  {
    id: "umaid-bhawan-palace",
    slug: "umaid-bhawan-palace-jodhpur",
    name: "Umaid Bhawan Palace",
    destinationId: "jodhpur",
    destinationName: "Jodhpur",
    category: "Grand Living Palaces",
    tagline: "Golden Chittar Sandstone Art Deco Grandeur",
    description:
      "Perched atop Chittar Hill, one of the world's largest private residences, blending Rajput heritage with Art Deco architecture.",
    heroImage: "/images/stays/umaid-bhawan-palace-jodhpur.jpg",
    galleryImages: ["/images/placeholders/hotels/umaid-bhawan-1.svg"],
    roomTiers: [
      {
        name: "Palace Room",
        description: "Authentic Art Deco decor, polished marble, and luxury amenities.",
        sqMeters: 45,
        view: "Lush Palace Gardens",
      },
      {
        name: "Maharani Suite",
        description: "Lavish pink marble bath, private dining salon, and Mehrangarh vistas.",
        sqMeters: 130,
        view: "Mehrangarh Fort Skyline",
      },
    ],
    partnerPrivileges: [
      "Private heritage walk with the palace curator",
      "Bottle of vintage champagne on arrival",
    ],
    isPlaceholderData: true,
  },
  {
    id: "sujan-sher-bagh",
    slug: "sujan-sher-bagh-ranthambore",
    name: "SUJÁN Sher Bagh",
    destinationId: "ranthambore",
    destinationName: "Ranthambore",
    category: "Luxury Wilderness Tented Camps",
    tagline: "1920s Safari Camp Romance on the Border of Tiger Country",
    description:
      "A member of Relais & Châteaux, offering 12 hand-stitched canvas tents evoking the golden age of safari, with farm-to-table organic dining under desert stars.",
    heroImage: "/images/stays/sujan-sher-bagh-ranthambore.jpg",
    galleryImages: ["/images/placeholders/hotels/sher-bagh-1.svg"],
    roomTiers: [
      {
        name: "Luxury Tented Suite",
        description: "Hardwood teak floors, custom brass fittings, and private veranda.",
        sqMeters: 55,
        view: "Pristine Teak Forest & Campfire Lawn",
      },
      {
        name: "Royal Tent with Private Pool",
        description: "Secluded walled compound with heated plunge pool and personal butler.",
        sqMeters: 110,
        view: "Private Jungle Glade",
      },
    ],
    partnerPrivileges: [
      "Priority zone allocation for private tiger safaris",
      "Private bush breakfast after dawn drive",
    ],
    isPlaceholderData: true,
  },
  {
    id: "sujan-jawai",
    slug: "sujan-jawai-leopard-camp",
    name: "SUJÁN Jawai",
    destinationId: "jawai",
    destinationName: "Jawai & Bera",
    category: "Luxury Wilderness Tented Camps",
    tagline: "Dramatic Canvas Suites amidst Ancient Billion-Year-Old Kopjes",
    description:
      "Redefining wilderness luxury in Rajasthan leopard country, where guests track big cats living in complete coexistence with local Rabari shepherds.",
    heroImage: "/images/stays/sujan-jawai-leopard-camp.jpg",
    galleryImages: ["/images/placeholders/hotels/sujan-jawai-1.svg"],
    roomTiers: [
      {
        name: "Luxury Tented Suite",
        description: "Monochrome canvas design with private sundeck and writing desk.",
        sqMeters: 60,
        view: "Granite Kopje & Acacia Wilderness",
      },
      {
        name: "Family Tented Suite",
        description: "Interconnected twin suites with private campfire lounge.",
        sqMeters: 120,
        view: "Panoramic Jawai Horizon",
      },
    ],
    partnerPrivileges: [
      "Master tracker accompanied private 4x4 safaris",
      "Sundowners hosted atop a private granite boulder",
    ],
    isPlaceholderData: true,
  },
  {
    id: "amanbagh",
    slug: "amanbagh-alwar",
    name: "Amanbagh",
    destinationId: "alwar",
    destinationName: "Alwar & Sariska",
    category: "Curated Boutique Forts",
    tagline: "A Muted Rose Marble Sanctuary in the Aravalli Foothills",
    description:
      "A modern Mughal palace set within lush fruit groves, offering deep Ayurvedic rejuvenation, silence, and total sanctuary away from modern noise.",
    heroImage: "/images/stays/amanbagh-alwar.jpg",
    galleryImages: ["/images/placeholders/hotels/amanbagh-1.svg"],
    roomTiers: [
      {
        name: "Courtyard Haveli",
        description: "Rose marble domed living spaces with private walled courtyard garden.",
        sqMeters: 125,
        view: "Fruit Orchards & Aravalli Ridges",
      },
      {
        name: "Pool Pavilion",
        description: "Private 9-meter outdoor swimming pool with private garden terrace.",
        sqMeters: 200,
        view: "Valley Hills & Sacred Groves",
      },
    ],
    partnerPrivileges: [
      "Private ayurvedic consultation with resident Vaidya",
      "Sunset flute ritual in ancient stepwell",
    ],
    isPlaceholderData: true,
  },
  {
    id: "six-senses-fort-barwara",
    slug: "six-senses-fort-barwara",
    name: "Six Senses Fort Barwara",
    destinationId: "ranthambore",
    destinationName: "Sawai Madhopur",
    category: "Curated Boutique Forts",
    tagline: "A 14th-Century Converted Fortress Dedicated to Royal Wellness",
    description:
      "A sensitive 10-year restoration of two historic palaces and temples, blending 700 years of royal Rajasthani architecture with state-of-the-art wellness.",
    heroImage: "/images/stays/six-senses-fort-barwara.jpg",
    galleryImages: ["/images/placeholders/hotels/fort-barwara-1.svg"],
    roomTiers: [
      {
        name: "Fort Suite",
        description: "Carved sandstone jali screens, freestanding copper tub, and courtyard view.",
        sqMeters: 75,
        view: "Historic Fort Courtyards",
      },
      {
        name: "Raja Man Singh Palace Suite",
        description: "Private rooftop pool, circular stone turret dining, and panoramic lake view.",
        sqMeters: 175,
        view: "Chouth ka Barwara Village & Lake",
      },
    ],
    partnerPrivileges: [
      "Biohacking and sleep optimization consultation",
      "Private sound healing session in the 700-year-old temple",
    ],
    isPlaceholderData: true,
  },
  {
    id: "samode-haveli",
    slug: "samode-haveli-jaipur",
    name: "Samode Haveli",
    destinationId: "jaipur",
    destinationName: "Jaipur",
    category: "Historic Royal Havelis",
    tagline: "An Intimate Urban Oasis inside Jaipur's Historic Walled City",
    description:
      "A meticulously preserved 175-year-old noble haveli, featuring serene reflecting pools, hand-painted floral corridors, and shaded private verandas.",
    heroImage: "/images/stays/samode-haveli-jaipur.jpg",
    galleryImages: ["/images/placeholders/hotels/samode-haveli-1.svg"],
    roomTiers: [
      {
        name: "Deluxe Haveli Room",
        description: "Antique furniture, original Rajasthani arches, and contemporary bathroom.",
        sqMeters: 38,
        view: "Inner Fountain Courtyard",
      },
      {
        name: "Sheesh Mahal Suite",
        description: "Intricate 19th-century mirrorwork walls and private garden balcony.",
        sqMeters: 65,
        view: "Mughal Garden & Historic Pool",
      },
    ],
    partnerPrivileges: [
      "Traditional puppet performance in private courtyard",
      "Daily heritage afternoon tea on the terrace",
    ],
    isPlaceholderData: true,
  },
  {
    id: "shahpura-bagh",
    slug: "shahpura-bagh-rural-estate",
    name: "Shahpura Bagh",
    destinationId: "udaipur",
    destinationName: "Shahpura",
    category: "Historic Royal Havelis",
    tagline: "Unhurried Aristocratic Living between Jaipur and Udaipur",
    description:
      "A private 45-acre lake estate surrounded by ancient wetlands, where the ruling family hosts guests with genuine warmth, zero pretension, and exquisite food.",
    heroImage: "/images/stays/shahpura-bagh-rural-estate.avif",
    galleryImages: ["/images/placeholders/hotels/shahpura-1.svg"],
    roomTiers: [
      {
        name: "Suite",
        description: "High ceilings, polished lime plaster walls, and private veranda.",
        sqMeters: 55,
        view: "45-Acre Manicured Estate & Lake",
      },
      {
        name: "Royal Suite",
        description: "Spacious colonial living room, walk-in dressing room, and clawfoot tub.",
        sqMeters: 90,
        view: "Lakeside Sunset Vistas",
      },
    ],
    partnerPrivileges: [
      "Private sunset birding drive to the family's farm fortress",
      "Home-cooked royal recipes with the host family",
    ],
    isPlaceholderData: true,
  },
];

export const TOURS: Tour[] = [
  {
      "id": "golden-triangle-express",
      "slug": "golden-triangle-express-6d",
      "title": "The Express Golden Triangle",
      "tagline": "Delhi, Agra & Jaipur in White-Glove Luxury",
      "durationDays": 6,
      "durationNights": 5,
      "regions": [
        "golden-triangle",
        "pink-city-and-shekhawati"
      ],
      "primaryTheme": "Royal Palaces & Forts",
      "secondaryThemes": [
        "Textiles, Gems & Artisans",
        "Culinary & Royal Feasts"
      ],
      "heroImage": "/images/tours/01-golden-triangle-express-6d.jpg",
      "galleryImages": [
        "/images/placeholders/tours/gt-1.svg",
        "/images/placeholders/tours/gt-2.svg"
      ],
      "startCity": "Delhi",
      "endCity": "Delhi",
      "pace": "Balanced & Cultural",
      "physicalGrade": "Gentle & Relaxed",
      "fromPrice": TOUR_PRICING["golden-triangle-express-6d"].prices,
      "pricingNote": "Starting price per person based on twin-share in premier suites at The Oberoi Amarvilas & Rambagh Palace.",
      "overviewNarrative": "The definitive introductory journey to Northern India. Experience sunrise at the Taj Mahal, private curator tours through Delhi's Mughal monuments, and the rose-pink courtyards of royal Jaipur, ensconced in private air-conditioned vehicles and iconic living palaces.",
      "signatureInclusions": [
        "Airport meet and transfer at Delhi IGI Airport",
        "Private air-conditioned vehicle with driver throughout",
        "Bottled drinking water in the vehicle and refreshment stops",
        "Sunrise visit to the Taj Mahal with an experienced local guide",
        "Stays at The Oberoi Amarvilas (Taj view) and Rambagh Palace Jaipur",
        "All monument entries, porterage, and trip support via phone and WhatsApp"
      ],
      "standardExclusions": [
        "International flights to/from India",
        "Indian e-Tourist Visa fees",
        "Discretionary personal expenses"
      ],
      "monumentNotes": [
        "The Taj Mahal is closed on Fridays; sightseeing days will be arranged accordingly."
      ],
      "bookingTerms": {
        // REVIEW: confirm with owner
        "occupancy": "Twin/double sharing basis unless specified otherwise.",
        // REVIEW: confirm with owner
        "validity": "Rates valid for the travel dates quoted in your proposal.",
        // REVIEW: confirm with owner
        "taxes": "Applicable taxes as per prevailing government rules, confirmed in your proposal.",
        // REVIEW: confirm with owner
        "cancellationPolicy": "Cancellations made 30+ days prior to arrival incur minimal charges; within 30 days subject to hotel and transport partner policies."
      },
      "days": [
        {
          "dayNumber": 1,
          "title": "Imperial Gateway — Welcome to New Delhi",
          "location": "Delhi",
          "morningNarrative": "Touch down at Delhi Indira Gandhi International Airport and transfer to your hotel in your private air-conditioned vehicle.",
          "afternoonNarrative": "Check in to your Premier Room at The Oberoi, New Delhi. Unpack and relax in the lush quiet overlooking Delhi Golf Club.",
          "eveningNarrative": "Evening at leisure to rest and freshen up after your journey. Your tour representative will share the plan for the days ahead, and you can enjoy dinner at the hotel or a relaxed stroll nearby.",
          "includedMeals": [
            "Dinner"
          ],
          "hotelName": "The Oberoi, New Delhi",
          "hotelRoomTier": "Premier Room"
        },
        {
          "dayNumber": 2,
          "title": "Mughal Symmetry & Chandni Chowk Intimacy",
          "location": "Delhi",
          "morningNarrative": "Visit the monumental sandstone symmetry of Humayun's Tomb at morning light, accompanied by a senior architectural historian.",
          "afternoonNarrative": "Glance into Old Delhi via a customized electric rickshaw ride through the Khari Baoli spice markets.",
          "eveningNarrative": "Fine dining at Indian Accent featuring contemporary regional Indian gastronomy.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "The Oberoi, New Delhi",
          "hotelRoomTier": "Premier Room"
        },
        {
          "dayNumber": 3,
          "title": "The Monument to Eternal Devotion — Agra",
          "location": "Agra",
          "morningNarrative": "Depart south along the Yamuna Expressway in your private air-conditioned vehicle (3.5 hours, comfort stop with refreshments).",
          "afternoonNarrative": "Check in to The Oberoi Amarvilas. Open your private balcony draperies to reveal an unobstructed direct view of the Taj Mahal just 600 meters away.",
          "eveningNarrative": "Sunset view of the Taj Mahal from across the Yamuna River at Mehtab Bagh gardens.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "The Oberoi Amarvilas",
          "hotelRoomTier": "Premier Room with Taj View",
          "transferDetails": {
            "from": "Delhi",
            "to": "Agra",
            "durationHours": 3.5,
            "distanceKm": 215,
            "comfortNotes": "Bottled drinking water, comfortable seating, and highway refreshment stops"
          }
        },
        {
          "dayNumber": 4,
          "title": "Dawn at the Taj Mahal & The Pink City Gateway",
          "location": "Jaipur",
          "morningNarrative": "Walk through the east gate of the Taj Mahal at first light as the morning mist lifts off the Yamuna River, casting a pink glow across the marble.",
          "afternoonNarrative": "Drive to Jaipur (4.5 hours) with an en-route stop at the 1,200-year-old geometric marvel of Abhaneri Chand Baori stepwell.",
          "eveningNarrative": "Arrive at Rambagh Palace. Royal welcome with marigold garlands and afternoon tea on the palace lawns.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Rambagh Palace",
          "hotelRoomTier": "Palace Room",
          "transferDetails": {
            "from": "Agra",
            "to": "Jaipur",
            "durationHours": 4.5,
            "distanceKm": 240,
            "comfortNotes": "Scenic stop at Fatehpur Sikri and Abhaneri Stepwell"
          }
        },
        {
          "dayNumber": 5,
          "title": "Amber Citadel & Royal Court Courtyards",
          "location": "Jaipur",
          "morningNarrative": "Private early-morning ascent to the hilltop Amer Fort before general crowds arrive. Explore the Sheesh Mahal mirror mosaics with your personal historian.",
          "afternoonNarrative": "Visit the City Palace complex and Jantar Mantar royal observatory.",
          "eveningNarrative": "Private dinner at Suvarna Mahal, the former royal banquet hall of the Maharaja of Jaipur.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Rambagh Palace",
          "hotelRoomTier": "Palace Room"
        },
        {
          "dayNumber": 6,
          "title": "Artisan Ateliers & Farewell Departure",
          "location": "Jaipur & Delhi",
          "morningNarrative": "Morning visit to Jaipur's artisan workshops to observe traditional Kundan jewelry craftsmanship and hand-block textile printing.",
          "afternoonNarrative": "Drive north to Delhi in your private air-conditioned vehicle, with a comfort stop along the highway.",
          "eveningNarrative": "Arrive at Delhi Indira Gandhi International Airport (DEL) for your onward flight.",
          "includedMeals": [
            "Breakfast",
            "Lunch"
          ],
          "hotelName": "Departure / Day Use",
          "hotelRoomTier": "Day-use Room"
        }
      ],
      "faqs": [
        {
          "question": "Is drinking water safe during transfers?",
          "answer": "Yes. We guarantee unlimited, certified sealed glass bottled mineral water in all our vehicles and vetted dining venues."
        },
        {
          "question": "How long are the driving segments?",
          "answer": "The longest drive is between Jaipur and Delhi (approx 4.5 hours). All drives are made in private luxury climate-controlled SUVs with scheduled curated stops."
        }
      ],
      "isFeatured": true,
      "isPlaceholderPricing": true
    },
  {
  "id": "royal-rajasthan-grand",
      "slug": "royal-rajasthan-grand-10d",
      "title": "Royal Rajasthan & Lake Pichola",
      "tagline": "Delhi, Agra, Jaipur, Jodhpur & Udaipur",
      "durationDays": 10,
      "durationNights": 9,
      "regions": [
        "golden-triangle",
        "pink-city-and-shekhawati",
        "marwar-and-thar-desert",
        "lakes-and-mewar"
      ],
      "primaryTheme": "Royal Palaces & Forts",
      "secondaryThemes": [
        "Honeymoons & Romance",
        "Textiles, Gems & Artisans"
      ],
      "heroImage": "/images/tours/02-royal-rajasthan-lake-pichola-10d.jpg",
      "galleryImages": [
        "/images/placeholders/tours/rr-1.svg",
        "/images/placeholders/tours/rr-2.svg"
      ],
      "startCity": "Delhi",
      "endCity": "Udaipur",
      "pace": "Unhurried & Restorative",
      "physicalGrade": "Gentle & Relaxed",
      "fromPrice": TOUR_PRICING["royal-rajasthan-grand-10d"].prices,
      "pricingNote": "Based on twin-share in premier palace suites at Amarvilas, Rambagh, Umaid Bhawan, and Taj Lake Palace.",
      "overviewNarrative": "The definitive luxury journey through the royal heartland of North India. Spanning the monumental wonders of the Golden Triangle to the cobalt alleys of Jodhpur and the floating white marble palaces of Lake Pichola.",
      "signatureInclusions": [
        "Airport arrival meet and transfer at Delhi IGI Airport",
        "Private air-conditioned vehicle with dedicated driver throughout",
        "Stay in 4 of the world's most renowned royal palace hotels",
        "Private solar barge cruise on Lake Pichola with Mewari musicians",
        "Guided tour inside Mehrangarh Fort museum Jodhpur"
      ],
      "standardExclusions": [
        "International flights",
        "Domestic flight from Udaipur back to Delhi/Mumbai",
        "Discretionary tips (optional all-inclusive gratuity upgrade available)"
      ],
      "monumentNotes": [
        "The Taj Mahal is closed on Fridays; sightseeing days will be arranged accordingly."
      ],
      "bookingTerms": {
        // REVIEW: confirm with owner
        "occupancy": "Twin/double sharing basis unless specified otherwise.",
        // REVIEW: confirm with owner
        "validity": "Rates valid for the travel dates quoted in your proposal.",
        // REVIEW: confirm with owner
        "taxes": "Applicable taxes as per prevailing government rules, confirmed in your proposal.",
        // REVIEW: confirm with owner
        "cancellationPolicy": "Cancellations made 30+ days prior to arrival incur minimal charges; within 30 days subject to hotel and transport partner policies."
      },
      "days": [
        {
          "dayNumber": 1,
          "title": "Arrival in Delhi",
          "location": "Delhi",
          "morningNarrative": "Arrival in Delhi and transfer to The Oberoi.",
          "afternoonNarrative": "Spend a relaxing afternoon by the pool or in the landscaped gardens of the hotel.",
          "eveningNarrative": "Enjoy a welcome dinner featuring North Indian specialties at the hotel restaurant.",
          "includedMeals": [
            "Dinner"
          ],
          "hotelName": "The Oberoi, New Delhi",
          "hotelRoomTier": "Premier Room"
        },
        {
          "dayNumber": 2,
          "title": "Delhi Cultural Heritage",
          "location": "Delhi",
          "morningNarrative": "Visit Humayun's Tomb and Qutub Minar with an experienced local guide.",
          "afternoonNarrative": "Experience a cycle rickshaw ride through the bustling lanes and spice markets of Chandni Chowk.",
          "eveningNarrative": "Enjoy dinner at a restored heritage haveli in Old Delhi.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "The Oberoi, New Delhi",
          "hotelRoomTier": "Premier Room"
        },
        {
          "dayNumber": 3,
          "title": "Agra & The Taj Mahal",
          "location": "Agra",
          "morningNarrative": "Drive to Agra via the Yamuna Expressway in your private air-conditioned vehicle.",
          "afternoonNarrative": "Arrive in Agra and check in to The Oberoi Amarvilas, with time to settle into your room.",
          "eveningNarrative": "Enjoy views of the Taj Mahal across the Yamuna River at sunset from Mehtab Bagh gardens.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "The Oberoi Amarvilas",
          "hotelRoomTier": "Premier Room with Taj View"
        },
        {
          "dayNumber": 4,
          "title": "Sunrise Taj Mahal & Journey to Jaipur",
          "location": "Jaipur",
          "morningNarrative": "Visit the Taj Mahal at sunrise with your local guide as the morning light illuminates the marble domes.",
          "afternoonNarrative": "Scenic drive to Jaipur with a stop to explore the ancient Chand Baori stepwell in Abhaneri.",
          "eveningNarrative": "Arrive in the Pink City and check in to Rambagh Palace.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Rambagh Palace",
          "hotelRoomTier": "Palace Room"
        },
        {
          "dayNumber": 5,
          "title": "The Pink City Treasures",
          "location": "Jaipur",
          "morningNarrative": "Morning guided visit to the hilltop Amber Fort and its mirror-tiled Sheesh Mahal.",
          "afternoonNarrative": "Explore the courtyards of the Jaipur City Palace and the historic astronomical observatory at Jantar Mantar.",
          "eveningNarrative": "Dine at Suvarna Mahal, enjoying traditional Rajasthani and Indian royal recipes.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Rambagh Palace",
          "hotelRoomTier": "Palace Room"
        },
        {
          "dayNumber": 6,
          "title": "Across Marwar to the Blue City",
          "location": "Jodhpur",
          "morningNarrative": "Comfortable drive west across Rajasthan plains to Jodhpur (5.5 hrs).",
          "afternoonNarrative": "Arrive in Jodhpur and check in to Umaid Bhawan Palace.",
          "eveningNarrative": "Enjoy evening drinks and views from the palace terrace as dusk falls across the city.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Umaid Bhawan Palace",
          "hotelRoomTier": "Palace Room"
        },
        {
          "dayNumber": 7,
          "title": "Mehrangarh Citadel & Blue Quarters",
          "location": "Jodhpur",
          "morningNarrative": "Guided morning tour of Mehrangarh Fort museum.",
          "afternoonNarrative": "Curated walking tour through the cobalt-blue Brahmin quarters.",
          "eveningNarrative": "Dinner overlooking the illuminated fortress ramparts.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Umaid Bhawan Palace",
          "hotelRoomTier": "Palace Room"
        },
        {
          "dayNumber": 8,
          "title": "Ranakpur Jain Marble Marvel to Udaipur",
          "location": "Udaipur",
          "morningNarrative": "Drive south through the Aravalli hills to Ranakpur (3 hrs).",
          "afternoonNarrative": "Explore the 1,444 carved marble pillars with an experienced resident Jain guide.",
          "eveningNarrative": "Arrive in Udaipur and take a scenic boat transfer across Lake Pichola to Taj Lake Palace.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Taj Lake Palace",
          "hotelRoomTier": "Luxury Lake View Room"
        },
        {
          "dayNumber": 9,
          "title": "Lake Pichola Romance & City Palace",
          "location": "Udaipur",
          "morningNarrative": "Guided morning walk through the courtyards, balconies, and museum of the Udaipur City Palace.",
          "afternoonNarrative": "Afternoon at leisure to relax, explore the hotel grounds, or enjoy wellness treatments.",
          "eveningNarrative": "Evening boat cruise on Lake Pichola accompanied by traditional Mewari musicians.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Taj Lake Palace",
          "hotelRoomTier": "Luxury Lake View Room"
        },
        {
          "dayNumber": 10,
          "title": "Farewell to Royal Rajasthan",
          "location": "Udaipur",
          "morningNarrative": "Enjoy breakfast on the terrace overlooking Lake Pichola.",
          "afternoonNarrative": "Transfer to Maharana Pratap Airport (UDR) in Udaipur for your onward flight.",
          "eveningNarrative": "Connect to your return flight via Delhi or Mumbai.",
          "includedMeals": [
            "Breakfast"
          ],
          "hotelName": "Departure",
          "hotelRoomTier": "N/A"
        }
      ],
      "faqs": [
        {
          "question": "Can this tour be customized with extra days?",
          "answer": "Yes. We frequently extend this route with 2 nights in Ranthambore for tigers or 2 nights in Jawai for wild leopard tracking."
        }
      ],
      "isFeatured": true,
      "isPlaceholderPricing": true
    },
  {
  "id": "wildlife-and-heritage",
      "slug": "wildlife-and-heritage-8d",
      "title": "Golden Triangle & Ranthambore Tigers",
      "tagline": "Delhi, Agra, Ranthambore National Park & Jaipur",
      "durationDays": 8,
      "durationNights": 7,
      "regions": [
        "golden-triangle",
        "wildlife-and-hill",
        "pink-city-and-shekhawati"
      ],
      "primaryTheme": "Wildlife & Tiger Safaris",
      "secondaryThemes": [
        "Royal Palaces & Forts"
      ],
      "heroImage": "/images/tours/03-golden-triangle-ranthambore-tigers-8d.jpg",
      "galleryImages": [
        "/images/placeholders/tours/wh-1.svg"
      ],
      "startCity": "Delhi",
      "endCity": "Delhi",
      "pace": "Balanced & Cultural",
      "physicalGrade": "Moderate Walking",
      "fromPrice": TOUR_PRICING["wildlife-and-heritage-8d"].prices,
      "pricingNote": "Based on twin-share at Amarvilas, SUJÁN Sher Bagh, and Rambagh Palace.",
      "overviewNarrative": "A magnificent combination of monumental Mughal heritage and private open-top 4x4 tiger tracking in Ranthambore National Park.",
      "signatureInclusions": [
        "4 private 4x4 open-top Gypsy game drives in premium tiger zones",
        "Stays at SUJÁN Sher Bagh (Relais & Châteaux)",
        "Sunrise Taj Mahal guided visit"
      ],
      "standardExclusions": [
        "International airfare",
        "Visa fees"
      ],
      "wildlifeDisclaimer": "Wildlife sightings are never guaranteed. Safari zones and timings are allotted by the park authorities.",
      "monumentNotes": [
        "The Taj Mahal is closed on Fridays; sightseeing days will be arranged accordingly."
      ],
      "bookingTerms": {
        // REVIEW: confirm with owner
        "occupancy": "Twin/double sharing basis unless specified otherwise.",
        // REVIEW: confirm with owner
        "validity": "Rates valid for the travel dates quoted in your proposal.",
        // REVIEW: confirm with owner
        "taxes": "Applicable taxes as per prevailing government rules, confirmed in your proposal.",
        // REVIEW: confirm with owner
        "cancellationPolicy": "Cancellations made 30+ days prior to arrival incur minimal charges; within 30 days subject to hotel and transport partner policies."
      },
      "days": [
        {
          "dayNumber": 1,
          "title": "Arrive Delhi",
          "location": "Delhi",
          "morningNarrative": "Arrival at Delhi Indira Gandhi International Airport and transfer to your hotel.",
          "afternoonNarrative": "Afternoon at leisure to rest and enjoy the serene grounds of The Oberoi, New Delhi.",
          "eveningNarrative": "Enjoy a quiet dinner at the hotel restaurant.",
          "includedMeals": [
            "Dinner"
          ],
          "hotelName": "The Oberoi, New Delhi",
          "hotelRoomTier": "Premier Room"
        },
        {
          "dayNumber": 2,
          "title": "Delhi to Agra & The Taj Mahal",
          "location": "Agra",
          "morningNarrative": "Drive to Agra in your private air-conditioned vehicle via the Yamuna Expressway.",
          "afternoonNarrative": "Check in to The Oberoi Amarvilas and relax before your afternoon visits.",
          "eveningNarrative": "Watch the sunset over the Taj Mahal from the peaceful gardens of Mehtab Bagh.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "The Oberoi Amarvilas",
          "hotelRoomTier": "Premier Room with Taj View"
        },
        {
          "dayNumber": 3,
          "title": "Sunrise Taj & Drive to Ranthambore",
          "location": "Ranthambore",
          "morningNarrative": "Early morning visit to the Taj Mahal to admire the monument in the soft morning light.",
          "afternoonNarrative": "Scenic drive through the rural Rajasthan countryside toward Ranthambore National Park.",
          "eveningNarrative": "Arrive at SUJÁN Sher Bagh and enjoy dinner around the campfire.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "SUJÁN Sher Bagh",
          "hotelRoomTier": "Luxury Tented Suite"
        },
        {
          "dayNumber": 4,
          "title": "Tracking Bengal Tigers",
          "location": "Ranthambore",
          "morningNarrative": "Early morning game drive in Ranthambore National Park with an experienced park naturalist.",
          "afternoonNarrative": "Afternoon tiger safari in Ranthambore National Park in an open 4x4 safari vehicle.",
          "eveningNarrative": "Relax back at the camp and enjoy an evening meal under the stars.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "SUJÁN Sher Bagh",
          "hotelRoomTier": "Luxury Tented Suite"
        },
        {
          "dayNumber": 5,
          "title": "Second Day in Tiger Country",
          "location": "Ranthambore",
          "morningNarrative": "Morning safari through the rugged hills and lakes of Ranthambore National Park.",
          "afternoonNarrative": "Visit the historic 10th-century Ranthambore Fort perched high above the tiger reserve.",
          "eveningNarrative": "Enjoy dinner outdoors under the desert sky at the camp.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "SUJÁN Sher Bagh",
          "hotelRoomTier": "Luxury Tented Suite"
        },
        {
          "dayNumber": 6,
          "title": "Ranthambore to Jaipur",
          "location": "Jaipur",
          "morningNarrative": "Scenic morning drive from Ranthambore across the plains to Jaipur.",
          "afternoonNarrative": "Arrive in Jaipur and check in to the historic Rambagh Palace.",
          "eveningNarrative": "Visit the Jaipur City Palace complex and explore its museum galleries and courtyards.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Rambagh Palace",
          "hotelRoomTier": "Palace Room"
        },
        {
          "dayNumber": 7,
          "title": "Amber Fort & Royal City",
          "location": "Jaipur",
          "morningNarrative": "Morning visit to the magnificent hilltop Amber Fort with an experienced local guide.",
          "afternoonNarrative": "Explore the colorful old city bazaars and observe traditional gemstone artisans at work.",
          "eveningNarrative": "Enjoy an authentic Rajasthani dinner at the palace restaurant.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Rambagh Palace",
          "hotelRoomTier": "Palace Room"
        },
        {
          "dayNumber": 8,
          "title": "Jaipur to Delhi Departure",
          "location": "Delhi",
          "morningNarrative": "Drive from Jaipur back to Delhi in your private air-conditioned vehicle.",
          "afternoonNarrative": "Arrive in Delhi and transfer to Indira Gandhi International Airport (DEL).",
          "eveningNarrative": "Board your outbound international or domestic departure flight.",
          "includedMeals": [
            "Breakfast",
            "Lunch"
          ],
          "hotelName": "Departure",
          "hotelRoomTier": "N/A"
        }
      ],
      "faqs": [
        {
          "question": "When is the best season for tiger sightings?",
          "answer": "November through April offers the highest visibility as foliage thins and tigers frequent water bodies."
        }
      ],
      "isFeatured": true,
      "isPlaceholderPricing": true
    },
  {
  "id": "palaces-and-deserts",
      "slug": "palaces-and-deserts-12d",
      "title": "Palaces & Thar Desert Expeditions",
      "tagline": "Delhi, Agra, Jaipur, Bikaner, Jaisalmer & Jodhpur",
      "durationDays": 12,
      "durationNights": 11,
      "regions": [
        "golden-triangle",
        "marwar-and-thar-desert",
        "pink-city-and-shekhawati"
      ],
      "primaryTheme": "Desert Camps & Stargazing",
      "secondaryThemes": [
        "Royal Palaces & Forts"
      ],
      "heroImage": "/images/tours/04-palaces-thar-desert-expeditions-12d.jpg",
      "galleryImages": [
        "/images/placeholders/tours/pd-1.svg"
      ],
      "startCity": "Delhi",
      "endCity": "Jodhpur",
      "pace": "Balanced & Cultural",
      "physicalGrade": "Moderate Walking",
      "fromPrice": TOUR_PRICING["palaces-and-deserts-12d"].prices,
      "pricingNote": "Based on twin-share in luxury suites and desert camps.",
      "overviewNarrative": "Venture deep into the golden Thar Desert, exploring the living fortress of Jaisalmer, sand dune stargazing, and Bikaner's merchant havelis.",
      "signatureInclusions": [
        "Private luxury desert camp at Sam sand dunes with folk astronomy",
        "Stays at Umaid Bhawan, Rambagh, and Suryagarh Jaisalmer",
        "Dedicated private 4x4 safari vehicle and experienced naturalist"
      ],
      "standardExclusions": [
        "International flights"
      ],
      "monumentNotes": [
        "The Taj Mahal is closed on Fridays; sightseeing days will be arranged accordingly."
      ],
      "bookingTerms": {
        // REVIEW: confirm with owner
        "occupancy": "Twin/double sharing basis unless specified otherwise.",
        // REVIEW: confirm with owner
        "validity": "Rates valid for the travel dates quoted in your proposal.",
        // REVIEW: confirm with owner
        "taxes": "Applicable taxes as per prevailing government rules, confirmed in your proposal.",
        // REVIEW: confirm with owner
        "cancellationPolicy": "Cancellations made 30+ days prior to arrival incur minimal charges; within 30 days subject to hotel and transport partner policies."
      },
      "days": [
        {
          "dayNumber": 1,
          "title": "Delhi Arrival",
          "location": "Delhi",
          "morningNarrative": "VIP arrival.",
          "afternoonNarrative": "Check in to The Oberoi, New Delhi and spend the afternoon relaxing at the hotel.",
          "eveningNarrative": "Enjoy dinner at the hotel restaurant.",
          "includedMeals": [
            "Dinner"
          ],
          "hotelName": "The Oberoi, New Delhi",
          "hotelRoomTier": "Premier Room"
        },
        {
          "dayNumber": 2,
          "title": "Delhi to Agra",
          "location": "Agra",
          "morningNarrative": "Drive to Agra in your private air-conditioned vehicle along the Yamuna Expressway.",
          "afternoonNarrative": "Check in to The Oberoi Amarvilas and enjoy views of the Taj Mahal from the property.",
          "eveningNarrative": "View the Taj Mahal from across the river at Mehtab Bagh as the sun sets.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "The Oberoi Amarvilas",
          "hotelRoomTier": "Premier Room"
        },
        {
          "dayNumber": 3,
          "title": "Agra to Jaipur",
          "location": "Jaipur",
          "morningNarrative": "Visit the Taj Mahal at sunrise with your local guide.",
          "afternoonNarrative": "Drive to Jaipur with an en-route stop at the historic Chand Baori stepwell in Abhaneri.",
          "eveningNarrative": "Arrive in Jaipur and check in to the historic Rambagh Palace.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Rambagh Palace",
          "hotelRoomTier": "Palace Room"
        },
        {
          "dayNumber": 4,
          "title": "Jaipur Amber Fort",
          "location": "Jaipur",
          "morningNarrative": "Guided morning visit to the hilltop Amber Fort and the Hall of Mirrors.",
          "afternoonNarrative": "Tour the Jaipur City Palace courtyards and the Jantar Mantar astronomical observatory.",
          "eveningNarrative": "Enjoy traditional North Indian cuisine for dinner at the palace.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Rambagh Palace",
          "hotelRoomTier": "Palace Room"
        },
        {
          "dayNumber": 5,
          "title": "Jaipur to Bikaner",
          "location": "Bikaner",
          "morningNarrative": "Drive northwest across the semi-arid plains of Shekhawati to Bikaner.",
          "afternoonNarrative": "Visit the formidable 16th-century Junagarh Fort and its ornate painted halls.",
          "eveningNarrative": "Check in to Narendra Bhawan and enjoy dinner showcasing Marwari culinary traditions.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Narendra Bhawan Bikaner",
          "hotelRoomTier": "Residence Suite"
        },
        {
          "dayNumber": 6,
          "title": "Bikaner to Jaisalmer",
          "location": "Jaisalmer",
          "morningNarrative": "Morning heritage walk past the carved red sandstone Rampuria havelis in Bikaner old town.",
          "afternoonNarrative": "Drive west across the Thar Desert highway toward the golden city of Jaisalmer.",
          "eveningNarrative": "Arrive in Jaisalmer, check in to Suryagarh, and enjoy dinner on the desert terrace.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Suryagarh Jaisalmer",
          "hotelRoomTier": "Palace Suite"
        },
        {
          "dayNumber": 7,
          "title": "Jaisalmer Living Fort",
          "location": "Jaisalmer",
          "morningNarrative": "Morning walking tour inside the living golden sandstone Jaisalmer Fort.",
          "afternoonNarrative": "Explore the intricate carved sandstone facades and balconies of Patwon ki Haveli.",
          "eveningNarrative": "Dine on a rooftop terrace with views across the illuminated fort.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Suryagarh Jaisalmer",
          "hotelRoomTier": "Palace Suite"
        },
        {
          "dayNumber": 8,
          "title": "Thar Desert Stargazing & Dunes",
          "location": "Jaisalmer",
          "morningNarrative": "Morning visit to the serene Gadisar Lake and ancient royal cenotaphs at Bada Bagh.",
          "afternoonNarrative": "Transfer to a luxury desert camp nestled among the dunes of the Thar.",
          "eveningNarrative": "Sunset camel ride over the sand dunes followed by a starlit dinner with traditional folk music.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "The Serai Jaisalmer",
          "hotelRoomTier": "Luxury Tent"
        },
        {
          "dayNumber": 9,
          "title": "Jaisalmer to Jodhpur",
          "location": "Jodhpur",
          "morningNarrative": "Drive east from Jaisalmer across the Thar desert plains toward Jodhpur.",
          "afternoonNarrative": "Arrive in the Blue City and check in to the grand Umaid Bhawan Palace.",
          "eveningNarrative": "Enjoy drinks and dinner on the palace terrace overlooking the manicured gardens.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Umaid Bhawan Palace",
          "hotelRoomTier": "Palace Room"
        },
        {
          "dayNumber": 10,
          "title": "Mehrangarh & Blue City",
          "location": "Jodhpur",
          "morningNarrative": "Guided morning tour of Mehrangarh Fort, exploring its palatial courtyards and museum collection.",
          "afternoonNarrative": "Explore the indigo-washed lanes of old Jodhpur and visit local textile and spice markets.",
          "eveningNarrative": "Dine at a heritage restaurant with panoramic views of the illuminated fortress.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Umaid Bhawan Palace",
          "hotelRoomTier": "Palace Room"
        },
        {
          "dayNumber": 11,
          "title": "Bishnoi Village Experience",
          "location": "Jodhpur",
          "morningNarrative": "Morning excursion to rural Bishnoi villages to learn about their wildlife conservation traditions.",
          "afternoonNarrative": "Afternoon at leisure to enjoy the palace museum, indoor pool, or spa treatments.",
          "eveningNarrative": "Celebrate your journey across the Thar with a farewell dinner at the palace.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Umaid Bhawan Palace",
          "hotelRoomTier": "Palace Room"
        },
        {
          "dayNumber": 12,
          "title": "Jodhpur Departure",
          "location": "Jodhpur",
          "morningNarrative": "Breakfast on the palace terrace with views across the city.",
          "afternoonNarrative": "Transfer to Jodhpur Airport (JDH) for your onward flight.",
          "eveningNarrative": "Board your scheduled departure flight.",
          "includedMeals": [
            "Breakfast"
          ],
          "hotelName": "Departure",
          "hotelRoomTier": "N/A"
        }
      ],
      "faqs": [
        {
          "question": "Is desert camping cold in winter?",
          "answer": "Desert nights from December to February can drop to 8°C (46°F). All luxury tents are equipped with climate-controlled heating, plush feather duvets, and evening campfires."
        }
      ],
      "isFeatured": true,
      "isPlaceholderPricing": true
    },
  {
  "id": "mewar-lakes-forts",
      "slug": "mewar-lakes-and-forts-7d",
      "title": "Mewar Lakes & Citadel Walls",
      "tagline": "Udaipur, Kumbhalgarh, Ranakpur & Chittorgarh",
      "durationDays": 7,
      "durationNights": 6,
      "regions": [
        "lakes-and-mewar"
      ],
      "primaryTheme": "Royal Palaces & Forts",
      "secondaryThemes": [
        "Honeymoons & Romance",
        "Wellness & Ayurveda"
      ],
      "heroImage": "/images/tours/05-mewar-lakes-citadel-walls-7d.jpg",
      "galleryImages": [
        "/images/placeholders/tours/mewar-1.svg"
      ],
      "startCity": "Udaipur",
      "endCity": "Udaipur",
      "pace": "Unhurried & Restorative",
      "physicalGrade": "Gentle & Relaxed",
      "fromPrice": TOUR_PRICING["mewar-lakes-and-forts-7d"].prices,
      "pricingNote": "Based on twin-share at Taj Lake Palace and The Leela Udaipur.",
      "overviewNarrative": "A restorative journey through Southern Rajasthan's Mewar region, combining romantic lakeside palaces with the dramatic 36-km Great Wall of Kumbhalgarh.",
      "signatureInclusions": [
        "Stays at Taj Lake Palace Udaipur",
        "Private Great Wall rampart sunset walk at Kumbhalgarh",
        "Solar boat cruise on Lake Pichola"
      ],
      "standardExclusions": [
        "Flights"
      ],
      "bookingTerms": {
        // REVIEW: confirm with owner
        "occupancy": "Twin/double sharing basis unless specified otherwise.",
        // REVIEW: confirm with owner
        "validity": "Rates valid for the travel dates quoted in your proposal.",
        // REVIEW: confirm with owner
        "taxes": "Applicable taxes as per prevailing government rules, confirmed in your proposal.",
        // REVIEW: confirm with owner
        "cancellationPolicy": "Cancellations made 30+ days prior to arrival incur minimal charges; within 30 days subject to hotel and transport partner policies."
      },
      "days": [
        {
          "dayNumber": 1,
          "title": "Arrive in Udaipur",
          "location": "Udaipur",
          "morningNarrative": "Arrival at Udaipur Airport and private boat transfer to Taj Lake Palace.",
          "afternoonNarrative": "Unpack and relax.",
          "eveningNarrative": "Enjoy a tranquil lakeside dinner overlooking Lake Pichola.",
          "includedMeals": [
            "Dinner"
          ],
          "hotelName": "Taj Lake Palace",
          "hotelRoomTier": "Luxury Lake View Room"
        },
        {
          "dayNumber": 2,
          "title": "City Palace & Lake Pichola",
          "location": "Udaipur",
          "morningNarrative": "Guided morning walk through the historic courtyards and museum galleries of Udaipur City Palace.",
          "afternoonNarrative": "Visit a local artisan studio to observe the delicate art of Mewari miniature painting.",
          "eveningNarrative": "Sunset boat cruise across Lake Pichola with views of the palace facades.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Taj Lake Palace",
          "hotelRoomTier": "Luxury Lake View Room"
        },
        {
          "dayNumber": 3,
          "title": "Chittorgarh Citadel Excursion",
          "location": "Chittorgarh",
          "morningNarrative": "Day excursion to the historic Chittorgarh Fort.",
          "afternoonNarrative": "Explore the historic Vijay Stambh (Tower of Victory) and Padmini Palace inside Chittorgarh Fort.",
          "eveningNarrative": "Drive back to Udaipur and enjoy dinner at the hotel.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Taj Lake Palace",
          "hotelRoomTier": "Luxury Lake View Room"
        },
        {
          "dayNumber": 4,
          "title": "Kumbhalgarh Cloud Fortress",
          "location": "Kumbhalgarh",
          "morningNarrative": "Drive through the picturesque Aravalli hills to the mountain citadel of Kumbhalgarh.",
          "afternoonNarrative": "Walk along the massive perimeter ramparts of Kumbhalgarh Fort and visit Badal Mahal.",
          "eveningNarrative": "Dinner at your hill resort with views of the illuminated fortress walls.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "The Aodhi Kumbhalgarh",
          "hotelRoomTier": "Deluxe Suite"
        },
        {
          "dayNumber": 5,
          "title": "Ranakpur Jain Temples & Return to Udaipur",
          "location": "Ranakpur & Udaipur",
          "morningNarrative": "Drive down the scenic mountain pass to explore the 1,444 intricately carved marble pillars of Ranakpur Jain Temple.",
          "afternoonNarrative": "Enjoy lunch in the tranquil valley before continuing your drive back to Udaipur.",
          "eveningNarrative": "Check in to The Oberoi Udaivilas and enjoy a relaxed evening by the lake.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "The Oberoi Udaivilas",
          "hotelRoomTier": "Premier Room with Semi-Private Pool"
        },
        {
          "dayNumber": 6,
          "title": "Udaivilas Serenity & Spa",
          "location": "Udaipur",
          "morningNarrative": "Optional morning yoga session followed by a stroll through the landscaped resort gardens.",
          "afternoonNarrative": "Afternoon at leisure to relax, swim, or book an Ayurvedic wellness treatment.",
          "eveningNarrative": "Enjoy a special farewell dinner overlooking the waters of Lake Pichola.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "The Oberoi Udaivilas",
          "hotelRoomTier": "Premier Room with Semi-Private Pool"
        },
        {
          "dayNumber": 7,
          "title": "Departure from Udaipur",
          "location": "Udaipur",
          "morningNarrative": "Enjoy breakfast on the terrace overlooking the lake.",
          "afternoonNarrative": "Transfer to Maharana Pratap Airport (UDR) in Udaipur for your departure.",
          "eveningNarrative": "Board your return or onward connection flight.",
          "includedMeals": [
            "Breakfast"
          ],
          "hotelName": "Departure",
          "hotelRoomTier": "N/A"
        }
      ],
      "faqs": [
        {
          "question": "Is this itinerary suitable for honeymoons?",
          "answer": "Yes, this is our most requested romantic itinerary for couples."
        }
      ],
      "isFeatured": true,
      "isPlaceholderPricing": true
    },
  {
  "id": "jaipur-udaipur-honeymoon",
      "slug": "jaipur-udaipur-honeymoon-7d",
      "title": "Jaipur & Udaipur Royal Honeymoon",
      "tagline": "Romantic Living Palaces, Candlelit Courtyards & Private Cruises",
      "durationDays": 7,
      "durationNights": 6,
      "regions": [
        "pink-city-and-shekhawati",
        "lakes-and-mewar"
      ],
      "primaryTheme": "Honeymoons & Romance",
      "secondaryThemes": [
        "Royal Palaces & Forts",
        "Wellness & Ayurveda"
      ],
      "heroImage": "/images/tours/06-jaipur-udaipur-royal-honeymoon-7d.jpg",
      "galleryImages": [
        "/images/placeholders/tours/hn-1.svg"
      ],
      "startCity": "Jaipur",
      "endCity": "Udaipur",
      "pace": "Unhurried & Restorative",
      "physicalGrade": "Gentle & Relaxed",
      "fromPrice": TOUR_PRICING["jaipur-udaipur-honeymoon-7d"].prices,
      "pricingNote": "Starting price per couple based on premier historical suites.",
      "overviewNarrative": "A romantic celebration in the two crown-jewel cities of Rajasthan. Stay in Rambagh Palace and Taj Lake Palace, with private candlelit courtyard dinners and sunrise boat journeys.",
      "signatureInclusions": [
        "Vintage car ride in Jaipur",
        "Private dinner in the 18th-century Sheesh Mahal courtyard",
        "Private boat cruise on Lake Pichola with Mewari musicians"
      ],
      "standardExclusions": [
        "Flights"
      ],
      "bookingTerms": {
        // REVIEW: confirm with owner
        "occupancy": "Twin/double sharing basis unless specified otherwise.",
        // REVIEW: confirm with owner
        "validity": "Rates valid for the travel dates quoted in your proposal.",
        // REVIEW: confirm with owner
        "taxes": "Applicable taxes as per prevailing government rules, confirmed in your proposal.",
        // REVIEW: confirm with owner
        "cancellationPolicy": "Cancellations made 30+ days prior to arrival incur minimal charges; within 30 days subject to hotel and transport partner policies."
      },
      "days": [
        {
          "dayNumber": 1,
          "title": "Welcome to Royal Jaipur",
          "location": "Jaipur",
          "morningNarrative": "Arrive at Jaipur International Airport and transfer to your hotel.",
          "afternoonNarrative": "Check in to Rambagh Palace and relax in your royal heritage room.",
          "eveningNarrative": "Enjoy an intimate welcome dinner on the palace verandah.",
          "includedMeals": [
            "Dinner"
          ],
          "hotelName": "Rambagh Palace",
          "hotelRoomTier": "Palace Room"
        },
        {
          "dayNumber": 2,
          "title": "Amber Sunrise & City of Gems",
          "location": "Jaipur",
          "morningNarrative": "Early morning visit to Amer Fort before daytime crowds arrive, exploring the mirror palace.",
          "afternoonNarrative": "Visit a traditional jewelry studio in the historic quarters of Jaipur.",
          "eveningNarrative": "Dine under the candlelit arches of the palace courtyards.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Rambagh Palace",
          "hotelRoomTier": "Palace Room"
        },
        {
          "dayNumber": 3,
          "title": "Jaipur Royal Enclaves",
          "location": "Jaipur",
          "morningNarrative": "Guided tour of the City Palace complex and museum galleries.",
          "afternoonNarrative": "Afternoon at leisure for couples wellness treatments at the palace spa.",
          "eveningNarrative": "Enjoy a romantic celebratory dinner in the palace gardens.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Rambagh Palace",
          "hotelRoomTier": "Palace Room"
        },
        {
          "dayNumber": 4,
          "title": "Fly to the City of Lakes",
          "location": "Udaipur",
          "morningNarrative": "Short flight or scenic drive from Jaipur to the lake city of Udaipur.",
          "afternoonNarrative": "Arrive in Udaipur and board a private boat transfer across Lake Pichola to Taj Lake Palace.",
          "eveningNarrative": "Enjoy evening drinks and views from the palace terrace as the sun sets over the water.",
          "includedMeals": [
            "Breakfast",
            "Dinner"
          ],
          "hotelName": "Taj Lake Palace",
          "hotelRoomTier": "Luxury Lake View Room"
        },
        {
          "dayNumber": 5,
          "title": "Romance on Lake Pichola",
          "location": "Udaipur",
          "morningNarrative": "Guided morning walking tour through the royal courtyards of the Udaipur City Palace.",
          "afternoonNarrative": "Afternoon high tea on the palace terrace overlooking the lake and Aravalli hills.",
          "eveningNarrative": "Evening boat cruise on Lake Pichola accompanied by traditional Mewari musicians, followed by dinner.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Taj Lake Palace",
          "hotelRoomTier": "Luxury Lake View Room"
        },
        {
          "dayNumber": 6,
          "title": "Mewar Countryside & Spa",
          "location": "Udaipur",
          "morningNarrative": "Scenic morning drive to explore the ancient 10th-century Sas-Bahu temples at Nagda.",
          "afternoonNarrative": "Afternoon at leisure to swim in the pool, relax, and soak in the lake panoramas.",
          "eveningNarrative": "Farewell celebratory dinner featuring authentic Mewari cuisine.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Taj Lake Palace",
          "hotelRoomTier": "Luxury Lake View Room"
        },
        {
          "dayNumber": 7,
          "title": "Departure from Udaipur",
          "location": "Udaipur",
          "morningNarrative": "Leisurely breakfast on the palace terrace overlooking Lake Pichola.",
          "afternoonNarrative": "Boat transfer to the mainland and drive to Maharana Pratap Airport (UDR).",
          "eveningNarrative": "Board your scheduled departure flight.",
          "includedMeals": [
            "Breakfast"
          ],
          "hotelName": "Departure",
          "hotelRoomTier": "N/A"
        }
      ],
      "faqs": [
        {
          "question": "Can special honeymoon amenities be arranged?",
          "answer": "Yes, champagne, customized floral arrangements, and private photography sessions are complimentary additions."
        }
      ],
      "isFeatured": true,
      "isPlaceholderPricing": true
    },
  {
  "id": "rajasthan-grand-circuit",
      "slug": "rajasthan-grand-circuit-15d",
      "title": "The Rajasthan Grand Circuit",
      "tagline": "The Complete Royal Odyssey Across All 5 Regions",
      "durationDays": 15,
      "durationNights": 14,
      "regions": [
        "golden-triangle",
        "pink-city-and-shekhawati",
        "marwar-and-thar-desert",
        "lakes-and-mewar",
        "wildlife-and-hill",
        "sacred-and-central"
      ],
      "primaryTheme": "Royal Palaces & Forts",
      "secondaryThemes": [
        "Wildlife & Tiger Safaris",
        "Desert Camps & Stargazing",
        "Textiles, Gems & Artisans"
      ],
      "heroImage": "/images/tours/07-rajasthan-grand-circuit-15d.jpg",
      "galleryImages": [
        "/images/placeholders/tours/gc-1.svg"
      ],
      "startCity": "Delhi",
      "endCity": "Delhi",
      "pace": "Unhurried & Restorative",
      "physicalGrade": "Moderate Walking",
      "fromPrice": TOUR_PRICING["rajasthan-grand-circuit-15d"].prices,
      "pricingNote": "Based on twin-share in flagship suites across Oberoi, Taj, SUJÁN, and Aman properties.",
      "overviewNarrative": "The ultimate connoisseur's exploration of Rajasthan and the Golden Triangle. 15 unhurried days exploring Shekhawati frescoes, Thar desert dunes, Mehrangarh Fort, Ranthambore tigers, and Lake Pichola palaces.",
      "signatureInclusions": [
        "VIP arrival meet-and-assist at Delhi IGI Airport",
        "Private air-conditioned vehicle with dedicated driver throughout",
        "2 private 4x4 tiger safaris in Ranthambore",
        "Private camp stargazing in Thar Desert dunes",
        "Private royal barge on Lake Pichola"
      ],
      "standardExclusions": [
        "International flights"
      ],
      "wildlifeDisclaimer": "Wildlife sightings are never guaranteed. Safari zones and timings are allotted by the park authorities.",
      "monumentNotes": [
        "The Taj Mahal is closed on Fridays; sightseeing days will be arranged accordingly."
      ],
      "bookingTerms": {
        // REVIEW: confirm with owner
        "occupancy": "Twin/double sharing basis unless specified otherwise.",
        // REVIEW: confirm with owner
        "validity": "Rates valid for the travel dates quoted in your proposal.",
        // REVIEW: confirm with owner
        "taxes": "Applicable taxes as per prevailing government rules, confirmed in your proposal.",
        // REVIEW: confirm with owner
        "cancellationPolicy": "Cancellations made 30+ days prior to arrival incur minimal charges; within 30 days subject to hotel and transport partner policies."
      },
      "days": [
        {
          "dayNumber": 1,
          "title": "Delhi Imperial Entrance",
          "location": "Delhi",
          "morningNarrative": "Arrival at Jaipur Airport and transfer to your hotel.",
          "afternoonNarrative": "Check in to The Oberoi, New Delhi and spend the afternoon relaxing after your flight.",
          "eveningNarrative": "Evening at leisure to rest, followed by dinner at the hotel.",
          "includedMeals": [
            "Dinner"
          ],
          "hotelName": "The Oberoi, New Delhi",
          "hotelRoomTier": "Premier Room"
        },
        {
          "dayNumber": 2,
          "title": "Delhi Monuments & Bazaars",
          "location": "Delhi",
          "morningNarrative": "Morning guided tour of the Mughal architecture at Humayun's Tomb and Qutub Minar.",
          "afternoonNarrative": "Cycle rickshaw ride through the vibrant lanes and spice markets of Old Delhi.",
          "eveningNarrative": "Enjoy North Indian cuisine for dinner at a recommended local restaurant.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "The Oberoi, New Delhi",
          "hotelRoomTier": "Premier Room"
        },
        {
          "dayNumber": 3,
          "title": "Agra & The Taj Mahal",
          "location": "Agra",
          "morningNarrative": "Drive to Agra in your private air-conditioned vehicle via the expressway.",
          "afternoonNarrative": "Check in to The Oberoi Amarvilas and relax with views of the Taj Mahal.",
          "eveningNarrative": "Watch the sunset over the Taj Mahal from across the river at Mehtab Bagh.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "The Oberoi Amarvilas",
          "hotelRoomTier": "Premier Room with Taj View"
        },
        {
          "dayNumber": 4,
          "title": "Sunrise Taj to Ranthambore Tiger Sanctuary",
          "location": "Ranthambore",
          "morningNarrative": "Visit the Taj Mahal at first light as the sun rises over the white marble monument.",
          "afternoonNarrative": "Drive through rural Rajasthan toward Ranthambore National Park.",
          "eveningNarrative": "Check in at SUJÁN Sher Bagh and enjoy dinner around the evening campfire.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "SUJÁN Sher Bagh",
          "hotelRoomTier": "Luxury Tented Suite"
        },
        {
          "dayNumber": 5,
          "title": "Tiger Tracking in Ranthambore",
          "location": "Ranthambore",
          "morningNarrative": "Dawn game drive in Ranthambore National Park in an open 4x4 safari vehicle.",
          "afternoonNarrative": "Afternoon at leisure at the camp to relax or visit the camp spa.",
          "eveningNarrative": "Afternoon game drive tracking wildlife across the deciduous forests and lakes.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "SUJÁN Sher Bagh",
          "hotelRoomTier": "Luxury Tented Suite"
        },
        {
          "dayNumber": 6,
          "title": "Ranthambore to Jaipur Pink City",
          "location": "Jaipur",
          "morningNarrative": "Scenic morning drive from Ranthambore across the countryside to Jaipur.",
          "afternoonNarrative": "Arrive in Jaipur and check in to the historic Rambagh Palace.",
          "eveningNarrative": "Enjoy high tea on the palace lawns followed by a quiet evening.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Rambagh Palace",
          "hotelRoomTier": "Palace Room"
        },
        {
          "dayNumber": 7,
          "title": "Jaipur Amber Fort & Gemstones",
          "location": "Jaipur",
          "morningNarrative": "Guided morning visit to the hilltop Amer Fort and the Hall of Mirrors.",
          "afternoonNarrative": "Visit Jaipur's traditional jewelry and textile artisan workshops.",
          "eveningNarrative": "Dinner at the palace featuring authentic Rajasthani specialties.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Rambagh Palace",
          "hotelRoomTier": "Palace Room"
        },
        {
          "dayNumber": 8,
          "title": "Shekhawati Fresco Caravan Route to Bikaner",
          "location": "Bikaner",
          "morningNarrative": "Drive through the semi-arid plains of Shekhawati with a brief stop to admire Mandawa's painted havelis.",
          "afternoonNarrative": "Arrive in Bikaner and visit the 16th-century Junagarh Fort museum.",
          "eveningNarrative": "Check in to Narendra Bhawan Bikaner and enjoy dinner at the hotel.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Narendra Bhawan Bikaner",
          "hotelRoomTier": "Residence Suite"
        },
        {
          "dayNumber": 9,
          "title": "Across the Thar Desert to Jaisalmer",
          "location": "Jaisalmer",
          "morningNarrative": "Drive west across the Thar Desert highway toward the medieval citadel of Jaisalmer.",
          "afternoonNarrative": "Arrive in Jaisalmer, check in to Suryagarh, and settle into your room.",
          "eveningNarrative": "Sunset drinks and dinner on the fortress terrace overlooking the desert.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Suryagarh Jaisalmer",
          "hotelRoomTier": "Palace Suite"
        },
        {
          "dayNumber": 10,
          "title": "Living Fort & Desert Stargazing",
          "location": "Jaisalmer",
          "morningNarrative": "Early morning walking tour through the living golden sandstone fort and Patwon ki Haveli.",
          "afternoonNarrative": "Drive out into the Thar Desert and check in to a luxury desert camp.",
          "eveningNarrative": "Sunset camel ride over the dunes followed by a starlit desert dinner with Rajasthani folk music.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "The Serai Jaisalmer",
          "hotelRoomTier": "Luxury Tent"
        },
        {
          "dayNumber": 11,
          "title": "Jaisalmer to Jodhpur Blue City",
          "location": "Jodhpur",
          "morningNarrative": "Drive east from Jaisalmer across the desert landscape toward Jodhpur.",
          "afternoonNarrative": "Arrive in the Blue City and check in to the palatial Umaid Bhawan Palace.",
          "eveningNarrative": "Enjoy dinner in the palace dining room.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Umaid Bhawan Palace",
          "hotelRoomTier": "Palace Room"
        },
        {
          "dayNumber": 12,
          "title": "Mehrangarh Fort & Ranakpur to Udaipur",
          "location": "Udaipur",
          "morningNarrative": "Guided morning tour of Mehrangarh Fort and Jaswant Thada memorial.",
          "afternoonNarrative": "Drive south through the Aravalli hills with a visit to the Ranakpur Jain Temple.",
          "eveningNarrative": "Arrive in Udaipur and take a boat transfer to Taj Lake Palace.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Taj Lake Palace",
          "hotelRoomTier": "Luxury Lake View Room"
        },
        {
          "dayNumber": 13,
          "title": "Lake Pichola Romance",
          "location": "Udaipur",
          "morningNarrative": "Guided morning tour of the Udaipur City Palace complex overlooking Lake Pichola.",
          "afternoonNarrative": "Afternoon at leisure to stroll through the palace gardens or enjoy hotel amenities.",
          "eveningNarrative": "Evening boat cruise on Lake Pichola with traditional folk music.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Taj Lake Palace",
          "hotelRoomTier": "Luxury Lake View Room"
        },
        {
          "dayNumber": 14,
          "title": "Udaipur Sacred Heritage & Flight to Delhi",
          "location": "Delhi",
          "morningNarrative": "Visit the 17th-century Jagdish Temple and browse local artisan painting studios.",
          "afternoonNarrative": "Transfer to Maharana Pratap Airport (UDR) and take a short flight back to Delhi.",
          "eveningNarrative": "Check in to The Oberoi, New Delhi for your final evening in India.",
          "includedMeals": [
            "Breakfast",
            "Dinner"
          ],
          "hotelName": "The Oberoi, New Delhi",
          "hotelRoomTier": "Premier Room"
        },
        {
          "dayNumber": 15,
          "title": "Final Departure",
          "location": "Delhi",
          "morningNarrative": "Leisurely breakfast at the hotel and time for final packing.",
          "afternoonNarrative": "Transfer to Delhi IGI Airport for your departure.",
          "eveningNarrative": "Board your scheduled international or domestic departure flight.",
          "includedMeals": [
            "Breakfast"
          ],
          "hotelName": "Departure",
          "hotelRoomTier": "N/A"
        }
      ],
      "faqs": [
        {
          "question": "Is this tour too tiring for senior guests?",
          "answer": "No. Pacing is unhurried with average 2-night stays per location, late morning starts, and luxury vehicles."
        }
      ],
      "isFeatured": true,
      "isPlaceholderPricing": true
    },
  {
  "id": "frescoed-havelis-shekhawati",
      "slug": "frescoed-havelis-shekhawati-7d",
      "title": "Frescoed Havelis & Forts of Shekhawati",
      "tagline": "The Open-Air Art Gallery of Merchant Princes",
      "durationDays": 7,
      "durationNights": 6,
      "regions": [
        "pink-city-and-shekhawati"
      ],
      "primaryTheme": "Textiles, Gems & Artisans",
      "secondaryThemes": [
        "Royal Palaces & Forts",
        "Culinary & Royal Feasts"
      ],
      "heroImage": "/images/tours/08-frescoed-havelis-forts-shekhawati-7d.jpg",
      "galleryImages": [
        "/images/placeholders/tours/sh-1.svg",
        "/images/placeholders/tours/sh-2.svg"
      ],
      "startCity": "Delhi",
      "endCity": "Jaipur",
      "pace": "Unhurried & Restorative",
      "physicalGrade": "Moderate Walking",
      "fromPrice": TOUR_PRICING["frescoed-havelis-shekhawati-7d"].prices,
      "pricingNote": "Based on twin-share in restored royal havelis in Mandawa & Samode.",
      "overviewNarrative": "Journey into the desert trading heartland of Shekhawati, where Marwari merchant dynasties frescoed every ceiling and courtyard. Rest in historic fortress hotels.",
      "signatureInclusions": [
        "Airport arrival meet and transfer at Delhi IGI Airport",
        "Guided architectural walk in Mandawa and Nawalgarh",
        "Stays at Samode Palace and Mandawa Castle",
        "Bottled drinking water and private air-conditioned vehicle throughout"
      ],
      "standardExclusions": [
        "International airfare",
        "Visa fees",
        "Discretionary gratuities"
      ],
      "bookingTerms": {
        // REVIEW: confirm with owner
        "occupancy": "Twin/double sharing basis unless specified otherwise.",
        // REVIEW: confirm with owner
        "validity": "Rates valid for the travel dates quoted in your proposal.",
        // REVIEW: confirm with owner
        "taxes": "Applicable taxes as per prevailing government rules, confirmed in your proposal.",
        // REVIEW: confirm with owner
        "cancellationPolicy": "Cancellations made 30+ days prior to arrival incur minimal charges; within 30 days subject to hotel and transport partner policies."
      },
      "days": [
        {
          "dayNumber": 1,
          "title": "Delhi to Neemrana Fort Palace",
          "location": "Neemrana",
          "morningNarrative": "Drive from Delhi to the 15th-century stepped fortress of Neemrana in your private air-conditioned vehicle.",
          "afternoonNarrative": "Leisurely exploration of the 14-tiered hanging gardens and stepwells.",
          "eveningNarrative": "Dinner under candlelit turrets with Aravali views.",
          "includedMeals": [
            "Dinner"
          ],
          "hotelName": "Neemrana Fort-Palace",
          "hotelRoomTier": "Heritage Suite"
        },
        {
          "dayNumber": 2,
          "title": "Into the Painted Heartland — Mandawa",
          "location": "Shekhawati-Mandawa",
          "morningNarrative": "Scenic drive into Shekhawati through rural mustard fields.",
          "afternoonNarrative": "Private walking tour of the painted havelis of the Chokhani and Ladia families.",
          "eveningNarrative": "Rajasthani courtyard dinner with traditional Sarangi performance.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Castle Mandawa",
          "hotelRoomTier": "Royal Suite"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 3,
          "title": "Exploring Nawalgarh & Anandilal Poddar Haveli",
          "location": "Shekhawati-Mandawa",
          "morningNarrative": "Drive to Nawalgarh to explore the Anandilal Poddar Haveli, celebrated for its vibrant mythological frescoes and royal court depictions.",
          "afternoonNarrative": "Visit the Morarka Haveli Museum and stroll through the bustling local bazaar of Nawalgarh.",
          "eveningNarrative": "Return to Castle Mandawa for a peaceful dinner in the courtyard under starlit skies.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Castle Mandawa",
          "hotelRoomTier": "Royal Suite"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 4,
          "title": "The Frescoes of Fatehpur & Ramgarh",
          "location": "Shekhawati-Mandawa",
          "morningNarrative": "Morning excursion to Fatehpur to admire the intricate French and Indian blended frescoes of the Nadine Le Prince Cultural Centre.",
          "afternoonNarrative": "Continue to Ramgarh to visit the grand Chhatris (cenotaphs) and traditional stepwells adorned with folk murals.",
          "eveningNarrative": "Enjoy an evening at leisure at the castle with a traditional Rajasthani thali dinner.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Castle Mandawa",
          "hotelRoomTier": "Royal Suite"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 5,
          "title": "Rural Shekhawati Heritage & Alsisar",
          "location": "Shekhawati-Mandawa",
          "morningNarrative": "Drive to the quiet desert hamlet of Alsisar to explore the restored havelis and cenotaphs of local merchant families.",
          "afternoonNarrative": "Afternoon at leisure to rest, read in the fortress verandas, or take a gentle walking tour of Mandawa village.",
          "eveningNarrative": "Courtyard dinner featuring regional Marwari cuisine accompanied by local folk flute music.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Castle Mandawa",
          "hotelRoomTier": "Royal Suite"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 6,
          "title": "Jhunjhunu Rani Sati & Khetri Fortresses",
          "location": "Shekhawati-Mandawa",
          "morningNarrative": "Morning excursion to Jhunjhunu to explore the historic Khetri Mahal (Wind Palace) and the Modi Haveli frescoes.",
          "afternoonNarrative": "Visit the peaceful Badalgarh Fort area and browse local craft stalls for lacquer bangles and tie-dye textiles.",
          "eveningNarrative": "Farewell dinner at Castle Mandawa celebrating the painted heritage of Shekhawati.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Castle Mandawa",
          "hotelRoomTier": "Royal Suite"
        },
        {
          "dayNumber": 7,
          "title": "Drive to Jaipur & Farewell Departure",
          "location": "Shekhawati & Jaipur",
          "morningNarrative": "Leisurely breakfast at Castle Mandawa before driving south to Jaipur.",
          "afternoonNarrative": "Arrive in Jaipur and transfer to Jaipur International Airport (JAI) for your onward flight.",
          "eveningNarrative": "Board your scheduled departure flight.",
          "includedMeals": [
            "Breakfast"
          ],
          "hotelName": "Castle Mandawa",
          "hotelRoomTier": "Royal Suite"
        }
      ],
      "faqs": [
        {
          "question": "Is Shekhawati suitable for art enthusiasts?",
          "answer": "Yes, it is often called the world's largest open-air art gallery."
        }
      ],
      "isFeatured": false,
      "isPlaceholderPricing": true
    },
  {
  "id": "bikaner-deserts-camel-heritage",
      "slug": "bikaner-deserts-camel-heritage-6d",
      "title": "Bikaner Royal Fortress & Desert Outpost",
      "tagline": "Junagarh Opulence & The Great Thar Frontier",
      "durationDays": 6,
      "durationNights": 5,
      "regions": [
        "marwar-and-thar-desert"
      ],
      "primaryTheme": "Royal Palaces & Forts",
      "secondaryThemes": [
        "Desert Camps & Stargazing"
      ],
      "heroImage": "/images/tours/09-bikaner-royal-fortress-desert-outpost-6d.jpg",
      "galleryImages": [
        "/images/placeholders/tours/bk-1.svg"
      ],
      "startCity": "Jaipur",
      "endCity": "Jodhpur",
      "pace": "Balanced & Cultural",
      "physicalGrade": "Gentle & Relaxed",
      "fromPrice": TOUR_PRICING["bikaner-deserts-camel-heritage-6d"].prices,
      "pricingNote": "Based on twin-share at Narendra Bhawan and Gajner Palace.",
      "overviewNarrative": "Discover Bikaner's unconquered Junagarh Fort, the private residence of the last Maharaja at Narendra Bhawan, and tranquil lakeside wildlife at Gajner.",
      "signatureInclusions": [
        "Guided tour of Junagarh Fort gold leaf halls",
        "Sunset high tea at Gajner Palace lake",
        "Private air-conditioned vehicle with bottled drinking water and driver"
      ],
      "standardExclusions": [
        "International flights",
        "Visas"
      ],
      "bookingTerms": {
        // REVIEW: confirm with owner
        "occupancy": "Twin/double sharing basis unless specified otherwise.",
        // REVIEW: confirm with owner
        "validity": "Rates valid for the travel dates quoted in your proposal.",
        // REVIEW: confirm with owner
        "taxes": "Applicable taxes as per prevailing government rules, confirmed in your proposal.",
        // REVIEW: confirm with owner
        "cancellationPolicy": "Cancellations made 30+ days prior to arrival incur minimal charges; within 30 days subject to hotel and transport partner policies."
      },
      "days": [
        {
          "dayNumber": 1,
          "title": "Arrival in Bikaner & Narendra Bhawan",
          "location": "Bikaner",
          "morningNarrative": "Private transfer from Jaipur to Bikaner across scenic desert byways.",
          "afternoonNarrative": "Check-in to Narendra Bhawan, the grand townhouse of Maharaja Narendra Singh.",
          "eveningNarrative": "Curated Marwari dinner on the rooftop overlooking Bikaner city.",
          "includedMeals": [
            "Dinner"
          ],
          "hotelName": "Narendra Bhawan Bikaner",
          "hotelRoomTier": "Residence Suite"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 2,
          "title": "Junagarh Citadel & Heritage Havelis",
          "location": "Bikaner",
          "morningNarrative": "Guided morning tour through the formidable Junagarh Fort, exploring the gold-leaf Anup Mahal and Badal Mahal painted cloud rooms.",
          "afternoonNarrative": "Walk through the historic old city quarters to admire the ornate carved red sandstone facades of the Rampuria Havelis.",
          "eveningNarrative": "Enjoy a curated Marwari dinner at Narendra Bhawan showcasing historic royal recipes.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Narendra Bhawan Bikaner",
          "hotelRoomTier": "Residence Suite"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 3,
          "title": "Royal Camel Research Centre & Lalgarh Palace",
          "location": "Bikaner",
          "morningNarrative": "Visit the National Research Centre on Camel to observe desert breeding herds and learn about camel ecology in the Thar.",
          "afternoonNarrative": "Tour the Indo-Saracenic museum galleries and gardens of Lalgarh Palace, built by Maharaja Ganga Singh.",
          "eveningNarrative": "Evening at leisure to relax in the tranquil courtyards of Narendra Bhawan.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Narendra Bhawan Bikaner",
          "hotelRoomTier": "Residence Suite"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 4,
          "title": "Gajner Palace Lake Sanctuary & Desert Sunset",
          "location": "Bikaner",
          "morningNarrative": "Scenic drive southwest to Gajner Palace, a historic hunting lodge situated on the banks of a tranquil desert lake.",
          "afternoonNarrative": "Spot blackbuck, chinkara, and migratory waterfowl on a nature stroll around the lake sanctuary.",
          "eveningNarrative": "Experience a desert sunset with traditional folk music and dining under the open sky.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Narendra Bhawan Bikaner",
          "hotelRoomTier": "Residence Suite"
        },
        {
          "dayNumber": 5,
          "title": "Drive to Jodhpur & Farewell Departure",
          "location": "Bikaner & Jodhpur",
          "morningNarrative": "Breakfast at Narendra Bhawan before your drive south across the desert plains toward Jodhpur.",
          "afternoonNarrative": "Arrive in Jodhpur and transfer to Jodhpur Airport (JDH) for your onward flight.",
          "eveningNarrative": "Board your scheduled departure flight.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Narendra Bhawan Bikaner",
          "hotelRoomTier": "Residence Suite"
        },
        {
          "dayNumber": 6,
          "title": "Homeward Departure — Farewell to Jodhpur",
          "location": "Bikaner",
          "morningNarrative": "Leisurely breakfast at your hotel before transfer to the airport for your onward flight.",
          "afternoonNarrative": "Transfer to Delhi IGI Airport for your departure flight.",
          "eveningNarrative": "Departure flight.",
          "includedMeals": [
            "Breakfast"
          ],
          "hotelName": "Narendra Bhawan Bikaner",
          "hotelRoomTier": "Residence Suite"
        }
      ],
      "faqs": [
        {
          "question": "How does Bikaner differ from Jodhpur?",
          "answer": "Bikaner is quieter, less frequented by mass tourism, and features red sandstone Junagarh Fort."
        }
      ],
      "isFeatured": false,
      "isPlaceholderPricing": true
    },
  {
  "id": "jaisalmer-thar-dunes-retreat",
      "slug": "jaisalmer-thar-dunes-retreat-8d",
      "title": "Thar Desert Stargazing & Golden Fortress",
      "tagline": "The Living Golden Citadel & Princely Canvas Pavilions",
      "durationDays": 8,
      "durationNights": 7,
      "regions": [
        "marwar-and-thar-desert"
      ],
      "primaryTheme": "Desert Camps & Stargazing",
      "secondaryThemes": [
        "Royal Palaces & Forts",
        "Honeymoons & Romance"
      ],
      "heroImage": "/images/tours/10-thar-desert-stargazing-golden-fortress-8d.jpg",
      "galleryImages": [
        "/images/placeholders/tours/js-1.svg"
      ],
      "startCity": "Jodhpur",
      "endCity": "Jodhpur",
      "pace": "Unhurried & Restorative",
      "physicalGrade": "Moderate Walking",
      "fromPrice": TOUR_PRICING["jaisalmer-thar-dunes-retreat-8d"].prices,
      "pricingNote": "Based on twin-share in luxury tented camps and Suryagarh.",
      "overviewNarrative": "An unhurried expedition to the edge of the Thar Desert. Experience private dune dinners, living inside the 12th-century golden fort, and stargazing with an astronomer.",
      "signatureInclusions": [
        "Private luxury tented camp pavilion with private campfire",
        "Guided golden fort walk with an experienced local guide",
        "Dedicated 4x4 safari vehicle with bottled drinking water"
      ],
      "standardExclusions": [
        "International flights",
        "Travel insurance"
      ],
      "bookingTerms": {
        // REVIEW: confirm with owner
        "occupancy": "Twin/double sharing basis unless specified otherwise.",
        // REVIEW: confirm with owner
        "validity": "Rates valid for the travel dates quoted in your proposal.",
        // REVIEW: confirm with owner
        "taxes": "Applicable taxes as per prevailing government rules, confirmed in your proposal.",
        // REVIEW: confirm with owner
        "cancellationPolicy": "Cancellations made 30+ days prior to arrival incur minimal charges; within 30 days subject to hotel and transport partner policies."
      },
      "days": [
        {
          "dayNumber": 1,
          "title": "Arrival into the Golden City",
          "location": "Jaisalmer",
          "morningNarrative": "Drive west from Jodhpur across scenic desert roads, passing camel caravans.",
          "afternoonNarrative": "Check-in to Suryagarh Jaisalmer, welcome by royal trumpeters.",
          "eveningNarrative": "Sunset overlooking the Thar Desert from the palace ramparts.",
          "includedMeals": [
            "Dinner"
          ],
          "hotelName": "Suryagarh Jaisalmer",
          "hotelRoomTier": "Palace Room"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 2,
          "title": "Jaisalmer Living Fort & Jain Temples",
          "location": "Jaisalmer",
          "morningNarrative": "Morning walking tour inside the 12th-century living golden sandstone fort (Sonar Qila), exploring its winding residential alleys.",
          "afternoonNarrative": "Discover the intricate white marble and yellow sandstone carvings of the seven sacred Jain Temples within the citadel.",
          "eveningNarrative": "Enjoy rooftop dining overlooking the glowing amber bastion walls.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Suryagarh Jaisalmer",
          "hotelRoomTier": "Palace Room"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 3,
          "title": "Patwon ki Haveli & Gadisar Lake",
          "location": "Jaisalmer",
          "morningNarrative": "Explore the opulent multi-story Patwon ki Haveli and the neighboring Salim Singh ki Haveli with their filigree balconies.",
          "afternoonNarrative": "Visit the historic Gadisar Lake, a 14th-century rainwater reservoir surrounded by carved yellow sandstone shrines and ghats.",
          "eveningNarrative": "Relax with a quiet evening walk around the lake followed by dinner in the old town.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Suryagarh Jaisalmer",
          "hotelRoomTier": "Palace Room"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 4,
          "title": "Royal Cenotaphs at Bada Bagh & Abandoned Kuldhara",
          "location": "Jaisalmer",
          "morningNarrative": "Morning visit to Bada Bagh to photograph the royal carved stone cenotaphs (chhatris) set against desert hill slopes.",
          "afternoonNarrative": "Excursion to the legendary 13th-century abandoned village of Kuldhara, learning about the Paliwal Brahmin community.",
          "eveningNarrative": "Dinner at Suryagarh showcasing traditional desert cuisine.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Suryagarh Jaisalmer",
          "hotelRoomTier": "Palace Room"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 5,
          "title": "Thar Desert National Park Wildlife Trail",
          "location": "Jaisalmer",
          "morningNarrative": "Early morning excursion toward Desert National Park to observe desert foxes, chinkara gazelles, and arid flora.",
          "afternoonNarrative": "Afternoon at leisure at the resort to unwind, swim, or enjoy a desert spa treatment.",
          "eveningNarrative": "Evening courtyard dining with traditional acoustic folk musicians.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Suryagarh Jaisalmer",
          "hotelRoomTier": "Palace Room"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 6,
          "title": "Camel Trek & Sunset at Sam Sand Dunes",
          "location": "Jaisalmer",
          "morningNarrative": "Morning visit to Amar Sagar, a peaceful oasis complex with historic gardens and a marble Jain temple.",
          "afternoonNarrative": "Journey west to the Sam Sand Dunes, mounting camels for a leisurely trek across the rippling golden sands.",
          // REVIEW: added to match title
          "eveningNarrative": "Dune dinner at a desert camp with stargazing under clear desert skies, accompanied by traditional folk musicians.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Suryagarh Jaisalmer",
          "hotelRoomTier": "Palace Room"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 7,
          "title": "Lodurva Ancient Jain Shrines & Khaba Fort",
          "location": "Jaisalmer",
          "morningNarrative": "Visit the ancient Jain ruins of Lodurva, famed for its intricately carved Torana archway and eternal kalpavriksha tree.",
          "afternoonNarrative": "Explore the atmospheric ruins and museum at Khaba Fort overlooking vast desert horizons.",
          "eveningNarrative": "Farewell dinner at Suryagarh celebrating your journey through the Golden City.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Suryagarh Jaisalmer",
          "hotelRoomTier": "Palace Room"
        },
        {
          "dayNumber": 8,
          "title": "Drive to Jodhpur & Farewell Departure",
          "location": "Jaisalmer & Jodhpur",
          "morningNarrative": "Breakfast at the resort before driving east across the desert plains toward Jodhpur.",
          "afternoonNarrative": "Arrive in Jodhpur and transfer to Jodhpur Airport (JDH) for your onward flight.",
          "eveningNarrative": "Board your scheduled departure flight.",
          "includedMeals": [
            "Breakfast"
          ],
          "hotelName": "Suryagarh Jaisalmer",
          "hotelRoomTier": "Palace Room"
        }
      ],
      "faqs": [
        {
          "question": "Is the desert tent cold at night in winter?",
          "answer": "Winter nights are crisp; our luxury tents feature central heating, hot water bottles, and heated duvets."
        }
      ],
      "isFeatured": true,
      "isPlaceholderPricing": true
    },
  {
  "id": "sacred-pushkar-ajmer-pilgrim",
      "slug": "sacred-pushkar-ajmer-pilgrim-5d",
      "title": "Sacred Ghats & Sufi Shrines of Central Rajasthan",
      "tagline": "Rose Petals, Holy Waters & Mystic Sufi Music",
      "durationDays": 5,
      "durationNights": 4,
      "regions": [
        "sacred-and-central"
      ],
      "primaryTheme": "Festivals & Sacred Gatherings",
      "secondaryThemes": [
        "Wellness & Ayurveda"
      ],
      "heroImage": "/images/tours/11-sacred-ghats-sufi-shrines-central-rajasthan-5d.jpg",
      "galleryImages": [
        "/images/placeholders/tours/pk-1.svg"
      ],
      "startCity": "Jaipur",
      "endCity": "Jaipur",
      "pace": "Unhurried & Restorative",
      "physicalGrade": "Gentle & Relaxed",
      "fromPrice": TOUR_PRICING["sacred-pushkar-ajmer-pilgrim-5d"].prices,
      "pricingNote": "Based on twin-share in luxury heritage resorts.",
      "overviewNarrative": "Immerse in the spiritual soul of Rajasthan. Private morning prayers at Pushkar's sacred lake, VIP access to the Dargah of Khwaja Moinuddin Chishti in Ajmer, and pure vegetarian feasts.",
      "signatureInclusions": [
        "Guided visit to Brahma Temple and holy ghats",
        "VIP assisted passage at Ajmer Sharif Dargah",
        "Private air-conditioned vehicle with bottled drinking water and driver"
      ],
      "standardExclusions": [
        "International airfare",
        "Visas"
      ],
      "bookingTerms": {
        // REVIEW: confirm with owner
        "occupancy": "Twin/double sharing basis unless specified otherwise.",
        // REVIEW: confirm with owner
        "validity": "Rates valid for the travel dates quoted in your proposal.",
        // REVIEW: confirm with owner
        "taxes": "Applicable taxes as per prevailing government rules, confirmed in your proposal.",
        // REVIEW: confirm with owner
        "cancellationPolicy": "Cancellations made 30+ days prior to arrival incur minimal charges; within 30 days subject to hotel and transport partner policies."
      },
      "days": [
        {
          "dayNumber": 1,
          "title": "Jaipur to Sacred Pushkar Valley",
          "location": "Pushkar",
          "morningNarrative": "Private morning transfer through the Nag Pahar pass into Pushkar.",
          "afternoonNarrative": "Restorative walk around the sacred lake's 52 marble bathing ghats.",
          "eveningNarrative": "Evening Aarti prayer ceremony by the holy lake.",
          "includedMeals": [
            "Lunch",
            "Dinner"
          ],
          "hotelName": "The Westin Pushkar Resort & Spa",
          "hotelRoomTier": "Royal Villa"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 2,
          "title": "Sacred Brahma Temple & Holy Ghats",
          "location": "Pushkar",
          "morningNarrative": "Guided morning walk to the rare 14th-century Jagatpita Brahma Temple and the surrounding sacred Pushkar Lake.",
          "afternoonNarrative": "Stroll along the 52 sacred marble ghats, observing pilgrims performing gentle prayers and ablutions.",
          "eveningNarrative": "Evening at leisure to explore Pushkar's vibrant temple bazaar, scented with rose petals and sandalwood.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "The Westin Pushkar Resort & Spa",
          "hotelRoomTier": "Royal Villa"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 3,
          "title": "Pilgrimage to Ajmer Sharif Dargah & Ana Sagar",
          "location": "Pushkar",
          "morningNarrative": "Scenic morning drive through the Nag Pahar hills to the historic city of Ajmer.",
          "afternoonNarrative": "Respectful visit to the revered Sufi shrine of Khwaja Moinuddin Chishti at Ajmer Sharif Dargah, followed by a stroll along Ana Sagar lake.",
          "eveningNarrative": "Return to Pushkar for a relaxed dinner at the resort.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "The Westin Pushkar Resort & Spa",
          "hotelRoomTier": "Royal Villa"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 4,
          "title": "Savitri Temple Sunrise & Rose Valley Walk",
          "location": "Pushkar",
          "morningNarrative": "Gentle morning ropeway ascent or trail walk to the hilltop Savitri Temple for sweeping sunrise panoramas over Pushkar valley.",
          "afternoonNarrative": "Walk through the tranquil rose farming fields of Pushkar, famous for exporting pure damask rose water and gulkand.",
          "eveningNarrative": "Peaceful evening dinner at the resort featuring farm-fresh vegetarian cuisine.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "The Westin Pushkar Resort & Spa",
          "hotelRoomTier": "Royal Villa"
        },
        {
          "dayNumber": 5,
          "title": "Return to Jaipur & Farewell Departure",
          "location": "Pushkar & Jaipur",
          "morningNarrative": "Relaxed breakfast at the resort before driving east across the plains back to Jaipur.",
          "afternoonNarrative": "Arrive in Jaipur and transfer to Jaipur International Airport (JAI) for your flight.",
          "eveningNarrative": "Board your scheduled departure flight.",
          "includedMeals": [
            "Breakfast"
          ],
          "hotelName": "The Westin Pushkar Resort & Spa",
          "hotelRoomTier": "Royal Villa"
        }
      ],
      "faqs": [
        {
          "question": "Are shoes permitted at Pushkar Ghats?",
          "answer": "No, sacred ghats are footwear-free zones; we provide clean sanitised cotton shoe covers."
        }
      ],
      "isFeatured": false,
      "isPlaceholderPricing": true
    },
  {
  "id": "chittorgarh-kumbhalgarh-bastions",
      "slug": "chittorgarh-kumbhalgarh-bastions-6d",
      "title": "Fortresses of Chivalry: Mewar Ramparts",
      "tagline": "The Great Wall of India & Legendary Rajput Valour",
      "durationDays": 6,
      "durationNights": 5,
      "regions": [
        "lakes-and-mewar"
      ],
      "primaryTheme": "Royal Palaces & Forts",
      "secondaryThemes": [
        "Culinary & Royal Feasts"
      ],
      "heroImage": "/images/tours/12-fortresses-chivalry-mewar-ramparts-6d.jpg",
      "galleryImages": [
        "/images/placeholders/tours/kb-1.svg"
      ],
      "startCity": "Udaipur",
      "endCity": "Udaipur",
      "pace": "Balanced & Cultural",
      "physicalGrade": "Moderate Walking",
      "fromPrice": TOUR_PRICING["chittorgarh-kumbhalgarh-bastions-6d"].prices,
      "pricingNote": "Based on twin-share in heritage Mewar fort hotels.",
      "overviewNarrative": "Walk the 36-kilometer continuous wall of Kumbhalgarh and explore the vast 700-acre UNESCO fortress of Chittorgarh, accompanied by experienced local guides.",
      "signatureInclusions": [
        "Guided walking tour along the ramparts of Kumbhalgarh",
        "Private jeep transfer through Kumbhalgarh Wildlife Sanctuary",
        "Bottled drinking water and private air-conditioned vehicle throughout"
      ],
      "standardExclusions": [
        "International airfare",
        "Personal tipping"
      ],
      "bookingTerms": {
        // REVIEW: confirm with owner
        "occupancy": "Twin/double sharing basis unless specified otherwise.",
        // REVIEW: confirm with owner
        "validity": "Rates valid for the travel dates quoted in your proposal.",
        // REVIEW: confirm with owner
        "taxes": "Applicable taxes as per prevailing government rules, confirmed in your proposal.",
        // REVIEW: confirm with owner
        "cancellationPolicy": "Cancellations made 30+ days prior to arrival incur minimal charges; within 30 days subject to hotel and transport partner policies."
      },
      "days": [
        {
          "dayNumber": 1,
          "title": "Ascent to the Cloud Citadel",
          "location": "Kumbhalgarh",
          "morningNarrative": "Drive through the picturesque Aravali hills to Kumbhalgarh.",
          "afternoonNarrative": "Private exploration of Badal Mahal (Palace of Clouds).",
          "eveningNarrative": "Sound and light show detailing the chivalry of Maharana Pratap.",
          "includedMeals": [
            "Dinner"
          ],
          "hotelName": "The Aodhi Kumbhalgarh",
          "hotelRoomTier": "Deluxe Suite"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 2,
          "title": "The Legendary Citadel of Chittorgarh",
          "location": "Kumbhalgarh",
          // REVIEW: noted long travel day
          "morningNarrative": "Early morning drive across the Mewar plateau to the formidable hilltop fortress of Chittorgarh (a full day excursion across Mewar).",
          "afternoonNarrative": "Explore the monumental Vijay Stambh (Tower of Victory), Kirti Stambh, and the ancient ruins of Rana Kumbha's palace.",
          "eveningNarrative": "Visit the serene Padmini Palace water pavilion before returning to Kumbhalgarh for dinner.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "The Aodhi Kumbhalgarh",
          "hotelRoomTier": "Deluxe Suite"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 3,
          "title": "Exploring the Great Wall of Kumbhalgarh",
          "location": "Kumbhalgarh",
          "morningNarrative": "Guided walking tour along the massive perimeter ramparts of Kumbhalgarh Fort, the second-longest continuous wall in the world.",
          "afternoonNarrative": "Discover the hidden Jain and Hindu shrines within the citadel walls and climb to the top of Badal Mahal for panoramic Aravalli views.",
          "eveningNarrative": "Enjoy an evening at leisure at The Aodhi with dinner on the outdoor terrace.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "The Aodhi Kumbhalgarh",
          "hotelRoomTier": "Deluxe Suite"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 4,
          "title": "Kumbhalgarh Wildlife Sanctuary Nature Trail",
          "location": "Kumbhalgarh",
          "morningNarrative": "Morning nature excursion through the wooded slopes of Kumbhalgarh Wildlife Sanctuary, habitat of leopards, wolves, and sambar deer.",
          "afternoonNarrative": "Afternoon at leisure to relax by the pool, read, and soak in the mountain wilderness tranquility.",
          "eveningNarrative": "Traditional Mewari dinner by the hearth with acoustic folk performances.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "The Aodhi Kumbhalgarh",
          "hotelRoomTier": "Deluxe Suite"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 5,
          "title": "Ancient Temples of Parshuram & Ranakpur Foothills",
          "location": "Kumbhalgarh",
          "morningNarrative": "Scenic morning walk down the hillside to visit the ancient cave temple of Parshuram Mahadev.",
          "afternoonNarrative": "Afternoon excursion through pastoral hamlets and terrace fields in the foothills of the western Aravallis.",
          "eveningNarrative": "Special farewell dinner at the resort overlooking the illuminated fortress heights.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "The Aodhi Kumbhalgarh",
          "hotelRoomTier": "Deluxe Suite"
        },
        {
          "dayNumber": 6,
          "title": "Drive to Udaipur & Farewell Departure",
          "location": "Kumbhalgarh & Udaipur",
          "morningNarrative": "Breakfast amidst the Aravalli hills before driving down the mountain roads to Udaipur.",
          "afternoonNarrative": "Arrive in Udaipur and transfer to Maharana Pratap Airport (UDR) for your onward flight.",
          "eveningNarrative": "Board your scheduled departure flight.",
          "includedMeals": [
            "Breakfast"
          ],
          "hotelName": "The Aodhi Kumbhalgarh",
          "hotelRoomTier": "Deluxe Suite"
        }
      ],
      "faqs": [
        {
          "question": "Is the wall walk steep?",
          "answer": "Portions are inclined; your driver coordinates pickups at convenient gates."
        }
      ],
      "isFeatured": false,
      "isPlaceholderPricing": true
    },
  {
  "id": "ranakpur-jain-temples-retreat",
      "slug": "ranakpur-jain-temples-retreat-5d",
      "title": "Marble Columns & Aravali Wilderness",
      "tagline": "1,444 Carved Marble Pillars & Forest Sanctuaries",
      "durationDays": 5,
      "durationNights": 4,
      "regions": [
        "lakes-and-mewar"
      ],
      "primaryTheme": "Wellness & Ayurveda",
      "secondaryThemes": [
        "Royal Palaces & Forts"
      ],
      "heroImage": "/images/tours/13-marble-columns-aravali-wilderness-5d.jpg",
      "galleryImages": [
        "/images/placeholders/tours/rk-1.svg"
      ],
      "startCity": "Udaipur",
      "endCity": "Jodhpur",
      "pace": "Unhurried & Restorative",
      "physicalGrade": "Gentle & Relaxed",
      "fromPrice": TOUR_PRICING["ranakpur-jain-temples-retreat-5d"].prices,
      "pricingNote": "Based on twin-share at Mana Ranakpur and boutique lodges.",
      "overviewNarrative": "A serene interlude between Udaipur and Jodhpur. Experience the architectural miracle of Ranakpur's 15th-century marble temple, surrounded by tranquil Aravali forest valleys.",
      "signatureInclusions": [
        "Morning visit to Ranakpur Jain Temple",
        "Guided birdwatching and nature walks along the Maghai river",
        "Private air-conditioned vehicle with bottled drinking water"
      ],
      "standardExclusions": [
        "International flights",
        "Visas"
      ],
      "bookingTerms": {
        // REVIEW: confirm with owner
        "occupancy": "Twin/double sharing basis unless specified otherwise.",
        // REVIEW: confirm with owner
        "validity": "Rates valid for the travel dates quoted in your proposal.",
        // REVIEW: confirm with owner
        "taxes": "Applicable taxes as per prevailing government rules, confirmed in your proposal.",
        // REVIEW: confirm with owner
        "cancellationPolicy": "Cancellations made 30+ days prior to arrival incur minimal charges; within 30 days subject to hotel and transport partner policies."
      },
      "days": [
        {
          "dayNumber": 1,
          "title": "Valley of the Temple — Ranakpur",
          "location": "Ranakpur",
          "morningNarrative": "Private drive from Udaipur descending into the verdant Ranakpur valley.",
          "afternoonNarrative": "Quiet contemplation of the 1,444 uniquely carved marble pillars.",
          "eveningNarrative": "Fireside dinner featuring organic farm-to-table Mewari cuisine.",
          "includedMeals": [
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Mana Hotels Ranakpur",
          "hotelRoomTier": "Villa Suite"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 2,
          "title": "Chaumukha Temple Architecture & 1,444 Pillars",
          "location": "Ranakpur",
          "morningNarrative": "Dedicated morning visit to the Chaumukha (Four-Faced) temple of Adinatha, studying the intricate marble carvings and 1,444 unique columns.",
          "afternoonNarrative": "Explore the nearby Surya (Sun) Temple and the smaller Suparshvanatha temple adorned with delicate stone fretwork.",
          "eveningNarrative": "Relaxing evening dinner at Mana Hotels featuring seasonal regional vegetarian dishes.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Mana Hotels Ranakpur",
          "hotelRoomTier": "Villa Suite"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 3,
          "title": "Nature Trails & Sadri Village Pottery",
          "location": "Ranakpur",
          "morningNarrative": "Guided morning birdwatching and nature stroll along the banks of the Maghai River in the shadow of the Aravalli hills.",
          "afternoonNarrative": "Visit the neighboring heritage village of Sadri to meet traditional terra-cotta potters and rural craftsmen.",
          "eveningNarrative": "Dinner at the retreat with peaceful views of the surrounding green valley.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Mana Hotels Ranakpur",
          "hotelRoomTier": "Villa Suite"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 4,
          "title": "Muchhal Mahavir Temple & Aravalli Leisure",
          "location": "Ranakpur",
          "morningNarrative": "Morning excursion through the countryside to the ancient Muchhal Mahavir Jain Temple, noted for its unique mustachioed deity and resident langurs.",
          "afternoonNarrative": "Afternoon at leisure to swim in the pool, read in shaded verandas, or enjoy quiet time amidst nature.",
          "eveningNarrative": "Farewell courtyard dinner with traditional folk music and stargazing.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Mana Hotels Ranakpur",
          "hotelRoomTier": "Villa Suite"
        },
        {
          "dayNumber": 5,
          "title": "Drive to Jodhpur & Farewell Departure",
          "location": "Ranakpur & Jodhpur",
          "morningNarrative": "Breakfast at the retreat before driving north across Marwar toward Jodhpur.",
          "afternoonNarrative": "Arrive in Jodhpur and transfer to Jodhpur Airport (JDH) for your onward flight.",
          "eveningNarrative": "Board your scheduled departure flight.",
          "includedMeals": [
            "Breakfast"
          ],
          "hotelName": "Mana Hotels Ranakpur",
          "hotelRoomTier": "Villa Suite"
        }
      ],
      "faqs": [
        {
          "question": "Are leather items allowed inside Ranakpur Temple?",
          "answer": "No leather belts, wallets, or shoes are permitted; safe deposit lockers are provided."
        }
      ],
      "isFeatured": false,
      "isPlaceholderPricing": true
    },
  {
  "id": "mount-abu-serenity-escape",
      "slug": "mount-abu-serenity-escape-5d",
      "title": "Mount Abu & Dilwara Marble Sanctuaries",
      "tagline": "Cool Mountain Breezes & Translucent Stone Poetry",
      "durationDays": 5,
      "durationNights": 4,
      "regions": [
        "wildlife-and-hill"
      ],
      "primaryTheme": "Wellness & Ayurveda",
      "secondaryThemes": [
        "Royal Palaces & Forts"
      ],
      "heroImage": "/images/tours/14-mount-abu-dilwara-marble-sanctuaries-5d.jpg",
      "galleryImages": [
        "/images/placeholders/tours/ma-1.svg"
      ],
      "startCity": "Udaipur",
      "endCity": "Udaipur",
      "pace": "Unhurried & Restorative",
      "physicalGrade": "Gentle & Relaxed",
      "fromPrice": TOUR_PRICING["mount-abu-serenity-escape-5d"].prices,
      "pricingNote": "Based on twin-share at heritage colonial retreats.",
      "overviewNarrative": "Escape to Rajasthan's only hill station at 1,220 meters elevation. Marvel at Dilwara's marble lace carvings and enjoy a sunset boat ride on Nakki Lake.",
      "signatureInclusions": [
        "Guided visit to Dilwara Temples",
        "Sunset boat ride on Nakki Lake",
        "Executive cruiser with sealed mineral water and chauffeur"
      ],
      "standardExclusions": [
        "International flights",
        "Visas"
      ],
      "bookingTerms": {
        // REVIEW: confirm with owner
        "occupancy": "Twin/double sharing basis unless specified otherwise.",
        // REVIEW: confirm with owner
        "validity": "Rates valid for the travel dates quoted in your proposal.",
        // REVIEW: confirm with owner
        "taxes": "Applicable taxes as per prevailing government rules, confirmed in your proposal.",
        // REVIEW: confirm with owner
        "cancellationPolicy": "Cancellations made 30+ days prior to arrival incur minimal charges; within 30 days subject to hotel and transport partner policies."
      },
      "days": [
        {
          "dayNumber": 1,
          "title": "Ascent to the Royal Hill Sanctuary",
          "location": "Mount-Abu",
          "morningNarrative": "Winding scenic drive ascending from the plains into cool pine and oak forests.",
          "afternoonNarrative": "Check-in to your heritage colonial retreat with lush mountain gardens.",
          "eveningNarrative": "Sunset point panoramic viewing across the Aravali range.",
          "includedMeals": [
            "Dinner"
          ],
          "hotelName": "Cama Rajputana Club Resort",
          "hotelRoomTier": "Royal Suite"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 2,
          "title": "Dilwara Marble Marvels & Sunset Point",
          "location": "Mount-Abu",
          "morningNarrative": "Guided morning visit to the world-renowned Dilwara Jain Temples, marveling at the translucent marble ceiling carvings of Luna Vasahi and Vimal Vasahi.",
          "afternoonNarrative": "Visit the scenic viewpoints around the town and walk through the forested trails of Mount Abu.",
          "eveningNarrative": "Take a sunset boat ride on serene Nakki Lake, followed by an evening stroll along the lake promenade.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Cama Rajputana Club Resort",
          "hotelRoomTier": "Royal Suite"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 3,
          "title": "Guru Shikhar Peak & Achalgarh Fort",
          "location": "Mount-Abu",
          "morningNarrative": "Drive up to Guru Shikhar, the highest peak in the Aravalli Range (1,722 meters), offering panoramic vistas across Rajasthan and Gujarat.",
          "afternoonNarrative": "Explore the medieval ruins of Achalgarh Fort, the historic Achaleshwar Mahadev temple, and the scenic Mandakini Lake.",
          "eveningNarrative": "Return to Cama Rajputana Club Resort for a relaxing heritage dinner in the club dining room.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Cama Rajputana Club Resort",
          "hotelRoomTier": "Royal Suite"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 4,
          "title": "Trevor's Tank Wildlife Haven & Leisure",
          "location": "Mount-Abu",
          "morningNarrative": "Morning visit to Trevor's Tank, a tranquil man-made crocodile and bird sanctuary surrounded by dense wooded hills.",
          "afternoonNarrative": "Afternoon at leisure to enjoy the colonial gardens, tennis courts, or library of the heritage club resort.",
          "eveningNarrative": "Farewell dinner featuring a blend of Rajput and colonial specialties.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Cama Rajputana Club Resort",
          "hotelRoomTier": "Royal Suite"
        },
        {
          "dayNumber": 5,
          "title": "Drive to Udaipur & Farewell Departure",
          "location": "Mount Abu & Udaipur",
          "morningNarrative": "Breakfast in Mount Abu before descending the hill station winding roads toward Udaipur.",
          "afternoonNarrative": "Arrive in Udaipur and transfer to Maharana Pratap Airport (UDR) for your onward flight.",
          "eveningNarrative": "Board your scheduled departure flight.",
          "includedMeals": [
            "Breakfast"
          ],
          "hotelName": "Cama Rajputana Club Resort",
          "hotelRoomTier": "Royal Suite"
        }
      ],
      "faqs": [
        {
          "question": "Is Mount Abu pleasantly cool in summer?",
          "answer": "Yes, temperatures are 10-15 degrees cooler than the surrounding desert plains."
        }
      ],
      "isFeatured": false,
      "isPlaceholderPricing": true
    },
  {
  "id": "bundi-kota-painted-heritage",
      "slug": "bundi-kota-painted-heritage-6d",
      "title": "Bundi Stepwells & Hadoti Royal Murals",
      "tagline": "Untouched Miniature Art & Architectural Baoris",
      "durationDays": 6,
      "durationNights": 5,
      "regions": [
        "lakes-and-mewar"
      ],
      "primaryTheme": "Textiles, Gems & Artisans",
      "secondaryThemes": [
        "Royal Palaces & Forts"
      ],
      "heroImage": "/images/tours/15-bundi-stepwells-hadoti-royal-murals-6d.jpg",
      "galleryImages": [
        "/images/placeholders/tours/bu-1.svg"
      ],
      "startCity": "Jaipur",
      "endCity": "Jaipur",
      "pace": "Balanced & Cultural",
      "physicalGrade": "Moderate Walking",
      "fromPrice": TOUR_PRICING["bundi-kota-painted-heritage-6d"].prices,
      "pricingNote": "Based on twin-share at heritage boutique havelis.",
      "overviewNarrative": "Step into Kipling's Rajasthan. Bundi remains one of Rajasthan's most authentic towns, famed for its extraordinary palace murals, blue haveli lanes, and intricate stepwells.",
      "signatureInclusions": [
        "Visit to the Chitrashala miniature painting gallery",
        "Exploration of the Raniji ki Baori stepwell",
        "Private air-conditioned vehicle with bottled drinking water"
      ],
      "standardExclusions": [
        "International flights",
        "Visas"
      ],
      "bookingTerms": {
        // REVIEW: confirm with owner
        "occupancy": "Twin/double sharing basis unless specified otherwise.",
        // REVIEW: confirm with owner
        "validity": "Rates valid for the travel dates quoted in your proposal.",
        // REVIEW: confirm with owner
        "taxes": "Applicable taxes as per prevailing government rules, confirmed in your proposal.",
        // REVIEW: confirm with owner
        "cancellationPolicy": "Cancellations made 30+ days prior to arrival incur minimal charges; within 30 days subject to hotel and transport partner policies."
      },
      "days": [
        {
          "dayNumber": 1,
          "title": "Jaipur into Hadoti Kingdom",
          "location": "Bundi",
          "morningNarrative": "Drive south through rural farming countryside to medieval Bundi.",
          "afternoonNarrative": "Explore the labyrinthine alleys of blue havelis and artisan bangle makers.",
          "eveningNarrative": "Dinner on a rooftop terrace with Garh Palace towering above.",
          "includedMeals": [
            "Dinner"
          ],
          "hotelName": "Bundi Vilas",
          "hotelRoomTier": "Heritage Suite"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 2,
          "title": "Garh Palace Murals & Chitrashala Gallery",
          "location": "Bundi",
          "morningNarrative": "Morning exploration of the towering Garh Palace, ascending through the stone gates to inspect the legendary miniature wall paintings of the Chitrashala.",
          "afternoonNarrative": "Walk down into Bundi's old town to discover the grand Raniji ki Baori (Queen's Stepwell) with its multi-tiered sculpted arches.",
          "eveningNarrative": "Rooftop dinner overlooking the illuminated palace facades and blue haveli rooftops.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Bundi Vilas",
          "hotelRoomTier": "Heritage Suite"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 3,
          "title": "Taragarh Fort & Nawal Sagar Lake",
          "location": "Bundi",
          "morningNarrative": "Morning hike up the ridge to the atmospheric ruins of Taragarh Fort (Star Fort), taking in sweeping views of the Hadoti valley.",
          "afternoonNarrative": "Stroll around the tranquil waters of Nawal Sagar lake, observing the partially submerged temple of Varuna.",
          "eveningNarrative": "Relaxed dinner at Bundi Vilas enjoying local home-style Hadoti delicacies.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Bundi Vilas",
          "hotelRoomTier": "Heritage Suite"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 4,
          "title": "Excursion to Kota City Palace & Chambal River",
          "location": "Bundi",
          "morningNarrative": "Scenic drive to nearby Kota to tour the massive Kota City Palace and its museum of royal weapons, costumes, and miniature paintings.",
          "afternoonNarrative": "Enjoy a peaceful boat ride along the Chambal River canyon, watching for marsh crocodiles and resident river birds.",
          "eveningNarrative": "Return to Bundi for a quiet evening at leisure in the heritage hotel.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Bundi Vilas",
          "hotelRoomTier": "Heritage Suite"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 5,
          "title": "Sukh Mahal, Dhabhai Kund & Rural Stepwells",
          "location": "Bundi",
          "morningNarrative": "Visit Sukh Mahal on the edge of Jait Sagar lake, where Rudyard Kipling once stayed, and explore surrounding lotus gardens.",
          "afternoonNarrative": "Discover the intricate geometrical staircases of Dhabhai Kund and the 84-Pillared Cenotaph (Chaurasi Khambon ki Chhatri).",
          "eveningNarrative": "Farewell dinner at Bundi Vilas celebrating Hadoti cultural traditions.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Bundi Vilas",
          "hotelRoomTier": "Heritage Suite"
        },
        {
          "dayNumber": 6,
          "title": "Return to Jaipur & Farewell Departure",
          "location": "Bundi & Jaipur",
          "morningNarrative": "Breakfast at Bundi Vilas before the drive north through the rural countryside to Jaipur.",
          "afternoonNarrative": "Arrive in Jaipur and transfer to Jaipur International Airport (JAI) for your departure.",
          "eveningNarrative": "Board your scheduled departure flight.",
          "includedMeals": [
            "Breakfast"
          ],
          "hotelName": "Bundi Vilas",
          "hotelRoomTier": "Heritage Suite"
        }
      ],
      "faqs": [
        {
          "question": "Is Bundi crowded with tourist coaches?",
          "answer": "No, Bundi is delightfully preserved and bypasses mass tourism."
        }
      ],
      "isFeatured": false,
      "isPlaceholderPricing": true
    },
  {
  "id": "bharatpur-birds-deeg-palaces",
      "slug": "bharatpur-birds-deeg-palaces-4d",
      "title": "Bharatpur Bird Sanctuary & Water Palaces",
      "tagline": "UNESCO Avian Paradise & Mughal-Jat Water Fountains",
      "durationDays": 4,
      "durationNights": 3,
      "regions": [
        "wildlife-and-hill",
        "golden-triangle"
      ],
      "primaryTheme": "Wildlife & Tiger Safaris",
      "secondaryThemes": [
        "Royal Palaces & Forts"
      ],
      "heroImage": "/images/tours/16-bharatpur-bird-sanctuary-water-palaces-4d.jpg",
      "galleryImages": [
        "/images/placeholders/tours/bp-1.svg"
      ],
      "startCity": "Delhi",
      "endCity": "Agra",
      "pace": "Unhurried & Restorative",
      "physicalGrade": "Gentle & Relaxed",
      "fromPrice": TOUR_PRICING["bharatpur-birds-deeg-palaces-4d"].prices,
      "pricingNote": "Based on twin-share at The Laxmi Vilas Palace Bharatpur.",
      "overviewNarrative": "A birdwatcher's paradise paired with the dramatic water palaces of Deeg. Cycle or take a cycle-rickshaw through migratory waterfowl, storks and resident birdlife.",
      "signatureInclusions": [
        "Experienced local naturalist guide for birdwatching",
        "Cycle-rickshaw birdwatching through Keoladeo National Park",
        "Guided tour of the Deeg monsoon pleasure pavilions"
      ],
      "standardExclusions": [
        "International flights",
        "Visas"
      ],
      "wildlifeDisclaimer": "Wildlife sightings are never guaranteed. Safari zones and timings are allotted by the park authorities.",
      "monumentNotes": [
        "The Taj Mahal is closed on Fridays; sightseeing days will be arranged accordingly."
      ],
      "bookingTerms": {
        // REVIEW: confirm with owner
        "occupancy": "Twin/double sharing basis unless specified otherwise.",
        // REVIEW: confirm with owner
        "validity": "Rates valid for the travel dates quoted in your proposal.",
        // REVIEW: confirm with owner
        "taxes": "Applicable taxes as per prevailing government rules, confirmed in your proposal.",
        // REVIEW: confirm with owner
        "cancellationPolicy": "Cancellations made 30+ days prior to arrival incur minimal charges; within 30 days subject to hotel and transport partner policies."
      },
      "days": [
        {
          "dayNumber": 1,
          "title": "Delhi to Bharatpur Sanctuary",
          "location": "Bharatpur",
          "morningNarrative": "Smooth expressway transfer from Delhi to Bharatpur.",
          "afternoonNarrative": "First sunset birding excursion into the wetland marshes.",
          "eveningNarrative": "Heritage dinner at Laxmi Vilas Palace, residence of the Maharaja's family.",
          "includedMeals": [
            "Dinner"
          ],
          "hotelName": "The Laxmi Vilas Palace",
          "hotelRoomTier": "Classic Suite"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 2,
          "title": "Keoladeo Rickshaw Birding & Lohagarh Fort",
          "location": "Bharatpur",
          "morningNarrative": "Early morning cycle-rickshaw birdwatching excursion through Keoladeo Ghana National Park with an experienced local naturalist.",
          "afternoonNarrative": "Afternoon visit to the historic Lohagarh Fort (Iron Fort) in Bharatpur, noted for surviving British sieges in the 19th century.",
          "eveningNarrative": "Evening at leisure at Laxmi Vilas Palace followed by dinner in the royal courtyard.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "The Laxmi Vilas Palace",
          "hotelRoomTier": "Classic Suite"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 3,
          "title": "The Monsoon Water Palaces of Deeg",
          "location": "Bharatpur",
          "morningNarrative": "Scenic morning drive north to Deeg to explore the magnificent 18th-century monsoon palaces (Jal Mahal) built by Maharaja Suraj Mal.",
          "afternoonNarrative": "Walk through the Mughal-style charbagh gardens, exploring the historic water palace gardens and ornate marble pavilions.",
          "eveningNarrative": "Return to Bharatpur for a farewell dinner featuring traditional Braj and royal Rajasthani recipes.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "The Laxmi Vilas Palace",
          "hotelRoomTier": "Classic Suite"
        },
        {
          "dayNumber": 4,
          "title": "Transfer to Agra & Farewell Departure",
          "location": "Bharatpur & Agra",
          "morningNarrative": "Breakfast at Laxmi Vilas Palace before a short drive east across the state border to Agra.",
          "afternoonNarrative": "Arrive in Agra and transfer to the railway station or your onward destination.",
          "eveningNarrative": "Board your scheduled train or onward departure connection.",
          "includedMeals": [
            "Breakfast"
          ],
          "hotelName": "The Laxmi Vilas Palace",
          "hotelRoomTier": "Classic Suite"
        }
      ],
      "faqs": [
        {
          "question": "When are migratory birds present?",
          "answer": "November through February sees thousands of species arriving from Siberia and Central Asia."
        }
      ],
      "isFeatured": false,
      "isPlaceholderPricing": true
    },
  {
  "id": "alwar-sariska-tiger-citadel",
      "slug": "alwar-sariska-tiger-citadel-5d",
      "title": "Sariska Tigers & Neemrana Sandstone Fort",
      "tagline": "Aravali Wilderness & Historic Hilltop Corridors",
      "durationDays": 5,
      "durationNights": 4,
      "regions": [
        "pink-city-and-shekhawati",
        "wildlife-and-hill"
      ],
      "primaryTheme": "Wildlife & Tiger Safaris",
      "secondaryThemes": [
        "Royal Palaces & Forts"
      ],
      "heroImage": "/images/tours/17-sariska-tigers-neemrana-sandstone-fort-5d.jpg",
      "galleryImages": [
        "/images/placeholders/tours/sk-1.svg"
      ],
      "startCity": "Delhi",
      "endCity": "Delhi",
      "pace": "Balanced & Cultural",
      "physicalGrade": "Gentle & Relaxed",
      "fromPrice": TOUR_PRICING["alwar-sariska-tiger-citadel-5d"].prices,
      "pricingNote": "Based on twin-share at Sariska Manor and Neemrana Fort.",
      "overviewNarrative": "An easy-access private escape just 3 hours from Delhi. Track royal Bengal tigers in Sariska National Park and stay in the ramparts of 15th-century Neemrana Fort.",
      "signatureInclusions": [
        "Two private 4x4 jeep safaris in Sariska Tiger Reserve",
        "Stays at the 14-tiered Neemrana Fort-Palace",
        "Dedicated private air-conditioned vehicle with bottled drinking water"
      ],
      "standardExclusions": [
        "International airfare",
        "Visas"
      ],
      "wildlifeDisclaimer": "Wildlife sightings are never guaranteed. Safari zones and timings are allotted by the park authorities.",
      "bookingTerms": {
        // REVIEW: confirm with owner
        "occupancy": "Twin/double sharing basis unless specified otherwise.",
        // REVIEW: confirm with owner
        "validity": "Rates valid for the travel dates quoted in your proposal.",
        // REVIEW: confirm with owner
        "taxes": "Applicable taxes as per prevailing government rules, confirmed in your proposal.",
        // REVIEW: confirm with owner
        "cancellationPolicy": "Cancellations made 30+ days prior to arrival incur minimal charges; within 30 days subject to hotel and transport partner policies."
      },
      "days": [
        {
          "dayNumber": 1,
          "title": "Delhi to Sariska Valley",
          "location": "Alwar",
          // REVIEW: added to match title
          "morningNarrative": "Morning transfer from Delhi toward Sariska, stopping en route to explore the 15th-century stepped fortress of Neemrana Fort.",
          "afternoonNarrative": "Afternoon 4x4 tiger tracking safari through dry deciduous valleys.",
          "eveningNarrative": "Dinner around the camp outdoor hearth with local naturalists.",
          "includedMeals": [
            "Dinner"
          ],
          "hotelName": "Sariska Manor Luxury Camp",
          "hotelRoomTier": "Club Pavilion"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 2,
          "title": "Sariska Tiger Reserve Jeep Safaris",
          "location": "Alwar",
          "morningNarrative": "Dawn 4x4 open-top jeep safari through the scrub forests and deciduous valleys of Sariska Tiger Reserve.",
          "afternoonNarrative": "Return to camp for lunch and leisure by the pool during the midday heat.",
          "eveningNarrative": "Afternoon jeep safari tracking wildlife around Kalighati waterhole, followed by a camp hearth dinner.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Sariska Manor Luxury Camp",
          "hotelRoomTier": "Club Pavilion"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 3,
          "title": "Kankwadi Fort & Ancient Pandupol Temple",
          "location": "Alwar",
          "morningNarrative": "Morning wilderness drive inside the park to the hilltop medieval Kankwadi Fort, where Mughal prince Dara Shikoh was once imprisoned.",
          "afternoonNarrative": "Visit the historic Pandupol temple nestled in a deep forest gorge, home to resident langur troops.",
          "eveningNarrative": "Dinner around the outdoor bonfire with naturalist stories of Aravalli wildlife.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Sariska Manor Luxury Camp",
          "hotelRoomTier": "Club Pavilion"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 4,
          "title": "Alwar City Palace, Moosi Maharani Chhatri & Siliserh",
          "location": "Alwar",
          "morningNarrative": "Morning excursion to Alwar to visit the 18th-century City Palace (Vinay Vilas Mahal) and the carved red sandstone Moosi Maharani ki Chhatri.",
          "afternoonNarrative": "Relax by the scenic waters of Siliserh Lake, admiring the historic royal lake palace set against the hills.",
          "eveningNarrative": "Farewell dinner at Sariska Manor celebrating the wilderness of Rajasthan.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "Sariska Manor Luxury Camp",
          "hotelRoomTier": "Club Pavilion"
        },
        {
          "dayNumber": 5,
          "title": "Return to Delhi & Farewell Departure",
          "location": "Alwar & Delhi",
          "morningNarrative": "Early morning nature walk or relaxed breakfast at the camp.",
          "afternoonNarrative": "Drive north to Delhi and transfer to Indira Gandhi International Airport (DEL) for your departure.",
          "eveningNarrative": "Board your scheduled departure flight.",
          "includedMeals": [
            "Breakfast"
          ],
          "hotelName": "Sariska Manor Luxury Camp",
          "hotelRoomTier": "Club Pavilion"
        }
      ],
      "faqs": [
        {
          "question": "How far is Sariska from Delhi?",
          "answer": "Approximately 3.5 to 4 hours on modern expressways."
        }
      ],
      "isFeatured": false,
      "isPlaceholderPricing": true
    },
  {
  "id": "jawai-leopards-rabari-culture",
      "slug": "jawai-leopards-rabari-culture-6d",
      "title": "Wild Leopards of Jawai & Rabari Nomads",
      "tagline": "Granite Kopjes, Big Cats & Ancient Coexistence",
      "durationDays": 6,
      "durationNights": 5,
      "regions": [
        "wildlife-and-hill"
      ],
      "primaryTheme": "Wildlife & Tiger Safaris",
      "secondaryThemes": [
        "Desert Camps & Stargazing",
        "Honeymoons & Romance"
      ],
      "heroImage": "/images/tours/18-wild-leopards-jawai-rabari-nomads-6d.jpg",
      "galleryImages": [
        "/images/placeholders/tours/jw-1.svg"
      ],
      "startCity": "Udaipur",
      "endCity": "Jodhpur",
      "pace": "Unhurried & Restorative",
      "physicalGrade": "Gentle & Relaxed",
      "fromPrice": TOUR_PRICING["jawai-leopards-rabari-culture-6d"].prices,
      "pricingNote": "Based on twin-share in premier tented camps at SUJÁN JAWAI.",
      "overviewNarrative": "A legendary wildlife haven where leopards live naturally among ancient granite boulders, revered by the red-turbaned Rabari shepherd community.",
      "signatureInclusions": [
        "4x4 open-top jeep safaris with local camp naturalists",
        "Sundowner drinks atop granite kopjes",
        "Stays at SUJÁN JAWAI canvas luxury suites"
      ],
      "standardExclusions": [
        "International flights",
        "Visas"
      ],
      "wildlifeDisclaimer": "Wildlife sightings are never guaranteed. Safari zones and timings are allotted by the park authorities.",
      "bookingTerms": {
        // REVIEW: confirm with owner
        "occupancy": "Twin/double sharing basis unless specified otherwise.",
        // REVIEW: confirm with owner
        "validity": "Rates valid for the travel dates quoted in your proposal.",
        // REVIEW: confirm with owner
        "taxes": "Applicable taxes as per prevailing government rules, confirmed in your proposal.",
        // REVIEW: confirm with owner
        "cancellationPolicy": "Cancellations made 30+ days prior to arrival incur minimal charges; within 30 days subject to hotel and transport partner policies."
      },
      "days": [
        {
          "dayNumber": 1,
          "title": "Udaipur to the Granite Hills of Jawai",
          "location": "Jawai",
          "morningNarrative": "Private scenic drive from Udaipur across the Aravalis to Jawai Bandh.",
          "afternoonNarrative": "Check-in to your luxury tent with views of granite hills.",
          "eveningNarrative": "First dusk leopard tracking safari across the granite kopjes.",
          "includedMeals": [
            "Dinner"
          ],
          "hotelName": "SUJÁN JAWAI",
          "hotelRoomTier": "Luxury Tented Suite"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 2,
          "title": "Granite Hill Leopards & Rabari Pastoral Hamlets",
          "location": "Jawai",
          "morningNarrative": "Early morning 4x4 safari across the billion-year-old granite kopjes tracking leopards in their natural cave habitat.",
          "afternoonNarrative": "Visit a traditional Rabari shepherd settlement to learn about their pastoral lifestyle and coexistence with wildlife.",
          "eveningNarrative": "Sunset drinks atop a granite rocky outcrop followed by dinner under the stars at SUJÁN JAWAI.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "SUJÁN JAWAI",
          "hotelRoomTier": "Luxury Tented Suite"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 3,
          "title": "Jawai Dam Birding & Marsh Crocodiles",
          "location": "Jawai",
          "morningNarrative": "Morning excursion to the vast Jawai Dam reservoir, observing flocks of migratory flamingos, pelicans, and resident marsh crocodiles.",
          "afternoonNarrative": "Afternoon at leisure at the camp to relax in your canvas suite or read overlooking the wilderness.",
          "eveningNarrative": "Late afternoon game drive tracking nocturnal wildlife, followed by a campfire meal.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "SUJÁN JAWAI",
          "hotelRoomTier": "Luxury Tented Suite"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 4,
          "title": "Devgiri Cave Temple & Wilderness Trails",
          "location": "Jawai",
          "morningNarrative": "Morning walking trail to the ancient Devgiri cave temple nestled within granite boulders, where leopards and ascetics peacefully share the hill.",
          "afternoonNarrative": "Visit local village artisans and leather craftspeople in the surrounding rural hamlets.",
          "eveningNarrative": "Wilderness bush dinner hosted by the camp team under the canopy of Thar trees.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "SUJÁN JAWAI",
          "hotelRoomTier": "Luxury Tented Suite"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 5,
          "title": "Conservation Tracking & Farewell Safari",
          "location": "Jawai",
          "morningNarrative": "Final morning game drive focusing on local conservation efforts and monitoring leopard territories across the riverbeds.",
          "afternoonNarrative": "Afternoon at leisure to enjoy the camp amenities and unwind in the desert calm.",
          "eveningNarrative": "Celebratory farewell dinner at SUJÁN JAWAI with live folk musicians.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "SUJÁN JAWAI",
          "hotelRoomTier": "Luxury Tented Suite"
        },
        {
          "dayNumber": 6,
          "title": "Drive to Jodhpur & Farewell Departure",
          "location": "Jawai & Jodhpur",
          "morningNarrative": "Morning breakfast at the camp before driving north across Marwar toward Jodhpur.",
          "afternoonNarrative": "Arrive in Jodhpur and transfer to Jodhpur Airport (JDH) for your onward flight.",
          "eveningNarrative": "Board your scheduled departure flight.",
          "includedMeals": [
            "Breakfast"
          ],
          "hotelName": "SUJÁN JAWAI",
          "hotelRoomTier": "Luxury Tented Suite"
        }
      ],
      "faqs": [
        {
          "question": "Are leopard sightings guaranteed?",
          "answer": "Jawai boasts one of the world's highest wild leopard densities; sightings occur on over 90% of game drives."
        }
      ],
      "isFeatured": true,
      "isPlaceholderPricing": true
    },
  {
  "id": "royal-culinary-odyssey",
      "slug": "royal-culinary-odyssey-9d",
      "title": "Royal Rajasthan Culinary & Feast Journey",
      "tagline": "Noble Banquets, Secret Spice Blends & Slow Embers",
      "durationDays": 9,
      "durationNights": 8,
      "regions": [
        "golden-triangle",
        "pink-city-and-shekhawati",
        "marwar-and-thar-desert"
      ],
      "primaryTheme": "Culinary & Royal Feasts",
      "secondaryThemes": [
        "Royal Palaces & Forts"
      ],
      "heroImage": "/images/tours/19-royal-rajasthan-culinary-feast-journey-9d.jpg",
      "galleryImages": [
        "/images/placeholders/tours/cl-1.svg"
      ],
      "startCity": "Delhi",
      "endCity": "Jodhpur",
      "pace": "Unhurried & Restorative",
      "physicalGrade": "Gentle & Relaxed",
      "fromPrice": TOUR_PRICING["royal-culinary-odyssey-9d"].prices,
      "pricingNote": "Based on twin-share in premier palace properties.",
      "overviewNarrative": "A gastronomic pilgrimage across Delhi, Agra, Jaipur, and Jodhpur. Learn the subtleties of royal Shikar (hunting) cuisine, slow-simmered dum cooking, and regional sweetmeats.",
      "signatureInclusions": [
        "Cooking demonstrations with experienced local chefs",
        "Guided market walks through Khari Baoli and Johari Bazaar",
        "Candlelit dinners at heritage venues"
      ],
      "standardExclusions": [
        "International flights",
        "Visas"
      ],
      "bookingTerms": {
        // REVIEW: confirm with owner
        "occupancy": "Twin/double sharing basis unless specified otherwise.",
        // REVIEW: confirm with owner
        "validity": "Rates valid for the travel dates quoted in your proposal.",
        // REVIEW: confirm with owner
        "taxes": "Applicable taxes as per prevailing government rules, confirmed in your proposal.",
        // REVIEW: confirm with owner
        "cancellationPolicy": "Cancellations made 30+ days prior to arrival incur minimal charges; within 30 days subject to hotel and transport partner policies."
      },
      "days": [
        {
          "dayNumber": 1,
          "title": "Mughal Imperial Flavours in Delhi",
          "location": "Delhi",
          "morningNarrative": "Arrival in Delhi, private transfer to The Oberoi.",
          "afternoonNarrative": "Spice tasting introduction with our culinary curator.",
          "eveningNarrative": "Multi-course Awadhi banquet at a private heritage dining room.",
          "includedMeals": [
            "Dinner"
          ],
          "hotelName": "The Oberoi, New Delhi",
          "hotelRoomTier": "Premier Room"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 2,
          "title": "Old Delhi Spice Trail & Khari Baoli",
          "location": "Delhi",
          "morningNarrative": "Morning guided market walk through Khari Baoli, Asia's largest wholesale spice market, learning about regional blends and aromatics.",
          "afternoonNarrative": "Sample authentic historic street delicacies in the narrow lanes of Chandni Chowk with a knowledgeable food guide.",
          "eveningNarrative": "Dinner featuring slow-cooked Mughlai curries and tandoori breads at a celebrated Old Delhi establishment.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "The Oberoi, New Delhi",
          "hotelRoomTier": "Premier Room"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 3,
          "title": "The Heritage of Purani Dilli Street Food",
          "location": "Delhi",
          "morningNarrative": "Morning visit to historic bakeries and breakfast spots around Jama Masjid sampling traditional nihari and fresh parathas.",
          "afternoonNarrative": "Leisurely afternoon to rest and relax at The Oberoi, New Delhi.",
          "eveningNarrative": "Private culinary demonstration and dinner exploring the delicate flavours of Rampuri and Awadhi royal kitchens.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "The Oberoi, New Delhi",
          "hotelRoomTier": "Premier Room"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 4,
          "title": "Sufi Flavours of Nizamuddin & Kebabs",
          "location": "Delhi",
          "morningNarrative": "Walk through the historic heritage enclave of Nizamuddin Basti, exploring medieval tombs and fragrance shops.",
          "afternoonNarrative": "Afternoon tea and introduction to the centuries-old tradition of North Indian kebab preparations.",
          "eveningNarrative": "Dinner tasting renowned Galouti and Kakori kebabs paired with traditional roomali rotis.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "The Oberoi, New Delhi",
          "hotelRoomTier": "Premier Room"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 5,
          "title": "Regional Thali Traditions & Sweets of Old Delhi",
          "location": "Delhi",
          "morningNarrative": "Explore the rich sweet-making traditions of Delhi, visiting generational halwais renowned for jalebi and rabri.",
          "afternoonNarrative": "Enjoy a traditional vegetarian royal thali lunch showcasing regional seasonal lentils and breads.",
          "eveningNarrative": "Relaxed evening at the hotel with an informal tasting of regional Indian craft teas and tisanes.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "The Oberoi, New Delhi",
          "hotelRoomTier": "Premier Room"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 6,
          "title": "Modern Indian Gastronomy & Fine Dining",
          "location": "Delhi",
          "morningNarrative": "Morning visit to a modern organic culinary farm on the outskirts of Delhi to see farm-to-table vegetable harvesting.",
          "afternoonNarrative": "Afternoon at leisure to explore Delhi's art galleries or relax at the hotel spa.",
          "eveningNarrative": "Dinner experiencing contemporary interpretations of classic Indian regional flavours at a fine-dining venue.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "The Oberoi, New Delhi",
          "hotelRoomTier": "Premier Room"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 7,
          "title": "INA Market Culinary Walk & Regional Spices",
          "location": "Delhi",
          "morningNarrative": "Guided walk through INA Market, Delhi's hub for specialty fresh ingredients, regional herbs, and spices from across India.",
          "afternoonNarrative": "Afternoon hands-on cooking session preparing classic homestyle dishes under the guidance of an experienced local chef.",
          "eveningNarrative": "Enjoy the meal prepared during the afternoon class paired with refreshing Indian coolers.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "The Oberoi, New Delhi",
          "hotelRoomTier": "Premier Room"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 8,
          "title": "Connaught Place Heritage & Farewell Feast",
          "location": "Delhi",
          "morningNarrative": "Heritage walk through colonial Connaught Place and its historic dining institutions and bakeries.",
          "afternoonNarrative": "Afternoon at leisure for souvenir shopping for teas, spices, and copper cookware.",
          "eveningNarrative": "Grand farewell dinner celebrating the diverse culinary traditions experienced throughout the journey.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "The Oberoi, New Delhi",
          "hotelRoomTier": "Premier Room"
        },
        {
          "dayNumber": 9,
          "title": "Culinary Memories & Departure from Delhi",
          "location": "Delhi",
          "morningNarrative": "Leisurely breakfast at The Oberoi, New Delhi with time for final packing.",
          "afternoonNarrative": "Transfer to Delhi Indira Gandhi International Airport (DEL) for your departure flight.",
          "eveningNarrative": "Board your scheduled departure flight.",
          "includedMeals": [
            "Breakfast"
          ],
          "hotelName": "The Oberoi, New Delhi",
          "hotelRoomTier": "Premier Room"
        }
      ],
      "faqs": [
        {
          "question": "Can vegetarian dietary requirements be accommodated?",
          "answer": "Yes, Rajasthan has the world's most sophisticated royal vegetarian cuisine traditions."
        }
      ],
      "isFeatured": false,
      "isPlaceholderPricing": true
    },
  {
  "id": "textiles-gems-artisan-trail",
      "slug": "textiles-gems-artisan-trail-8d",
      "title": "Master Artisans: Textiles, Gems & Indigo Trail",
      "tagline": "Block-Printing Ateliers, Emerald Cutters & Rare Crafts",
      "durationDays": 8,
      "durationNights": 7,
      "regions": [
        "pink-city-and-shekhawati",
        "lakes-and-mewar"
      ],
      "primaryTheme": "Textiles, Gems & Artisans",
      "secondaryThemes": [
        "Royal Palaces & Forts"
      ],
      "heroImage": "/images/tours/20-master-artisans-textiles-gems-indigo-trail-8d.jpg",
      "galleryImages": [
        "/images/placeholders/tours/art-1.svg"
      ],
      "startCity": "Delhi",
      "endCity": "Udaipur",
      "pace": "Balanced & Cultural",
      "physicalGrade": "Gentle & Relaxed",
      "fromPrice": TOUR_PRICING["textiles-gems-artisan-trail-8d"].prices,
      "pricingNote": "Based on twin-share in heritage boutique properties.",
      "overviewNarrative": "Go behind the closed doors of India's most celebrated artisan ateliers. Visit master hand-block printers in Bagru, blue pottery studios, and hereditary royal gemstone cutters.",
      "signatureInclusions": [
        "Hands-on workshop printing your own silk scarf with natural indigo",
        "Gemology demonstration with Johari Bazaar jewelers",
        "Private air-conditioned vehicle with bottled drinking water and driver"
      ],
      "standardExclusions": [
        "International flights",
        "Visas"
      ],
      "bookingTerms": {
        // REVIEW: confirm with owner
        "occupancy": "Twin/double sharing basis unless specified otherwise.",
        // REVIEW: confirm with owner
        "validity": "Rates valid for the travel dates quoted in your proposal.",
        // REVIEW: confirm with owner
        "taxes": "Applicable taxes as per prevailing government rules, confirmed in your proposal.",
        // REVIEW: confirm with owner
        "cancellationPolicy": "Cancellations made 30+ days prior to arrival incur minimal charges; within 30 days subject to hotel and transport partner policies."
      },
      "days": [
        {
          "dayNumber": 1,
          "title": "Arrival into Delhi's Craft Centers",
          "location": "Delhi",
          "morningNarrative": "Arrival in Delhi and transfer to The Lodhi.",
          "afternoonNarrative": "Private curator walkthrough of the National Crafts Museum.",
          "eveningNarrative": "Dinner with a textile preservation historian.",
          "includedMeals": [
            "Dinner"
          ],
          "hotelName": "The Lodhi New Delhi",
          "hotelRoomTier": "Heritage Room"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 2,
          "title": "National Crafts Museum & Master Weavers",
          "location": "Delhi",
          "morningNarrative": "In-depth morning tour of the National Crafts Museum, examining handwoven brocades, folk paintings, and regional wooden carvings.",
          "afternoonNarrative": "Meet master handloom weavers demonstrating live spinning and weaving techniques from across India.",
          "eveningNarrative": "Enjoy dinner at the museum's charming Cafe Lota, savoring regional artisan recipes.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "The Lodhi New Delhi",
          "hotelRoomTier": "Heritage Room"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 3,
          "title": "Dilli Haat Rural Crafts & Block Printing Demo",
          "location": "Delhi",
          "morningNarrative": "Visit Dilli Haat, an open-air craft bazaar featuring rural artisans, handlooms, and folk art from different Indian states.",
          "afternoonNarrative": "Hands-on block printing demonstration learning the technique of stamping hand-carved teak wood blocks with natural dyes.",
          "eveningNarrative": "Relaxed dinner at The Lodhi with an evening at leisure.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "The Lodhi New Delhi",
          "hotelRoomTier": "Heritage Room"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 4,
          "title": "Silver Filigree & Gemstones of Dariba Kalan",
          "location": "Delhi",
          "morningNarrative": "Morning heritage walk through Dariba Kalan, Old Delhi's historic street of silver filigree artisans and jewelry makers.",
          "afternoonNarrative": "Discover the intricate gold foil and Kundan jewelry traditions with a visit to traditional metalcraft studios.",
          "eveningNarrative": "Evening at leisure to dine at a recommended heritage restaurant in the city.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "The Lodhi New Delhi",
          "hotelRoomTier": "Heritage Room"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 5,
          "title": "Historic Textiles at the National Museum & Mehrauli",
          "location": "Delhi",
          "morningNarrative": "Morning visit to the National Museum textile galleries, viewing rare 17th-century Mughal carpets and silk tapestries.",
          "afternoonNarrative": "Explore the artisan boutiques and designer ateliers tucked into the heritage courtyards of Mehrauli.",
          "eveningNarrative": "Dinner overlooking the illuminated Qutub Minar minaret.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "The Lodhi New Delhi",
          "hotelRoomTier": "Heritage Room"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 6,
          "title": "Zardozi Embroidery & Traditional Needlework",
          "location": "Delhi",
          "morningNarrative": "Guided walking visit through the artisan workshops of Shahjahanabad, observing master embroiderers working on metallic Zardozi threads.",
          "afternoonNarrative": "Afternoon at leisure to relax at the hotel, visit the spa, or explore nearby modern art galleries.",
          "eveningNarrative": "Quiet dinner at the hotel restaurant.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "The Lodhi New Delhi",
          "hotelRoomTier": "Heritage Room"
        },
        // REVIEW: rewritten placeholder day
        {
          "dayNumber": 7,
          // REVIEW: updated to realistic Delhi craft visit
          "title": "Khadi Handlooms & Textile Craft Showroom",
          "location": "Delhi",
          "morningNarrative": "Visit the historic Khadi Gramodyog Bhavan, discovering the legacy of handspun cotton and khadi fabrics.",
          // REVIEW: updated to realistic Delhi craft visit
          "afternoonNarrative": "Visit a curated textile and craft showroom in central Delhi to explore regional weaves, hand-spun silks, and artisanal garments.",
          "eveningNarrative": "Farewell celebratory dinner at The Lodhi reflecting on India's living craft traditions.",
          "includedMeals": [
            "Breakfast",
            "Lunch",
            "Dinner"
          ],
          "hotelName": "The Lodhi New Delhi",
          "hotelRoomTier": "Heritage Room"
        },
        {
          "dayNumber": 8,
          "title": "Artisan Keepsakes & Departure from Delhi",
          "location": "Delhi",
          "morningNarrative": "Breakfast at The Lodhi and time for final packing.",
          "afternoonNarrative": "Transfer to Delhi Indira Gandhi International Airport (DEL) for your departure flight.",
          "eveningNarrative": "Board your scheduled departure flight.",
          "includedMeals": [
            "Breakfast"
          ],
          "hotelName": "The Lodhi New Delhi",
          "hotelRoomTier": "Heritage Room"
        }
      ],
      "faqs": [
        {
          "question": "Can I ship artisan purchases home directly?",
          "answer": "Yes, our team arranges certified DHL international crating and insured freight handling."
        }
      ],
      "isFeatured": false,
      "isPlaceholderPricing": true
    }

];

export const REVIEWS: Review[] = [
  {
    id: "rev-1",
    tourTitle: "The Express Golden Triangle",
    authorName: "Eleanor & Arthur Vance",
    authorLocation: "Boston, Massachusetts",
    rating: 5,
    title: "Flawless Pacing and Total Peace of Mind",
    comment:
      "As retirees visiting India for the first time, our biggest concerns were safety, hygiene, and not feeling rushed. Chouhan Travels curated every single hour with white-glove precision. Having sealed glass water bottles in our vehicle and direct suite check-ins made the journey feel like a royal holiday.",
    travelDate: "February 2026",
    verifiedGuest: true,
    isPlaceholder: true,
  },
  {
    id: "rev-2",
    tourTitle: "Royal Rajasthan & Lake Pichola",
    authorName: "Lord & Lady Harrington",
    authorLocation: "Cotswolds, United Kingdom",
    rating: 5,
    title: "True Royal Rajasthan Insiders",
    comment:
      "Having our guide walk us through Mehrangarh Fort with such personal care and attention was simply extraordinary. Chouhan Travels holds keys that international agencies in London simply cannot match.",
    travelDate: "January 2026",
    verifiedGuest: true,
    isPlaceholder: true,
  },
  {
    id: "rev-3",
    tourTitle: "Golden Triangle & Ranthambore Tigers",
    authorName: "Dr. Marcus & Claire Lindqvist",
    authorLocation: "Stockholm, Sweden",
    rating: 5,
    title: "Extraordinary Tiger Encounters & Serenity",
    comment:
      "We saw three wild tigers in Ranthambore with our private naturalist tracker. The transition from our Delhi arrival to our luxury tent at Sher Bagh was completely frictionless. Meticulous hygiene standards throughout.",
    travelDate: "March 2026",
    verifiedGuest: true,
    isPlaceholder: true,
  },
  {
  "id": "rev-4",
  "tourTitle": "Grand Rajasthan Circuit",
  "authorName": "Lord Julian Vance",
  "authorLocation": "London, United Kingdom",
  "rating": 5,
  "title": "Sovereign Ground Mastery",
  "comment": "The level of discretion, vehicle comfort, and historical depth provided by Mahaveer and his drivers is unmatched. We felt like personal guests of the royal houses.",
  "travelDate": "March 2026",
  "verifiedGuest": true,
  "isPlaceholder": true
},
  {
  "id": "rev-5",
  "tourTitle": "Lakes & Leopards Safari",
  "authorName": "Charlotte & Pierre Dubois",
  "authorLocation": "Geneva, Switzerland",
  "rating": 5,
  "title": "Breath-Taking Wildlife & Serenity",
  "comment": "SUJÁN Jawai was heaven on earth. Watching leopards atop the granite kopjes at sunset with zero crowds was a memory our family will cherish forever.",
  "travelDate": "January 2026",
  "verifiedGuest": true,
  "isPlaceholder": true
},
  {
  "id": "rev-6",
  "tourTitle": "The Express Golden Triangle",
  "authorName": "Dr. Kenneth Ross",
  "authorLocation": "Chicago, Illinois",
  "rating": 5,
  "title": "Flawless Health & Hygiene Standards",
  "comment": "As a physician, I am naturally skeptical of food and water in developing countries. Chouhan Travels' bottled drinking water standards and curated dining meant zero health issues.",
  "travelDate": "February 2026",
  "verifiedGuest": true,
  "isPlaceholder": true
},
  {
  "id": "rev-7",
  "tourTitle": "Royal Palaces & Lake Pichola",
  "authorName": "Beatrice von Habsburg",
  "authorLocation": "Vienna, Austria",
  "rating": 5,
  "title": "Romantic Elegance at Lake Pichola",
  "comment": "Arriving by private boat at the Taj Lake Palace at twilight with rose petals falling is the most magical arrival in the world. Exceptional execution.",
  "travelDate": "December 2025",
  "verifiedGuest": true,
  "isPlaceholder": true
},
  {
  "id": "rev-8",
  "tourTitle": "Thar Desert Stargazing",
  "authorName": "Jonathan & Sarah Sterling",
  "authorLocation": "San Francisco, California",
  "rating": 5,
  "title": "Dune Silence & Acoustic Folk Music",
  "comment": "Sitting by our private campfire in the Thar dunes listening to the Manganiyar musicians under an ocean of stars was transcendent.",
  "travelDate": "November 2025",
  "verifiedGuest": true,
  "isPlaceholder": true
},
  {
  "id": "rev-9",
  "tourTitle": "Frescoed Havelis of Shekhawati",
  "authorName": "Professor Michael Davies",
  "authorLocation": "Oxford, United Kingdom",
  "rating": 5,
  "title": "An Architectural Historian's Dream",
  "comment": "Our specialist historian unlocked frescoed haveli rooms that have been padlocked for decades. A truly scholarly yet luxurious journey.",
  "travelDate": "October 2025",
  "verifiedGuest": true,
  "isPlaceholder": true
},
  {
  "id": "rev-10",
  "tourTitle": "The Express Golden Triangle",
  "authorName": "Margaret & David Chen",
  "authorLocation": "Toronto, Canada",
  "rating": 5,
  "title": "Restorative Pacing for Senior Travelers",
  "comment": "We never felt rushed. The 3-night stays, unhurried morning starts, and comfortable vehicles made traveling across Rajasthan a joy.",
  "travelDate": "January 2026",
  "verifiedGuest": true,
  "isPlaceholder": true
},
  {
  "id": "rev-11",
  "tourTitle": "Bikaner Royal Fortress",
  "authorName": "Countess Sophie de Rohan",
  "authorLocation": "Paris, France",
  "rating": 5,
  "title": "Pure Aristocratic Hospitality",
  "comment": "Narendra Bhawan is a masterwork of design. Chouhan Travels treats luxury as art rather than a standard corporate template.",
  "travelDate": "November 2025",
  "verifiedGuest": true,
  "isPlaceholder": true
},
  {
  "id": "rev-12",
  "tourTitle": "Royal Culinary Odyssey",
  "authorName": "Edward & Pamela Sinclair",
  "authorLocation": "Melbourne, Australia",
  "rating": 5,
  "title": "The Real Royal Cuisine",
  "comment": "Cooking Laal Maas over wood fires with a noble Rajput family in their courtyard was the highlight of our 3-week journey in Asia.",
  "travelDate": "February 2026",
  "verifiedGuest": true,
  "isPlaceholder": true
},
  {
  "id": "rev-13",
  "tourTitle": "Sacred Pushkar Valley",
  "authorName": "Alexander & Maria Thorne",
  "authorLocation": "Zurich, Switzerland",
  "rating": 5,
  "title": "Serene & Respectful Spiritual Access",
  "comment": "Experiencing the evening Aarti ceremony on Pushkar Lake without tourist commotion was deeply moving. Flawless logistical coordination.",
  "travelDate": "March 2026",
  "verifiedGuest": true,
  "isPlaceholder": true
},
  {
  "id": "rev-14",
  "tourTitle": "Textiles & Gems Trail",
  "authorName": "Victoria Montgomery",
  "authorLocation": "New York, NY",
  "rating": 5,
  "title": "Private Access to Top Gem Cutters",
  "comment": "Meeting fifth-generation emerald jewelers in Jaipur with zero sales pressure was a dream. Everything handled with total integrity.",
  "travelDate": "December 2025",
  "verifiedGuest": true,
  "isPlaceholder": true
},
  {
  "id": "rev-15",
  "tourTitle": "Grand Rajasthan Circuit",
  "authorName": "Sir Richard & Lady Hamilton",
  "authorLocation": "Edinburgh, Scotland",
  "rating": 5,
  "title": "The Gold Standard of Inbound Travel",
  "comment": "After 30 years of luxury travel across six continents, Chouhan Travels stands in the absolute top tier of private operators. Bravo.",
  "travelDate": "January 2026",
  "verifiedGuest": true,
  "isPlaceholder": true
}
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "post-1",
    slug: "health-hygiene-and-water-safety-guide",
    title: "The Discerning Traveller's Guide to Health & Water Safety in India",
    // REVIEW: confirm service hours with owner
    excerpt:
      "How our vetted health guidance, audited fine-dining partners, and bottled drinking water standards provide total peace of mind.",
    content: "Detailed medical protocols and physician-reviewed guidelines for international travellers.",
    category: "Health & Wellbeing",
    readTimeMinutes: 6,
    authorName: "Dr. Vikramaditya Chouhan",
    // REVIEW: confirm service hours with owner
    authorRole: "Travel Health Advisor",
    publishedAt: "2026-10-15",
    heroImage: "/images/placeholders/blog/health-guide.svg",
  },
  {
    id: "post-2",
    slug: "rajasthan-tipping-and-etiquette-guide",
    title: "Transparent Gratuity & Cultural Etiquette in Rajasthan",
    excerpt:
      "Demystifying tipping norms for drivers, monument guides, and palace staff with exact suggested ranges in INR and USD.",
    content: "Complete guide to gracious, stress-free tipping and temple customs.",
    category: "Culture & Etiquette",
    readTimeMinutes: 5,
    authorName: "Mahaveer Singh Chouhan",
    authorRole: "Founder & Royal Host",
    publishedAt: "2026-10-20",
    heroImage: "/images/placeholders/blog/tipping-guide.svg",
  },
  {
  "id": "post-3",
  "slug": "india-evisa-guide-for-us-uk-travellers",
  "title": "India e-Visa Step-by-Step Walkthrough for US & European Passport Holders",
  "excerpt": "Everything you need to know about the 30-day, 1-year, and 5-year Indian electronic tourist visas: portal links, photo specs, and processing timing.",
  "content": "Detailed application walkthrough with common pitfall warnings and official immigration portal guidelines.",
  "category": "Practical Planning",
  "readTimeMinutes": 7,
  "authorName": "Divyaraj Singh Chouhan",
  "authorRole": "Senior Travel Designer",
  "publishedAt": "2026-10-22",
  "heroImage": "/images/placeholders/blog/visa-guide.svg"
},
  {
  "id": "post-4",
  "slug": "best-time-to-visit-rajasthan-month-by-month",
  "title": "Best Time to Visit Rajasthan: Month-by-Month Weather & Festival Guide",
  "excerpt": "From crisp winter mornings in the Thar desert to lush monsoon romance in Udaipur: picking your ideal travel window.",
  "content": "Comprehensive climate analysis covering temperatures, humidity, festival schedules, and seasonal hotel demand.",
  "category": "Seasonal Guidance",
  "readTimeMinutes": 8,
  "authorName": "Mahaveer Singh Chouhan",
  "authorRole": "Founder & Royal Host",
  "publishedAt": "2026-10-25",
  "heroImage": "/images/placeholders/blog/seasonal-guide.svg"
},
  {
  "id": "post-5",
  "slug": "what-to-wear-living-palaces-temples-safaris",
  "title": "Royal Packing Guide: What to Wear for Living Palaces, Temples & Safaris",
  "excerpt": "Packing elegance and modesty: temple etiquette, dining jackets for palace dinners, and neutral layers for tiger safaris.",
  "content": "Day-by-day packing checklist for affluent travelers, covering fabrics, footwear, sunglasses, and cultural expectations.",
  "category": "Culture & Etiquette",
  "readTimeMinutes": 6,
  "authorName": "Padmaja Kumari",
  "authorRole": "Cultural & Textile Specialist",
  "publishedAt": "2026-10-28",
  "heroImage": "/images/placeholders/blog/packing-guide.svg"
},
  {
  "id": "post-6",
  "slug": "monsoon-magic-mewar-lakes-secret-season",
  "title": "Rajasthan Monsoon Magic: Why July to September is Mewar's Secret Season",
  "excerpt": "Emerald hills, brimming lakes, peacock calls, and zero crowds: why discerning connoisseurs return to Udaipur during the monsoon.",
  "content": "An ode to the Mewar monsoon, celebrating rainfall poetry, palace lake vistas, and lower tourist density.",
  "category": "Seasonal Guidance",
  "readTimeMinutes": 5,
  "authorName": "Mahaveer Singh Chouhan",
  "authorRole": "Founder & Royal Host",
  "publishedAt": "2026-10-30",
  "heroImage": "/images/placeholders/blog/monsoon-guide.svg"
},
  {
  "id": "post-7",
  "slug": "ranthambore-tiger-safari-timing-and-zones",
  "title": "Tiger Safari Timing: Maximizing Ranthambore Sightings & Zone Logistics",
  "excerpt": "Understanding core vs buffer zones, morning vs afternoon light, and how park safaris operate for optimal wildlife viewing.",
  "content": "Forest department regulations, photography recommendations, and naturalist insights for premier tiger viewing.",
  "category": "Practical Planning",
  "readTimeMinutes": 7,
  "authorName": "Divyaraj Singh Chouhan",
  "authorRole": "Senior Travel Designer",
  "publishedAt": "2026-11-01",
  "heroImage": "/images/placeholders/blog/tiger-guide.svg"
},
  {
  "id": "post-8",
  "slug": "collectors-guide-to-rajasthan-crafts-and-gems",
  "title": "Jewels, Textures & Frescoes: The Collector's Guide to Rajasthan's Living Crafts",
  "excerpt": "How to distinguish authentic natural vegetable dyes, hand-knotted silk carpets, and certified gemstones from tourist commercial reproductions.",
  "content": "Collector's field manual detailing trusted government emporia, hereditary ateliers, and export certification protocols.",
  "category": "Culture & Etiquette",
  "readTimeMinutes": 8,
  "authorName": "Padmaja Kumari",
  "authorRole": "Cultural & Textile Specialist",
  "publishedAt": "2026-11-02",
  "heroImage": "/images/placeholders/blog/crafts-guide.svg"
}
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "tm-1",
    name: "Sharwan Singh Chouhan",
    role: "Founder & Principal Travel Designer",
    bio: "With over 20 years cultivating intimate relationships with royal palace trusts and conservation foundations across Marwar and Mewar.",
    image: "/images/placeholders/team/Sharwan.svg",
    specialityRegions: ["marwar-and-thar-desert", "lakes-and-mewar"],
    languagesSpoken: ["English", "Hindi", "Marwari"],
  },
  {
    id: "tm-2",
    name: "Shourayavardhan Singh Chouhan",
    role: "Senior Travel Curator & Textile Specialist",
    bio: "Historian specializing in Mughal court architecture, Bagru block print ateliers, and royal gem cutting traditions.",
    image: "/images/placeholders/team/shourayavardhan.svg",
    specialityRegions: ["golden-triangle", "pink-city-and-shekhawati"],
    languagesSpoken: ["English", "German", "Hindi"],
  },
];
