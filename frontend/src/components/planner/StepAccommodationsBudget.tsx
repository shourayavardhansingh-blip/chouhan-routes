"use client";

import React from "react";
import { AccommodationStyle } from "@/types/content";
import { cn } from "@/lib/utils";
import { Bed, ShieldCheck, Sparkles } from "lucide-react";

interface StepAccommodationsBudgetProps {
  accommodationStyle: string;
  onAccommodationStyleChange: (style: string) => void;
  budgetTier: string;
  onBudgetTierChange: (tier: string) => void;
  celebrationType: string;
  onCelebrationTypeChange: (type: string) => void;
  specialRequests: string;
  onSpecialRequestsChange: (req: string) => void;
}

const ACCOMMODATION_STYLES = [
  {
    id: "Grand Living Palaces",
    title: "Grand Living Palaces",
    desc: "Taj Lake Palace, Rambagh Palace, Umaid Bhawan. Historical royal residences with hereditary staff.",
  },
  {
    id: "Historic Royal Havelis",
    title: "Historic Royal Havelis & Boutique Forts",
    desc: "Samode Palace, Rohet Garh, Mihir Garh. High intimacy, frescoed courtyards, noble family hosting.",
  },
  {
    id: "Luxury Wilderness Tented Camps",
    title: "Luxury Wilderness Tented Camps",
    desc: "SUJÁN Sher Bagh, Jawai, Aman-i-Khás. Immersive conservation camps with private jeep safaris.",
  },
  {
    id: "Curated Heritage Blend",
    title: "Curated Heritage Blend (Recommended)",
    desc: "A balanced harmony: opulent living palaces in cities paired with serene wilderness camps.",
  },
];

const BUDGET_TIERS = [
  { id: "$6.5k-$10k", label: "$6,500 – $10,000 pp", desc: "Premier palace rooms, private vehicle & guides" },
  { id: "$10k-$18k", label: "$10,000 – $18,000 pp", desc: "Signature palace suites, luxury tented safaris" },
  { id: "$18k-$35k", label: "$18,000 – $35,000 pp", desc: "Historical royal suites, private pools, dedicated curator" },
  { id: "$35k+", label: "$35,000+ pp (UHNW / Buyout)", desc: "Maharaja Presidential suites, chartered flights" },
];

const CELEBRATIONS = [
  "No specific occasion (Pure leisure)",
  "Significant Wedding Anniversary",
  "Milestone Birthday Celebration",
  "Honeymoon / Romantic Sanctuary",
  "Multi-Generational Family Reunion",
];

export function StepAccommodationsBudget({
  accommodationStyle,
  onAccommodationStyleChange,
  budgetTier,
  onBudgetTierChange,
  celebrationType,
  onCelebrationTypeChange,
  specialRequests,
  onSpecialRequestsChange,
}: StepAccommodationsBudgetProps) {
  return (
    <div className="space-y-8">
      {/* 1. Accommodation Style */}
      <div className="space-y-3">
        <label className="text-xs uppercase tracking-wider text-gold-dark font-semibold font-sans block">
          Step 3 &bull; Preferred Accommodation Category
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {ACCOMMODATION_STYLES.map((acc) => (
            <button
              key={acc.id}
              type="button"
              onClick={() => onAccommodationStyleChange(acc.id)}
              className={cn(
                "p-4 rounded-palace border text-left transition-all space-y-1 font-sans",
                accommodationStyle === acc.id
                  ? "bg-indigo text-marble border-gold shadow-palace-sm"
                  : "bg-white text-indigo border-jali/80 hover:border-gold/50"
              )}
            >
              <div className="flex items-center gap-2">
                <Bed className={cn("w-4 h-4", accommodationStyle === acc.id ? "text-gold" : "text-gold-dark")} />
                <span className="font-semibold text-xs">{acc.title}</span>
              </div>
              <p className={cn("text-[11px] leading-relaxed", accommodationStyle === acc.id ? "text-marble/80" : "text-charcoal")}>
                {acc.desc}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* 2. Budget Tier */}
      <div className="space-y-3">
        <label className="text-xs uppercase tracking-wider text-gold-dark font-semibold font-sans block">
          Investment Tier (Per Person, Excluding International Airfare)
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {BUDGET_TIERS.map((tier) => (
            <button
              key={tier.id}
              type="button"
              onClick={() => onBudgetTierChange(tier.id)}
              className={cn(
                "p-3.5 rounded-palace border text-left transition-all space-y-0.5 font-sans",
                budgetTier === tier.id
                  ? "bg-gold/20 text-indigo font-semibold border-gold shadow-2xs"
                  : "bg-white text-charcoal border-jali/60 hover:border-gold/40"
              )}
            >
              <span className="font-serif text-sm font-bold text-indigo block">
                {tier.label}
              </span>
              <span className="text-[11px] text-charcoal block">
                {tier.desc}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* 3. Celebrations & Special Requests */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-xs uppercase tracking-wider text-gold-dark font-semibold font-sans block">
            Special Occasion / Celebration
          </label>
          <select
            value={celebrationType}
            onChange={(e) => onCelebrationTypeChange(e.target.value)}
            className="w-full px-3 py-2.5 rounded-palace bg-white border border-jali/80 text-xs font-sans text-indigo focus:outline-none focus:border-gold"
          >
            {CELEBRATIONS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-xs uppercase tracking-wider text-gold-dark font-semibold font-sans block">
            Dietary, Mobility or Private Notes
          </label>
          <textarea
            rows={2}
            value={specialRequests}
            onChange={(e) => onSpecialRequestsChange(e.target.value)}
            placeholder="e.g. Vegetarian, ground-floor suites, anniversary dinner on Udaipur lake..."
            className="w-full px-3 py-2 rounded-palace bg-white border border-jali/80 text-xs font-sans text-indigo placeholder:text-charcoal/50 focus:outline-none focus:border-gold"
          />
        </div>
      </div>
    </div>
  );
}
