"use client";

import React from "react";
import { X } from "lucide-react";

interface ActiveFilterPillsProps {
  selectedRegion: string;
  selectedDuration: string;
  selectedTheme: string;
  selectedPace: string;
  searchQuery: string;
  onClearRegion: () => void;
  onClearDuration: () => void;
  onClearTheme: () => void;
  onClearPace: () => void;
  onClearSearch: () => void;
  onClearAll: () => void;
}

export function ActiveFilterPills({
  selectedRegion,
  selectedDuration,
  selectedTheme,
  selectedPace,
  searchQuery,
  onClearRegion,
  onClearDuration,
  onClearTheme,
  onClearPace,
  onClearSearch,
  onClearAll,
}: ActiveFilterPillsProps) {
  const hasActiveFilters =
    selectedRegion !== "all" ||
    selectedDuration !== "all" ||
    selectedTheme !== "all" ||
    selectedPace !== "all" ||
    searchQuery.trim().length > 0;

  if (!hasActiveFilters) return null;

  return (
    <div className="flex items-center gap-2 flex-wrap pt-2">
      <span className="text-xs font-semibold text-charcoal font-sans">
        Active Filters:
      </span>

      {searchQuery && (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs bg-indigo text-marble font-sans">
          <span>Search: &ldquo;{searchQuery}&rdquo;</span>
          <button
            type="button"
            onClick={onClearSearch}
            className="hover:text-gold transition-colors focus:outline-none"
            aria-label="Clear search query"
          >
            <X className="w-3 h-3" />
          </button>
        </span>
      )}

      {selectedRegion !== "all" && (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs bg-haveli text-indigo border border-jali/80 font-sans">
          <span>Region: {selectedRegion}</span>
          <button
            type="button"
            onClick={onClearRegion}
            className="hover:text-terracotta transition-colors focus:outline-none"
            aria-label="Clear region filter"
          >
            <X className="w-3 h-3" />
          </button>
        </span>
      )}

      {selectedDuration !== "all" && (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs bg-haveli text-indigo border border-jali/80 font-sans">
          <span>Duration: {selectedDuration}</span>
          <button
            type="button"
            onClick={onClearDuration}
            className="hover:text-terracotta transition-colors focus:outline-none"
            aria-label="Clear duration filter"
          >
            <X className="w-3 h-3" />
          </button>
        </span>
      )}

      {selectedTheme !== "all" && (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs bg-haveli text-indigo border border-jali/80 font-sans">
          <span>Theme: {selectedTheme}</span>
          <button
            type="button"
            onClick={onClearTheme}
            className="hover:text-terracotta transition-colors focus:outline-none"
            aria-label="Clear theme filter"
          >
            <X className="w-3 h-3" />
          </button>
        </span>
      )}

      {selectedPace !== "all" && (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs bg-haveli text-indigo border border-jali/80 font-sans">
          <span>Pace: {selectedPace}</span>
          <button
            type="button"
            onClick={onClearPace}
            className="hover:text-terracotta transition-colors focus:outline-none"
            aria-label="Clear pace filter"
          >
            <X className="w-3 h-3" />
          </button>
        </span>
      )}

      <button
        type="button"
        onClick={onClearAll}
        className="text-xs text-terracotta hover:underline font-sans font-medium ml-2"
      >
        Reset All
      </button>
    </div>
  );
}
