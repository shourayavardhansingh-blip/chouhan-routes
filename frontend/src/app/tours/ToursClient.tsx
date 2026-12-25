"use client";

import React, { useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { TOURS } from "@/data/seedData";
import { useCurrency } from "@/context/CurrencyContext";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { TourFilters } from "@/components/tours/TourFilters";
import { ActiveFilterPills } from "@/components/tours/ActiveFilterPills";
import { TourGrid } from "@/components/tours/TourGrid";
import { Button } from "@/components/ui/Button";
import { Compass, Sparkles, ShieldCheck, CheckCircle2 } from "lucide-react";
import { Tour } from "@/types/content";

export default function ToursClient() {
  const { currency } = useCurrency();
  const router = useRouter();
  const searchParams = useSearchParams();

  // Active filter state from URL
  const searchQuery = searchParams.get("search") || "";
  const selectedRegion = searchParams.get("region") || "all";
  const selectedDuration = searchParams.get("duration") || "all";
  const selectedTheme = searchParams.get("theme") || "all";
  const selectedPace = searchParams.get("pace") || "all";
  const sortBy = searchParams.get("sort") || "featured";

  // Helper to update URL params cleanly without full page reloads
  const updateFilter = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === "all" || value === "" || (key === "sort" && value === "featured")) {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    const queryString = params.toString();
    router.replace(`/tours${queryString ? `?${queryString}` : ""}`, {
      scroll: false,
    });
  };

  const handleResetAll = () => {
    router.replace("/tours", { scroll: false });
  };

  // Filtered & Sorted Tours
  const filteredTours = useMemo(() => {
    return TOURS.filter((tour) => {
      // 1. Search Query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchesTitle = tour.title.toLowerCase().includes(query);
        const matchesTagline = tour.tagline.toLowerCase().includes(query);
        const matchesOverview = tour.overviewNarrative.toLowerCase().includes(query);
        const matchesLocations = tour.days.some((d) =>
          d.location.toLowerCase().includes(query)
        );
        const matchesInclusions = tour.signatureInclusions.some((inc) =>
          inc.toLowerCase().includes(query)
        );

        if (
          !matchesTitle &&
          !matchesTagline &&
          !matchesOverview &&
          !matchesLocations &&
          !matchesInclusions
        ) {
          return false;
        }
      }

      // 2. Region Filter
      if (selectedRegion !== "all") {
        if (!tour.regions.includes(selectedRegion as any)) {
          return false;
        }
      }

      // 3. Duration Filter
      if (selectedDuration !== "all") {
        if (selectedDuration === "5-7") {
          if (tour.durationDays < 5 || tour.durationDays > 7) return false;
        } else if (selectedDuration === "8-10") {
          if (tour.durationDays < 8 || tour.durationDays > 10) return false;
        } else if (selectedDuration === "11-14") {
          if (tour.durationDays < 11 || tour.durationDays > 14) return false;
        } else if (selectedDuration === "15+") {
          if (tour.durationDays < 15) return false;
        }
      }

      // 4. Theme Filter
      if (selectedTheme !== "all") {
        const hasTheme =
          tour.primaryTheme === selectedTheme ||
          tour.secondaryThemes.includes(selectedTheme as any);
        if (!hasTheme) return false;
      }

      // 5. Pace Filter
      if (selectedPace !== "all") {
        if (tour.pace !== selectedPace) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === "duration-asc") {
        return a.durationDays - b.durationDays;
      }
      if (sortBy === "duration-desc") {
        return b.durationDays - a.durationDays;
      }
      if (sortBy === "price-asc") {
        return a.fromPrice[currency] - b.fromPrice[currency];
      }
      if (sortBy === "price-desc") {
        return b.fromPrice[currency] - a.fromPrice[currency];
      }
      // default: "featured" -> featured items first, then original order
      if (a.isFeatured && !b.isFeatured) return -1;
      if (!a.isFeatured && b.isFeatured) return 1;
      return 0;
    });
  }, [
    searchQuery,
    selectedRegion,
    selectedDuration,
    selectedTheme,
    selectedPace,
    sortBy,
    currency,
  ]);

  return (
    <div className="flex flex-col min-h-screen bg-haveli text-indigo">
      {/* 1. HERO HEADER */}
      <section className="bg-gradient-to-b from-[#0F1824] via-[#1A2636] to-[#2B1B18] text-marble py-14 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-[#2C3B4E] relative overflow-hidden">
        <div className="relative max-w-7xl mx-auto space-y-5">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Tours & Circuits" },
            ]}
          />

          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-gold/40 text-gold-light text-xs font-semibold uppercase tracking-wider font-sans">
              <Compass className="w-3.5 h-3.5 text-gold" />
              <span>Private Hand-Crafted Circuits</span>
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif text-marble font-normal tracking-tight">
              Curated Private Circuits: <br />
              <span className="italic font-light text-gold">Delhi, Agra &amp; Rajasthan</span>
            </h1>

            <p className="text-xs sm:text-base text-marble/85 font-sans leading-relaxed font-light">
              Every circuit is conducted as a private party journey with comfortable private vehicles, private historians, and reserved suites at Oberoi, Taj, SUJÁN, and heritage palaces.
            </p>
          </div>

          <div className="pt-2 flex items-center gap-3">
            <Link href="/tours/route-builder">
              <Button
                variant="outline"
                size="sm"
                className="bg-white/10 border-gold/40 text-gold-light hover:bg-gold hover:text-indigo text-xs font-semibold"
              >
                Launch Custom Route Builder Helper &rarr;
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. FILTER CONTROLS & RESULTS */}
      <section className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-6">
        {/* Filter Controls Component */}
        <TourFilters
          searchQuery={searchQuery}
          onSearchChange={(q) => updateFilter("search", q)}
          selectedRegion={selectedRegion}
          onRegionChange={(r) => updateFilter("region", r)}
          selectedDuration={selectedDuration}
          onDurationChange={(d) => updateFilter("duration", d)}
          selectedTheme={selectedTheme}
          onThemeChange={(t) => updateFilter("theme", t)}
          selectedPace={selectedPace}
          onPaceChange={(p) => updateFilter("pace", p)}
          sortBy={sortBy}
          onSortChange={(s) => updateFilter("sort", s)}
          totalResults={filteredTours.length}
        />

        {/* Active Filter Pills */}
        <ActiveFilterPills
          selectedRegion={selectedRegion}
          selectedDuration={selectedDuration}
          selectedTheme={selectedTheme}
          selectedPace={selectedPace}
          searchQuery={searchQuery}
          onClearRegion={() => updateFilter("region", "all")}
          onClearDuration={() => updateFilter("duration", "all")}
          onClearTheme={() => updateFilter("theme", "all")}
          onClearPace={() => updateFilter("pace", "all")}
          onClearSearch={() => updateFilter("search", "")}
          onClearAll={handleResetAll}
        />

        {/* Results Counter Bar */}
        <div className="flex items-center justify-between border-b border-jali/60 pb-3 pt-2 text-xs font-sans text-charcoal">
          <span>
            Showing <strong>{filteredTours.length}</strong> of{" "}
            <strong>{TOURS.length}</strong> Curated Circuits
          </span>
          <span className="hidden sm:inline text-charcoal/70">
            All prices based on private luxury vehicle &amp; premier palace suites
          </span>
        </div>

        {/* Tour Grid */}
        <TourGrid tours={filteredTours} onResetFilters={handleResetAll} />
      </section>

      {/* 3. REASSURANCE FOOTER */}
      <section className="bg-indigo text-marble py-16 px-4 sm:px-6 lg:px-8 border-t border-indigo-light mt-12">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs uppercase tracking-widest text-gold font-semibold font-sans">
              The Chouhan Standard
            </span>
            <h2 className="text-3xl font-serif text-marble">
              Standard Inclusions on Every Circuit
            </h2>
            <p className="text-xs sm:text-sm text-marble/80 font-sans leading-relaxed">
              Whichever circuit you select, every journey includes our comprehensive sanctuary logistics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 rounded-palace bg-white/5 border border-white/10 space-y-2">
              <CheckCircle2 className="w-5 h-5 text-gold" />
              <h3 className="text-sm font-serif text-marble font-semibold">
                The Purity Standard
              </h3>
              <p className="text-xs text-marble/75 leading-relaxed font-sans">
                Unlimited sealed bottled mineral water, vetted hygienic dining partners, and clean private air-conditioned vehicles.
              </p>
            </div>

            <div className="p-5 rounded-palace bg-white/5 border border-white/10 space-y-2">
              <Sparkles className="w-5 h-5 text-gold" />
              <h3 className="text-sm font-serif text-marble font-semibold">
                Privileged Palace Access
              </h3>
              <p className="text-xs text-marble/75 leading-relaxed font-sans">
                Experienced local guides, sunrise monument visits, and curated heritage dining.
              </p>
            </div>

            <div className="p-5 rounded-palace bg-white/5 border border-white/10 space-y-2">
              <Compass className="w-5 h-5 text-gold" />
              <h3 className="text-sm font-serif text-marble font-semibold">
                Trip Support
              </h3>
              <p className="text-xs text-marble/75 leading-relaxed font-sans">
                Support via phone and WhatsApp during your trip from our dedicated ground team.
              </p>
            </div>
          </div>

          <div className="text-center pt-4">
            <Link href="/bespoke-planner">
              <Button variant="gold" size="lg" className="font-semibold text-indigo">
                Craft a Completely Custom Circuit
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
