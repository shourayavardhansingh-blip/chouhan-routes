"use client";

import React from "react";
import Link from "next/link";
import { DESTINATIONS } from "@/data/seedData";
import { Compass, MapPin, Sparkles, ArrowRight } from "lucide-react";

interface MegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MegaMenu({ isOpen, onClose }: MegaMenuProps) {
  if (!isOpen) return null;

  const regions = [
    {
      id: "golden-triangle",
      name: "Golden Triangle",
      cities: ["Delhi", "Agra", "Jaipur"],
      tagline: "The Imperial Capital & Mughal Marvels",
    },
    {
      id: "pink-city-and-shekhawati",
      name: "Pink City & Shekhawati",
      cities: ["Jaipur", "Amer", "Samode", "Mandawa", "Nawalgarh", "Alwar"],
      tagline: "Terracotta Palaces & Open-Air Frescoes",
    },
    {
      id: "lakes-and-mewar",
      name: "Lakes & Mewar",
      cities: ["Udaipur", "Kumbhalgarh", "Ranakpur", "Chittorgarh", "Bundi"],
      tagline: "Floating Marble & The 36-km Great Wall",
    },
    {
      id: "marwar-and-thar-desert",
      name: "Marwar & Thar Desert",
      cities: ["Jodhpur", "Jaisalmer", "Bikaner"],
      tagline: "Cobalt-Blue Citadels & Golden Sand Dunes",
    },
    {
      id: "wildlife-and-hill",
      name: "Wildlife & Hill",
      cities: ["Ranthambore", "Jawai & Bera", "Bharatpur", "Mount Abu"],
      tagline: "Bengal Tigers & Granite Leopard Kopjes",
    },
    {
      id: "sacred-and-central",
      name: "Sacred & Central",
      cities: ["Pushkar", "Ajmer", "Sambhar Salt Lake"],
      tagline: "Lotus Lakes, Camel Fairs & Flamingo Seas",
    },
  ];

  return (
    <div
      onMouseLeave={onClose}
      className="absolute top-full left-0 w-full bg-marble border-b border-jali/80 shadow-palace-lg z-50 animate-fadeIn"
    >
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-12 gap-8">
          {/* Left Column: Regions & Key Towns */}
          <div className="col-span-8 grid grid-cols-3 gap-6 pr-6 border-r border-jali/60">
            {regions.map((region) => (
              <div key={region.id} className="space-y-2">
                <Link
                  href={`/destinations#${region.id}`}
                  onClick={onClose}
                  className="group block"
                >
                  <h4 className="text-sm font-serif font-semibold text-indigo group-hover:text-terracotta transition-colors flex items-center justify-between">
                    <span>{region.name}</span>
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h4>
                  <p className="text-[11px] text-charcoal/80 font-sans line-clamp-1">
                    {region.tagline}
                  </p>
                </Link>
                <ul className="space-y-1 text-xs text-indigo/80 font-sans">
                  {region.cities.map((city) => {
                    const dest = DESTINATIONS.find((d) =>
                      d.name.toLowerCase().includes(city.toLowerCase())
                    );
                    const slug = dest ? dest.slug : "delhi";
                    return (
                      <li key={city}>
                        <Link
                          href={`/destinations/${slug}`}
                          onClick={onClose}
                          className="hover:text-gold transition-colors block py-0.5"
                        >
                          {city}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>

          {/* Right Column: Featured Hub Links */}
          <div className="col-span-4 pl-4 space-y-5">
            <div className="p-4 bg-haveli/70 rounded-palace border border-jali/50 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold">
                <Compass className="w-4 h-4 text-gold" />
                <span>Interactive Route Builder</span>
              </div>
              <p className="text-xs text-charcoal leading-relaxed">
                Pick your destinations across Delhi, Agra, and Rajasthan. We calculate driving hours, optimal nights, and recommended comfort stops.
              </p>
              <Link
                href="/tours/route-builder"
                onClick={onClose}
                className="inline-flex items-center text-xs font-semibold text-terracotta hover:underline pt-1"
              >
                Launch Route Helper &rarr;
              </Link>
            </div>

            <div className="p-4 bg-haveli/70 rounded-palace border border-jali/50 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sage">
                <Sparkles className="w-4 h-4 text-sage" />
                <span>Bespoke Private Journeys</span>
              </div>
              <p className="text-xs text-charcoal leading-relaxed">
                Connect with our travel design team for a custom itinerary matched to your rhythm and preferred palace hotels.
              </p>
              <Link
                href="/bespoke-planner"
                onClick={onClose}
                className="inline-flex items-center text-xs font-semibold text-terracotta hover:underline pt-1"
              >
                Start Bespoke Questionnaire &rarr;
              </Link>
            </div>
          </div>
        </div>

        {/* Footer Bar of Mega Menu */}
        <div className="mt-6 pt-4 border-t border-jali/40 flex items-center justify-between text-xs text-charcoal">
          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-gold shrink-0" />
            <span>Strict Serviceable Footprint: Delhi, Agra, Jaipur & all 5 Rajasthan regions</span>
          </div>
          <Link
            href="/destinations"
            onClick={onClose}
            className="text-indigo font-medium hover:text-terracotta transition-colors"
          >
            Explore Complete Destination Atlas &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
