import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { DESTINATIONS, TOURS } from "@/data/seedData";
import { DestinationCard } from "@/components/ui/DestinationCard";
import { TourCard } from "@/components/ui/TourCard";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Sparkles, Compass, ShieldCheck, MapPin } from "lucide-react";
import { ServiceableRegion } from "@/types/content";

export const metadata: Metadata = {
  title: "Rajasthan Regional Hub | The 5 Royal Regions | Chouhan Travels",
  description:
    "Explore the 5 royal regions of Rajasthan: Pink City & Shekhawati, Lakes & Mewar, Marwar & Thar Desert, Wildlife & Hill, and Sacred & Central.",
};

const RAJASTHAN_REGIONS: {
  id: ServiceableRegion;
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
}[] = [
  {
    id: "pink-city-and-shekhawati",
    name: "Pink City & Shekhawati",
    tagline: "Regal Avenues, Painted Havelis & Fortified Strongholds",
    description:
      "From the royal astronomical courtyards of Jaipur and Amer Fort to the open-air frescoed art galleries of Mandawa and Nawalgarh.",
    highlights: ["Jaipur", "Amer", "Samode", "Mandawa", "Alwar"],
  },
  {
    id: "lakes-and-mewar",
    name: "Lakes & Mewar",
    tagline: "Romantic Waters, Mountain Bastions & Living Palaces",
    description:
      "The romantic heart of Rajput chivalry. White marble palaces floating on Lake Pichola, the impregnable ramparts of Kumbhalgarh, and the marble jungle temples of Ranakpur.",
    highlights: ["Udaipur", "Chittorgarh", "Kumbhalgarh", "Ranakpur", "Bundi"],
  },
  {
    id: "marwar-and-thar-desert",
    name: "Marwar & Thar Desert",
    tagline: "The Blue Citadel, Golden Dunes & Royal Encampments",
    description:
      "The sun-drenched frontier of Rajasthan. The mighty indigo bastions of Mehrangarh in Jodhpur, rolling camel dunes of the Great Thar, and the living sandstone citadel of Jaisalmer.",
    highlights: ["Jodhpur", "Jaisalmer", "Bikaner", "Osian"],
  },
  {
    id: "wildlife-and-hill",
    name: "Wildlife & Hill Sanctuaries",
    tagline: "Royal Bengal Tigers, Leopard Granite & Cool Pines",
    description:
      "Where historic wilderness meets luxury tented living. Track tigers in Ranthambore’s ruined pavilions, spot wild leopards roaming the granite kopjes of Jawai, and escape to Mount Abu.",
    highlights: ["Ranthambore", "Jawai", "Bharatpur", "Mount Abu"],
  },
  {
    id: "sacred-and-central",
    name: "Sacred & Central",
    tagline: "Holy Ghats, Sufi Shrines & White Salt Horizons",
    description:
      "The spiritual crucible of central Rajasthan. The sacred rose-scented lake of Pushkar, the revered Sufi Dargah of Ajmer, and the surreal white salt expanses of Sambhar.",
    highlights: ["Pushkar", "Ajmer", "Sambhar Lake"],
  },
];

export default function RajasthanHubPage() {
  const rajasthanTours = TOURS.filter(
    (t) => !t.regions.every((r) => r === "golden-triangle")
  ).slice(0, 4);

  return (
    <div className="flex flex-col min-h-screen bg-haveli text-indigo">
      {/* 1. HERO SECTION */}
      <section className="bg-gradient-to-b from-[#141E28] via-[#20272F] to-[#361E16] text-marble py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#2C3B4E] relative overflow-hidden">
        <div className="relative max-w-7xl mx-auto space-y-6">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Destinations", href: "/destinations" },
              { label: "Rajasthan" },
            ]}
          />

          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-gold/40 text-gold-light text-xs font-semibold uppercase tracking-wider font-sans">
              <Compass className="w-3.5 h-3.5 text-gold" />
              <span>The Land of Kings</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif text-marble font-normal tracking-tight">
              Rajasthan: <br />
              <span className="italic font-light text-gold">The 5 Royal Territories</span>
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-marble/85 font-sans leading-relaxed font-light">
              Rajasthan is not a single uniform desert; it is an empire composed of distinct dynasties, landscapes, and architectural traditions. Explore each of the 5 sovereign territories through our dedicated local network.
            </p>
          </div>
        </div>
      </section>

      {/* 2. REGIONAL SECTIONS */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-20">
        {RAJASTHAN_REGIONS.map((region, idx) => {
          const regionDestinations = DESTINATIONS.filter(
            (d) => d.region === region.id
          );

          return (
            <div
              key={region.id}
              id={region.id}
              className="space-y-8 scroll-mt-24 border-b border-jali/60 pb-16 last:border-b-0"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="space-y-2 max-w-2xl">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-gold-dark font-semibold font-sans">
                    <span>Region 0{idx + 1}</span>
                    <span>&bull;</span>
                    <span>{regionDestinations.length} Destinations</span>
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-serif text-indigo">
                    {region.name}
                  </h2>
                  <p className="text-sm text-charcoal font-sans leading-relaxed">
                    {region.description}
                  </p>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  {region.highlights.map((h) => (
                    <span
                      key={h}
                      className="px-2.5 py-1 rounded-full bg-white text-indigo text-xs border border-jali/60 font-sans shadow-2xs"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </div>

              {/* Destination Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {regionDestinations.map((destination) => (
                  <DestinationCard key={destination.id} destination={destination} />
                ))}
              </div>
            </div>
          );
        })}
      </section>

      {/* 3. FEATURED RAJASTHAN CIRCUITS */}
      {rajasthanTours.length > 0 && (
        <section className="bg-marble border-t border-jali/60 py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-jali/60 pb-6">
              <div className="space-y-1">
                <span className="text-xs uppercase tracking-widest text-gold-dark font-semibold font-sans">
                  Private Curated Journeys
                </span>
                <h2 className="text-3xl font-serif text-indigo">
                  Signature Rajasthan Tours
                </h2>
              </div>
              <Link href="/tours">
                <Button variant="ghost" size="sm" className="font-semibold text-terracotta">
                  View All Itineraries &rarr;
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {rajasthanTours.map((tour) => (
                <TourCard key={tour.id} tour={tour} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. CTA */}
      <section className="bg-indigo text-marble py-16 px-4 sm:px-6 lg:px-8 border-t border-indigo-light">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-serif text-marble">
            Customise Your Rajasthan Route
          </h2>
          <p className="text-sm sm:text-base text-marble/85 font-sans leading-relaxed max-w-2xl mx-auto">
            Whether combining the leopard wilderness of Jawai with the blue lanes of Jodhpur, or designing an unhurried 14-day palace circuit, we tailor every detail to your pace.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href="/bespoke-planner">
              <Button variant="gold" size="lg" className="font-semibold text-indigo">
                Craft Bespoke Rajasthan Journey
              </Button>
            </Link>
            <Link href="/tours/route-builder">
              <Button variant="outline" size="lg" className="border-marble/40 text-marble hover:bg-white/10">
                Launch Route Builder Helper
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
