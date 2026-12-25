"use client";

import React from "react";
import { Users, Calendar, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

interface StepDatesTravellersProps {
  partyType: string;
  onPartyTypeChange: (type: string) => void;
  guestCount: number;
  onGuestCountChange: (count: number) => void;
  travelWindow: string;
  onTravelWindowChange: (window: string) => void;
  durationNights: number;
  onDurationNightsChange: (nights: number) => void;
  flexibleDates: boolean;
  onFlexibleDatesChange: (flex: boolean) => void;
}

const PARTY_TYPES = [
  { id: "Couple", label: "Couple / Romantic", desc: "Private suites, intimate dining, unhurried pacing" },
  { id: "Solo", label: "Solo Discerning Traveler", desc: "Dedicated specialist guide and private transport" },
  { id: "Family with Children", label: "Family with Children", desc: "Interconnecting suites, engaging heritage workshops" },
  { id: "Friends / Private Group", label: "Friends / Private Party", desc: "Chartered royal haveli wings, celebratory feasts" },
];

const SEASONS = [
  "October – November (Autumn / Diwali Festivals)",
  "December – January (Peak Winter Royal Season)",
  "February – March (Pleasant Spring / Holi)",
  "April – May (Pre-Monsoon Wildlife Safaris)",
  "July – September (Lush Monsoon / Mewar Lakes)",
  "Dates Still To Be Determined",
];

export function StepDatesTravellers({
  partyType,
  onPartyTypeChange,
  guestCount,
  onGuestCountChange,
  travelWindow,
  onTravelWindowChange,
  durationNights,
  onDurationNightsChange,
  flexibleDates,
  onFlexibleDatesChange,
}: StepDatesTravellersProps) {
  return (
    <div className="space-y-8">
      {/* 1. Party Format */}
      <div className="space-y-3">
        <label className="text-xs uppercase tracking-wider text-gold-dark font-semibold font-sans block">
          Step 1 &bull; Travel Party Format
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {PARTY_TYPES.map((pt) => (
            <button
              key={pt.id}
              type="button"
              onClick={() => onPartyTypeChange(pt.id)}
              className={cn(
                "p-4 rounded-palace border text-left transition-all duration-300 flex flex-col justify-between font-sans",
                partyType === pt.id
                  ? "bg-indigo text-marble border-gold shadow-palace-sm"
                  : "bg-white text-indigo border-jali/80 hover:border-gold/50"
              )}
            >
              <div className="space-y-1">
                <span className="font-semibold text-sm block">{pt.label}</span>
                <span className={cn("text-xs block", partyType === pt.id ? "text-marble/80" : "text-charcoal")}>
                  {pt.desc}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 2. Guest Count & Duration */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-xs uppercase tracking-wider text-gold-dark font-semibold font-sans block">
            Number of Guests
          </label>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onGuestCountChange(Math.max(1, guestCount - 1))}
              className="w-10 h-10 rounded-palace bg-white border border-jali/80 text-indigo font-bold text-lg flex items-center justify-center hover:bg-haveli"
            >
              -
            </button>
            <span className="w-12 text-center text-lg font-serif font-bold text-indigo">
              {guestCount}
            </span>
            <button
              type="button"
              onClick={() => onGuestCountChange(Math.min(12, guestCount + 1))}
              className="w-10 h-10 rounded-palace bg-white border border-jali/80 text-indigo font-bold text-lg flex items-center justify-center hover:bg-haveli"
            >
              +
            </button>
            <span className="text-xs text-charcoal font-sans">
              ({guestCount === 1 ? "1 Guest" : `${guestCount} Guests in private party`})
            </span>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs uppercase tracking-wider text-gold-dark font-semibold font-sans block">
            Desired Journey Duration (Nights)
          </label>
          <div className="flex items-center gap-3">
            <input
              type="range"
              min="5"
              max="24"
              value={durationNights}
              onChange={(e) => onDurationNightsChange(Number(e.target.value))}
              className="flex-1 accent-[#C59B27] cursor-pointer"
            />
            <span className="w-20 text-center text-base font-serif font-bold text-indigo bg-white px-2.5 py-1 rounded-palace border border-jali/80">
              {durationNights} Nights
            </span>
          </div>
          <span className="text-[11px] text-charcoal font-sans block">
            Recommended for quiet luxury: 8 to 14 nights
          </span>
        </div>
      </div>

      {/* 3. Season / Travel Window */}
      <div className="space-y-3">
        <label className="text-xs uppercase tracking-wider text-gold-dark font-semibold font-sans block">
          Target Travel Window
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {SEASONS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => onTravelWindowChange(s)}
              className={cn(
                "p-3 rounded-palace border text-left text-xs font-sans transition-all",
                travelWindow === s
                  ? "bg-gold/20 text-indigo font-semibold border-gold shadow-2xs"
                  : "bg-white text-charcoal border-jali/60 hover:border-gold/40"
              )}
            >
              {s}
            </button>
          ))}
        </div>

        <label className="flex items-center gap-2 pt-2 text-xs font-sans text-charcoal cursor-pointer">
          <input
            type="checkbox"
            checked={flexibleDates}
            onChange={(e) => onFlexibleDatesChange(e.target.checked)}
            className="rounded border-jali/80 accent-[#C59B27]"
          />
          <span>My travel dates are flexible (&plusmn; 1 to 2 weeks for optimal palace suites)</span>
        </label>
      </div>
    </div>
  );
}
