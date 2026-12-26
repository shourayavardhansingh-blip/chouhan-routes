import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { DESTINATIONS, TOURS, HOTELS } from "@/data/seedData";
import { DestinationCard } from "@/components/ui/DestinationCard";
import { TourCard } from "@/components/ui/TourCard";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Sparkles, ShieldCheck, Clock, Car, Compass, ArrowRight, Check } from "lucide-react";
import { showPlaceholders } from "@/env";

export const metadata: Metadata = {
  title: "The Golden Triangle | Delhi, Agra & Jaipur | Chouhan Travels",
  description:
    "Private luxury journeys through the Imperial Golden Triangle: Delhi, Agra, and Jaipur. Sunrise Taj Mahal viewing, private palace suites, and curated heritage walks.",
};

export default function GoldenTriangleHubPage() {
  const gtDestinations = DESTINATIONS.filter((d) => d.region === "golden-triangle");
  const gtTours = TOURS.filter((t) => t.regions.includes("golden-triangle")).slice(0, 3);
  const gtHotels = HOTELS.filter((h) =>
    ["delhi", "agra", "jaipur"].includes(h.destinationId)
  );

  return (
    <div className="flex flex-col min-h-screen bg-haveli text-indigo">
      {/* 1. HERO SECTION */}
      <section className="bg-gradient-to-b from-[#0D1520] via-[#162334] to-[#251A18] text-marble py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#2C3B4E] relative overflow-hidden">
        <div className="relative max-w-7xl mx-auto space-y-6">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Destinations", href: "/destinations" },
              { label: "The Golden Triangle" },
            ]}
          />

          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-gold/40 text-gold-light text-xs font-semibold uppercase tracking-wider font-sans">
              <Sparkles className="w-3.5 h-3.5 text-gold" />
              <span>The Imperial Triad</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif text-marble font-normal tracking-tight">
              The Golden Triangle: <br />
              <span className="italic font-light text-gold">Delhi, Agra &amp; Jaipur</span>
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-marble/85 font-sans leading-relaxed font-light">
              India’s most celebrated cultural axis. Where Delhi’s imperial avenues give way to the marble poetry of the Taj Mahal and the sandstone majesty of the Pink City. Curated with comfortable private transfers, unhurried pacing, and personal care at every transition.
            </p>
          </div>

          {/* Key Circuit Metrics */}
          <div className="pt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-white/15">
            <div className="space-y-1">
              <span className="text-[10px] uppercase tracking-widest text-gold-light font-semibold font-sans block">
                Recommended Duration
              </span>
              <span className="text-lg sm:text-xl font-serif text-marble font-medium">
                6 to 8 Days
              </span>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] uppercase tracking-widest text-gold-light font-semibold font-sans block">
                Best Season
              </span>
              <span className="text-lg sm:text-xl font-serif text-marble font-medium">
                October &ndash; April
              </span>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] uppercase tracking-widest text-gold-light font-semibold font-sans block">
                Private Driving Hours
              </span>
              <span className="text-lg sm:text-xl font-serif text-marble font-medium">
                3.5h &ndash; 4.5h legs
              </span>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] uppercase tracking-widest text-gold-light font-semibold font-sans block">
                Suites &amp; Havens
              </span>
              <span className="text-lg sm:text-xl font-serif text-marble font-medium">
                Oberoi, Taj, Leela
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE THREE IMPERIAL PILLARS */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs uppercase tracking-widest text-gold-dark font-semibold font-sans">
            The Three Gateways
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif text-indigo">
            An Unhurried Three-City Journey
          </h2>
          <p className="text-sm text-charcoal font-sans leading-relaxed">
            Each destination holds a distinct architectural character, royal legacy, and curated sanctuary stay.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {gtDestinations.map((destination) => (
            <DestinationCard key={destination.id} destination={destination} />
          ))}
        </div>
      </section>

      {/* 3. LOGISTICAL REASSURANCE: THE TRANSFER PROTOCOL */}
      <section className="bg-marble border-y border-jali/60 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs uppercase tracking-widest text-terracotta font-semibold font-sans">
              Seamless Ground Operations
            </span>
            <h2 className="text-3xl font-serif text-indigo">
              How Chouhan Travels Refines the Golden Triangle
            </h2>
            <p className="text-sm text-charcoal font-sans leading-relaxed">
              Standard tours rush between sights with unpredictable traffic. We engineer every hour with restorative pacing, vetted stops, and royal ease.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-6 rounded-palace bg-haveli border border-jali/60 space-y-3">
              <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center text-indigo">
                <Car className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-serif text-indigo">Comfortable Expressway Transfers</h3>
              <p className="text-xs text-charcoal leading-relaxed font-sans">
                Air-conditioned private vehicles equipped with sealed bottled water, refreshing hand towels, and experienced highway drivers.
              </p>
            </div>

            <div className="p-6 rounded-palace bg-haveli border border-jali/60 space-y-3">
              <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center text-indigo">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-serif text-indigo">En-Route Heritage Pauses</h3>
              <p className="text-xs text-charcoal leading-relaxed font-sans">
                The Agra-Jaipur transit features a private guided visit to the UNESCO red-sandstone city of Fatehpur Sikri and the 1,000-year-old Chand Baori stepwell in Abhaneri.
              </p>
            </div>

            <div className="p-6 rounded-palace bg-haveli border border-jali/60 space-y-3">
              <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center text-indigo">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-serif text-indigo">Optimal Timing</h3>
              <p className="text-xs text-charcoal leading-relaxed font-sans">
                Private sunrise entry to the Taj Mahal before the gates open to tour coaches, and exclusive access to the private residential quarters of the Jaipur City Palace.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CURATED TOURS COVERING THE GOLDEN TRIANGLE */}
      {gtTours.length > 0 && (
        <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-jali/60 pb-6">
            <div className="space-y-1">
              <span className="text-xs uppercase tracking-widest text-gold-dark font-semibold font-sans">
                Ready-to-Book Private Itineraries
              </span>
              <h2 className="text-3xl font-serif text-indigo">
                Signature Golden Triangle Circuits
              </h2>
            </div>
            <Link href="/tours">
              <Button variant="ghost" size="sm" className="font-semibold text-terracotta">
                View All Itineraries &rarr;
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {gtTours.map((tour) => (
              <TourCard key={tour.id} tour={tour} />
            ))}
          </div>
        </section>
      )}

      {/* 5. CTA */}
      <section className="bg-indigo text-marble py-16 px-4 sm:px-6 lg:px-8 border-t border-indigo-light">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-serif text-marble">
            Begin Your Golden Triangle Journey
          </h2>
          <p className="text-sm sm:text-base text-marble/85 font-sans leading-relaxed max-w-2xl mx-auto">
            Tell our travel designers your preferred travel window, suite style, and pacing. We will assemble a private proposal with guaranteed palace inventory within 24 hours.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href="/bespoke-planner">
              <Button variant="gold" size="lg" className="font-semibold text-indigo">
                Plan Bespoke Golden Triangle
              </Button>
            </Link>
            <Link href="/tours">
              <Button variant="outline" size="lg" className="border-marble/40 text-marble hover:bg-white/10">
                Explore All Circuits
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
