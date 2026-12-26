"use client";

import React from "react";
import { DESTINATIONS } from "@/data/seedData";
import { TravelTheme, TourPace } from "@/types/content";
import { cn } from "@/lib/utils";
import { Check, Sparkles } from "lucide-react";

interface StepInterestsStyleProps {
  selectedDestinations: string[];
  onToggleDestination: (id: string) => void;
  selectedThemes: TravelTheme[];
  onToggleTheme: (theme: TravelTheme) => void;
  selectedPace: TourPace;
  onPaceChange: (pace: TourPace) => void;
}

const AVAILABLE_THEMES: TravelTheme[] = [
  "Royal Palaces & Forts",
  "Wildlife & Tiger Safaris",
  "Desert Camps & Stargazing",
  "Wellness & Ayurveda",
  "Culinary & Royal Feasts",
  "Textiles, Gems & Artisans",
  "Honeymoons & Romance",
  "Heritage Railways",
  "Festivals & Sacred Gatherings",
];

const PACING_OPTIONS: { pace: TourPace; label: string; desc: string }[] = [
  {
    pace: "Unhurried & Restorative",
    label: "Unhurried & Restorative (Recommended)",
    desc: "3–4 nights per sanctuary. Late morning starts, pool & spa afternoons, private candlelit dining.",
  },
  {
    pace: "Balanced & Cultural",
    label: "Balanced & Cultural",
    desc: "2–3 nights per destination. Private sunrise monuments, architectural historian walks, afternoon pauses.",
  },
  {
    pace: "Active & Immersive",
    label: "Active & Immersive",
    desc: "1–2 nights per stop. Wide territory coverage across forts, desert byways, and safari reserves.",
  },
];

export function StepInterestsStyle({
  selectedDestinations,
  onToggleDestination,
  selectedThemes,
  onToggleTheme,
  selectedPace,
  onPaceChange,
}: StepInterestsStyleProps) {
  return (
    <div className="space-y-8">
      {/* 1. Destinations of Interest */}
      <div className="space-y-3">
        <label className="text-xs uppercase tracking-wider text-gold-dark font-semibold font-sans block">
          Step 2 &bull; Key Destinations of Interest (Select All That Appeal)
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
          {DESTINATIONS.map((d) => {
            const isSelected = selectedDestinations.includes(d.id);
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => onToggleDestination(d.id)}
                className={cn(
                  "p-3 rounded-palace border text-left text-xs font-sans transition-all flex items-center justify-between gap-2",
                  isSelected
                    ? "bg-indigo text-marble border-gold shadow-2xs font-semibold"
                    : "bg-white text-indigo border-jali/70 hover:border-gold/40"
                )}
              >
                <div className="space-y-0.5 truncate">
                  <span className="block truncate">{d.name}</span>
                  <span className={cn("text-[10px] block truncate", isSelected ? "text-gold-light" : "text-charcoal/70")}>
                    {d.regionName}
                  </span>
                </div>
                {isSelected && <Check className="w-4 h-4 text-gold shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Passions & Themes */}
      <div className="space-y-3">
        <label className="text-xs uppercase tracking-wider text-gold-dark font-semibold font-sans block">
          Travel Passions &amp; Focus
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {AVAILABLE_THEMES.map((theme) => {
            const isSelected = selectedThemes.includes(theme);
            return (
              <button
                key={theme}
                type="button"
                onClick={() => onToggleTheme(theme)}
                className={cn(
                  "p-3 rounded-palace border text-left text-xs font-sans transition-all flex items-center justify-between gap-2",
                  isSelected
                    ? "bg-gold/20 text-indigo font-semibold border-gold shadow-2xs"
                    : "bg-white text-charcoal border-jali/60 hover:border-gold/40"
                )}
              >
                <span>{theme}</span>
                {isSelected && <Sparkles className="w-3.5 h-3.5 text-gold-dark shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Pacing Standard */}
      <div className="space-y-3">
        <label className="text-xs uppercase tracking-wider text-gold-dark font-semibold font-sans block">
          Preferred Travel Pacing
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {PACING_OPTIONS.map((opt) => (
            <button
              key={opt.pace}
              type="button"
              onClick={() => onPaceChange(opt.pace)}
              className={cn(
                "p-4 rounded-palace border text-left transition-all space-y-1 font-sans",
                selectedPace === opt.pace
                  ? "bg-indigo text-marble border-gold shadow-palace-sm"
                  : "bg-white text-indigo border-jali/80 hover:border-gold/50"
              )}
            >
              <span className="font-semibold text-xs block">{opt.label}</span>
              <span className={cn("text-[11px] block leading-relaxed", selectedPace === opt.pace ? "text-marble/80" : "text-charcoal")}>
                {opt.desc}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
