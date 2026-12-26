import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { DESTINATIONS, TOURS } from "@/data/seedData";
import { DestinationCard } from "@/components/ui/DestinationCard";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Sparkles, MapPin, Compass, ShieldCheck, ArrowRight } from "lucide-react";
import { ServiceableRegion } from "@/types/content";

export const metadata: Metadata = {
  title: "Destinations | Chouhan Travels | Delhi, Agra & Rajasthan",
  description:
    "Explore our curated footprint across Delhi, Agra, and the 5 cultural regions of Rajasthan. Bespoke private luxury journeys with seamless private transfers and royal palace suites.",
};

const REGIONS: { id: ServiceableRegion | "all"; label: string; count: number }[] = [
  { id: "all", label: "All Destinations", count: DESTINATIONS.length },
  {
    id: "golden-triangle",
    label: "Golden Triangle",
    count: DESTINATIONS.filter((d) => d.region === "golden-triangle").length,
  },
  {
    id: "pink-city-and-shekhawati",
    label: "Pink City & Shekhawati",
    count: DESTINATIONS.filter((d) => d.region === "pink-city-and-shekhawati").length,
  },
  {
    id: "lakes-and-mewar",
    label: "Lakes & Mewar",
    count: DESTINATIONS.filter((d) => d.region === "lakes-and-mewar").length,
  },
  {
    id: "marwar-and-thar-desert",
    label: "Marwar & Thar Desert",
    count: DESTINATIONS.filter((d) => d.region === "marwar-and-thar-desert").length,
  },
  {
    id: "wildlife-and-hill",
    label: "Wildlife & Hill",
    count: DESTINATIONS.filter((d) => d.region === "wildlife-and-hill").length,
  },
  {
    id: "sacred-and-central",
    label: "Sacred & Central",
    count: DESTINATIONS.filter((d) => d.region === "sacred-and-central").length,
  },
];

export default function DestinationsIndexPage() {
  return (
    <div className="flex flex-col min-h-screen bg-haveli text-indigo">
      {/* 1. EDITORIAL HEADER */}
      <section className="bg-gradient-to-b from-indigo via-indigo/95 to-[#1A2634] text-marble py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-indigo-light relative overflow-hidden">
        {/* Subtle decorative vector background */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#C59B27_1px,transparent_1px)] [background-size:24px_24px]" />

        <div className="relative max-w-7xl mx-auto space-y-6">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Destinations" },
            ]}
          />

          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-gold/40 text-gold-light text-xs font-semibold uppercase tracking-wider font-sans">
              <Compass className="w-3.5 h-3.5 text-gold" />
              <span>Strict Territory Footprint</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif text-marble font-normal tracking-tight">
              Our Kingdom: <br />
              <span className="italic font-light text-gold">Delhi, Agra &amp; All of Rajasthan</span>
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-marble/85 font-sans leading-relaxed font-light">
              We do not dilute our expertise across continents or whole subcontinents. Every haveli door, private fort battlement, and quiet palace terrace in our portfolio is in our direct regional homeland.
            </p>
          </div>

          {/* Regional Quick Links */}
          <div className="pt-4 flex flex-wrap gap-3">
            <Link href="/destinations/golden-triangle">
              <Button
                variant="outline"
                size="sm"
                className="bg-white/10 border-gold/40 text-gold-light hover:bg-gold hover:text-indigo text-xs"
              >
                Explore Golden Triangle Hub &rarr;
              </Button>
            </Link>
            <Link href="/destinations/rajasthan">
              <Button
                variant="outline"
                size="sm"
                className="bg-white/10 border-marble/40 text-marble hover:bg-white/20 text-xs"
              >
                Explore Rajasthan Regional Hub &rarr;
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. REGIONAL SPOTLIGHT CARDS */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Golden Triangle Card */}
          <div className="relative rounded-palace-lg overflow-hidden bg-gradient-to-br from-[#1C2836] to-[#0D1520] text-marble p-8 border border-gold/30 shadow-palace-md flex flex-col justify-between">
            <div className="space-y-3">
              <span className="text-[11px] uppercase tracking-widest text-gold font-semibold font-sans">
                Flagship Circuit
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif text-marble">
                The Imperial Golden Triangle
              </h2>
              <p className="text-xs sm:text-sm text-marble/80 leading-relaxed font-sans">
                Delhi, Agra, and Jaipur. The quintessential introduction for first-time visitors, executed with seamless arrival transfers, sunrise Taj Mahal viewing, and private palace suites.
              </p>
            </div>
            <div className="pt-6">
              <Link href="/destinations/golden-triangle">
                <Button variant="gold" size="sm" className="font-semibold text-xs">
                  Discover Golden Triangle Hub &rarr;
                </Button>
              </Link>
            </div>
          </div>

          {/* Rajasthan Regional Card */}
          <div className="relative rounded-palace-lg overflow-hidden bg-gradient-to-br from-[#2D1A16] to-[#120B0A] text-marble p-8 border border-terracotta/40 shadow-palace-md flex flex-col justify-between">
            <div className="space-y-3">
              <span className="text-[11px] uppercase tracking-widest text-terracotta-light font-semibold font-sans">
                Living Heritage
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif text-marble">
                The 5 Kingdoms of Rajasthan
              </h2>
              <p className="text-xs sm:text-sm text-marble/80 leading-relaxed font-sans">
                From the romantic lake palaces of Udaipur to the golden fortress sands of Jaisalmer and the tiger valleys of Ranthambore. Unhurried private circuits curated for discerning guests.
              </p>
            </div>
            <div className="pt-6">
              <Link href="/destinations/rajasthan">
                <Button variant="outline" size="sm" className="border-terracotta-light text-marble hover:bg-terracotta/20 text-xs">
                  Discover Rajasthan Hub &rarr;
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. DESTINATION DIRECTORY */}
      <section className="py-8 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-8">
        <div className="border-b border-jali/60 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs uppercase tracking-widest text-gold-dark font-semibold font-sans">
              Territory Directory
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif text-indigo">
              All {DESTINATIONS.length} Curated Cities &amp; Regions
            </h2>
          </div>
          <span className="text-xs text-charcoal font-sans">
            Strictly Delhi, Agra &amp; Rajasthan Footprint
          </span>
        </div>

        {/* Destination Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {DESTINATIONS.map((destination) => (
            <DestinationCard key={destination.id} destination={destination} />
          ))}
        </div>
      </section>

      {/* 4. REASSURANCE BANNER & BESPOKE CTA */}
      <section className="bg-indigo text-marble py-16 px-4 sm:px-6 lg:px-8 border-t border-indigo-light">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/10 border border-gold/40 text-gold mx-auto">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif text-marble">
            Can’t Find Your Desired Private Route?
          </h2>
          <p className="text-sm sm:text-base text-marble/85 font-sans leading-relaxed max-w-2xl mx-auto">
            Our Senior Travel Designers craft custom private routes spanning heritage havelis, family polo estates, and private tented safaris across any point in Delhi, Agra, and Rajasthan.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href="/bespoke-planner">
              <Button variant="gold" size="lg" className="font-semibold text-indigo">
                Craft a Bespoke Itinerary
              </Button>
            </Link>
            <Link href="/tours/route-builder">
              <Button variant="outline" size="lg" className="border-marble/40 text-marble hover:bg-white/10">
                Open Interactive Route Builder
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
