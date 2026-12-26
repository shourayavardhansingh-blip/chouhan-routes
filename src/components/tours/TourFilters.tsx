"use client";

import React, { useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface TourFiltersProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedRegion: string;
  onRegionChange: (r: string) => void;
  selectedDuration: string;
  onDurationChange: (d: string) => void;
  selectedTheme: string;
  onThemeChange: (t: string) => void;
  selectedPace: string;
  onPaceChange: (p: string) => void;
  sortBy: string;
  onSortChange: (s: string) => void;
  totalResults: number;
}

const REGION_OPTIONS = [
  { value: "all", label: "All Regions" },
  { value: "golden-triangle", label: "Golden Triangle" },
  { value: "pink-city-and-shekhawati", label: "Pink City & Shekhawati" },
  { value: "lakes-and-mewar", label: "Lakes & Mewar" },
  { value: "marwar-and-thar-desert", label: "Marwar & Thar Desert" },
  { value: "wildlife-and-hill", label: "Wildlife & Hill" },
  { value: "sacred-and-central", label: "Sacred & Central" },
];

const DURATION_OPTIONS = [
  { value: "all", label: "Any Duration" },
  { value: "5-7", label: "5 &ndash; 7 Days (Short Circuits)" },
  { value: "8-10", label: "8 &ndash; 10 Days (Signature Pacing)" },
  { value: "11-14", label: "11 &ndash; 14 Days (Grand Explorations)" },
  { value: "15+", label: "15+ Days (Comprehensive Sovereignty)" },
];

const THEME_OPTIONS = [
  { value: "all", label: "All Themes" },
  { value: "Royal Palaces & Forts", label: "Royal Palaces & Forts" },
  { value: "Wildlife & Tiger Safaris", label: "Wildlife & Tiger Safaris" },
  { value: "Desert Camps & Stargazing", label: "Desert Camps & Stargazing" },
  { value: "Wellness & Ayurveda", label: "Wellness & Ayurveda" },
  { value: "Culinary & Royal Feasts", label: "Culinary & Royal Feasts" },
  { value: "Honeymoons & Romance", label: "Honeymoons & Romance" },
];

const PACE_OPTIONS = [
  { value: "all", label: "All Pacing" },
  { value: "Unhurried & Restorative", label: "Unhurried & Restorative" },
  { value: "Balanced & Cultural", label: "Balanced & Cultural" },
  { value: "Active & Immersive", label: "Active & Immersive" },
];

export function TourFilters({
  searchQuery,
  onSearchChange,
  selectedRegion,
  onRegionChange,
  selectedDuration,
  onDurationChange,
  selectedTheme,
  onThemeChange,
  selectedPace,
  onPaceChange,
  sortBy,
  onSortChange,
  totalResults,
}: TourFiltersProps) {
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);

  return (
    <div className="space-y-4">
      {/* Search Bar & Mobile Trigger Row */}
      <div className="flex flex-col sm:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-charcoal/60" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search tours by city, palace, or keyword (e.g. Udaipur, Taj Mahal, Tigers)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-palace bg-marble border border-jali/80 text-xs sm:text-sm text-indigo focus:outline-none focus:border-gold/60 focus:ring-1 focus:ring-gold/40 placeholder:text-charcoal/50 font-sans shadow-2xs"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-charcoal/60 hover:text-indigo focus:outline-none"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Mobile Filter Toggle Button */}
        <button
          type="button"
          onClick={() => setIsMobileDrawerOpen(true)}
          className="sm:hidden w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-palace bg-marble border border-jali/80 text-xs font-semibold text-indigo shadow-2xs font-sans"
        >
          <SlidersHorizontal className="w-4 h-4 text-gold-dark" />
          <span>Filters ({totalResults} Tours)</span>
        </button>

        {/* Desktop Sort Dropdown */}
        <div className="hidden sm:flex items-center gap-2 shrink-0">
          <span className="text-xs text-charcoal font-sans">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="px-3 py-2.5 rounded-palace bg-marble border border-jali/80 text-xs font-sans text-indigo font-medium focus:outline-none focus:border-gold/60 shadow-2xs cursor-pointer"
          >
            <option value="featured">Featured / Curated</option>
            <option value="duration-asc">Duration: Shortest First</option>
            <option value="duration-desc">Duration: Longest First</option>
            <option value="price-asc">Price: Lowest First</option>
            <option value="price-desc">Price: Highest First</option>
          </select>
        </div>
      </div>

      {/* Desktop Filter Pills / Dropdowns Row */}
      <div className="hidden sm:grid grid-cols-4 gap-3 pt-1">
        {/* Region */}
        <select
          value={selectedRegion}
          onChange={(e) => onRegionChange(e.target.value)}
          className="w-full px-3 py-2 rounded-palace bg-marble border border-jali/80 text-xs font-sans text-indigo focus:outline-none focus:border-gold/60 shadow-2xs cursor-pointer"
        >
          {REGION_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        {/* Duration */}
        <select
          value={selectedDuration}
          onChange={(e) => onDurationChange(e.target.value)}
          className="w-full px-3 py-2 rounded-palace bg-marble border border-jali/80 text-xs font-sans text-indigo focus:outline-none focus:border-gold/60 shadow-2xs cursor-pointer"
        >
          {DURATION_OPTIONS.map((opt) => (
            <option
              key={opt.value}
              value={opt.value}
              dangerouslySetInnerHTML={{ __html: opt.label }}
            />
          ))}
        </select>

        {/* Theme */}
        <select
          value={selectedTheme}
          onChange={(e) => onThemeChange(e.target.value)}
          className="w-full px-3 py-2 rounded-palace bg-marble border border-jali/80 text-xs font-sans text-indigo focus:outline-none focus:border-gold/60 shadow-2xs cursor-pointer"
        >
          {THEME_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        {/* Pace */}
        <select
          value={selectedPace}
          onChange={(e) => onPaceChange(e.target.value)}
          className="w-full px-3 py-2 rounded-palace bg-marble border border-jali/80 text-xs font-sans text-indigo focus:outline-none focus:border-gold/60 shadow-2xs cursor-pointer"
        >
          {PACE_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {/* Mobile Drawer Slide-over */}
      {isMobileDrawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex sm:hidden"
        >
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setIsMobileDrawerOpen(false)}
          />
          <div className="relative ml-auto w-full max-w-xs h-full bg-marble p-6 shadow-palace-lg flex flex-col justify-between overflow-y-auto space-y-6">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-jali/60 pb-4">
                <h3 className="font-serif text-lg text-indigo font-medium">
                  Refine Tours
                </h3>
                <button
                  type="button"
                  onClick={() => setIsMobileDrawerOpen(false)}
                  className="p-1 rounded text-charcoal hover:text-indigo focus:outline-none"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Filter Controls */}
              <div className="space-y-4 text-xs font-sans">
                <div className="space-y-1.5">
                  <label className="font-semibold text-indigo block">
                    Region
                  </label>
                  <select
                    value={selectedRegion}
                    onChange={(e) => onRegionChange(e.target.value)}
                    className="w-full px-3 py-2 rounded-palace bg-white border border-jali/80 text-xs text-indigo"
                  >
                    {REGION_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="font-semibold text-indigo block">
                    Duration
                  </label>
                  <select
                    value={selectedDuration}
                    onChange={(e) => onDurationChange(e.target.value)}
                    className="w-full px-3 py-2 rounded-palace bg-white border border-jali/80 text-xs text-indigo"
                  >
                    {DURATION_OPTIONS.map((opt) => (
                      <option
                        key={opt.value}
                        value={opt.value}
                        dangerouslySetInnerHTML={{ __html: opt.label }}
                      />
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="font-semibold text-indigo block">
                    Travel Theme
                  </label>
                  <select
                    value={selectedTheme}
                    onChange={(e) => onThemeChange(e.target.value)}
                    className="w-full px-3 py-2 rounded-palace bg-white border border-jali/80 text-xs text-indigo"
                  >
                    {THEME_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="font-semibold text-indigo block">
                    Tour Pacing
                  </label>
                  <select
                    value={selectedPace}
                    onChange={(e) => onPaceChange(e.target.value)}
                    className="w-full px-3 py-2 rounded-palace bg-white border border-jali/80 text-xs text-indigo"
                  >
                    {PACE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="font-semibold text-indigo block">
                    Sort Order
                  </label>
                  <select
                    value={sortBy}
                    onChange={(e) => onSortChange(e.target.value)}
                    className="w-full px-3 py-2 rounded-palace bg-white border border-jali/80 text-xs text-indigo"
                  >
                    <option value="featured">Featured / Curated</option>
                    <option value="duration-asc">Duration: Shortest First</option>
                    <option value="duration-desc">Duration: Longest First</option>
                    <option value="price-asc">Price: Lowest First</option>
                    <option value="price-desc">Price: Highest First</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Apply Button */}
            <div className="pt-4 border-t border-jali/60">
              <Button
                variant="gold"
                size="md"
                onClick={() => setIsMobileDrawerOpen(false)}
                className="w-full justify-center text-xs font-semibold text-indigo"
              >
                Show {totalResults} Tours
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
