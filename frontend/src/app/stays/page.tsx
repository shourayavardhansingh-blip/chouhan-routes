import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { HOTELS } from "@/data/seedData";
import { HotelCard } from "@/components/ui/HotelCard";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Sparkles, Bed, ShieldCheck, Award } from "lucide-react";

export const metadata: Metadata = {
  title: "Living Palaces & Sanctuaries | Chouhan Travels",
  description:
    "Explore our handpicked collection of royal heritage palaces, luxury wilderness tented camps, and noble havelis across Delhi, Agra, and Rajasthan.",
};

export default function StaysPage() {
  return (
    <div className="flex flex-col min-h-screen bg-haveli text-indigo">
      {/* 1. HERO HEADER */}
      <section className="bg-gradient-to-b from-[#0F1722] via-[#1A2534] to-[#2B1B18] text-marble py-14 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-[#2C3B4E]">
        <div className="max-w-7xl mx-auto space-y-5">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Palaces & Stays" },
            ]}
          />

          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-gold/40 text-gold-light text-xs font-semibold uppercase tracking-wider font-sans">
              <Bed className="w-3.5 h-3.5 text-gold" />
              <span>Royal Sanctuaries &amp; Heritage Estates</span>
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif text-marble font-normal tracking-tight">
              Living Palaces &amp; Sanctuaries: <br />
              <span className="italic font-light text-gold">Where Princely History Endures</span>
            </h1>

            <p className="text-xs sm:text-base text-marble/85 font-sans leading-relaxed font-light">
              We do not book generic luxury chain properties. Every stay in our portfolio is an authentic royal residence, intimate haveli courtyard, or secluded wilderness camp where hospitality is steeped in centuries of Rajput tradition.
            </p>
          </div>
        </div>
      </section>

      {/* 2. PRIVILEGES STRIP */}
      <section className="bg-marble border-b border-jali/60 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs font-sans text-charcoal">
          <div className="flex items-start gap-3">
            <Award className="w-5 h-5 text-gold-dark shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-indigo block">Guaranteed Suite Categories</span>
              <span>Exact room numbers, lake views, and private terrace allocations confirmed in writing.</span>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-gold-dark shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-indigo block">Chouhan Partner Privileges</span>
              <span>Welcome champagne, private palace high tea, and priority room upgrades upon arrival.</span>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-indigo block">Medically Audited Hygiene</span>
              {/* // REVIEW: confirm service hours with owner */}
              <span>Rigorous water standards, vetted dining partners, and support by phone and WhatsApp during your trip.</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. HOTEL PORTFOLIO DIRECTORY */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-jali/60 pb-6">
          <div className="space-y-1">
            <span className="text-xs uppercase tracking-widest text-gold-dark font-semibold font-sans">
              Hand-Selected Portfolio
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif text-indigo">
              All {HOTELS.length} Curated Sanctuaries
            </h2>
          </div>
          <span className="text-xs text-charcoal font-sans">
            Strictly Delhi, Agra, and Rajasthan Footprint
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {HOTELS.map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))}
        </div>
      </section>

      {/* 4. CTA */}
      <section className="bg-indigo text-marble py-16 px-4 sm:px-6 lg:px-8 border-t border-indigo-light">
        <div className="max-w-4xl mx-auto text-center space-y-5">
          <h2 className="text-3xl sm:text-4xl font-serif text-marble">
            Reserve Your Palace Suite
          </h2>
          <p className="text-xs sm:text-base text-marble/85 font-sans leading-relaxed max-w-xl mx-auto">
            Tell our Senior Travel Designers your preferred properties. We will incorporate them into your custom itinerary with guaranteed partner privileges.
          </p>
          <div className="pt-2">
            <Link href="/bespoke-planner">
              <Button variant="gold" size="lg" className="font-semibold text-indigo">
                Craft Itinerary With These Palaces
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
