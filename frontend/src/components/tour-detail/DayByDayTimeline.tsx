"use client";

import React, { useState } from "react";
import { ItineraryDay } from "@/types/content";
import { ChevronDown, MapPin, Car, Coffee, Bed, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

interface DayByDayTimelineProps {
  days: ItineraryDay[];
}

export function DayByDayTimeline({ days }: DayByDayTimelineProps) {
  // By default open the first two days
  const [openDays, setOpenDays] = useState<number[]>([1, 2]);

  const toggleDay = (dayNum: number) => {
    setOpenDays((prev) =>
      prev.includes(dayNum) ? prev.filter((d) => d !== dayNum) : [...prev, dayNum]
    );
  };

  const handleExpandAll = () => {
    setOpenDays(days.map((d) => d.dayNumber));
  };

  const handleCollapseAll = () => {
    setOpenDays([]);
  };

  return (
    <div className="space-y-6">
      {/* Header with expand/collapse toggles */}
      <div className="flex items-center justify-between border-b border-jali/60 pb-3">
        <span className="text-xs font-sans text-charcoal font-medium">
          {days.length} Days of Curated Private Journey
        </span>
        <div className="flex items-center gap-3 text-xs font-sans">
          <button
            type="button"
            onClick={handleExpandAll}
            className="text-gold-dark hover:underline font-medium"
          >
            Expand All
          </button>
          <span className="text-charcoal/40">&bull;</span>
          <button
            type="button"
            onClick={handleCollapseAll}
            className="text-charcoal hover:underline"
          >
            Collapse All
          </button>
        </div>
      </div>

      {/* Timeline List */}
      <div className="space-y-4">
        {days.map((day) => {
          const isOpen = openDays.includes(day.dayNumber);

          return (
            <div
              key={day.dayNumber}
              className={cn(
                "border rounded-palace-md bg-marble transition-all duration-300 overflow-hidden",
                isOpen
                  ? "border-gold/50 shadow-palace-sm"
                  : "border-jali/60 hover:border-gold/30"
              )}
            >
              {/* Accordion Trigger Header */}
              <button
                type="button"
                onClick={() => toggleDay(day.dayNumber)}
                className="w-full text-left p-4 sm:p-5 flex items-start sm:items-center justify-between gap-4 focus:outline-none"
                aria-expanded={isOpen}
              >
                <div className="flex items-start sm:items-center gap-3.5">
                  <span className="shrink-0 w-8 h-8 rounded-full bg-indigo text-gold flex items-center justify-center font-bold text-xs font-sans">
                    D{day.dayNumber}
                  </span>
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[10px] uppercase tracking-wider font-sans font-semibold text-gold-dark flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {day.location}
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-serif text-indigo font-medium">
                      {day.title}
                    </h3>
                  </div>
                </div>

                <div className="shrink-0 flex items-center gap-2">
                  <span className="hidden sm:inline text-[11px] text-charcoal/70 font-sans">
                    {day.hotelName}
                  </span>
                  <div
                    className={cn(
                      "w-7 h-7 rounded-full bg-haveli flex items-center justify-center text-charcoal transition-transform duration-300",
                      isOpen ? "rotate-180 text-gold-dark" : ""
                    )}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </div>
              </button>

              {/* Collapsible Content Body */}
              {isOpen && (
                <div className="px-4 sm:px-5 pb-5 pt-1 space-y-4 border-t border-jali/40 text-xs sm:text-sm font-sans text-charcoal">
                  {/* Segmented Day Narratives */}
                  <div className="space-y-3 pt-2">
                    {day.morningNarrative && (
                      <div className="space-y-1">
                        <span className="font-semibold text-indigo uppercase text-[10px] tracking-wider block">
                          Morning:
                        </span>
                        <p className="leading-relaxed text-charcoal">
                          {day.morningNarrative}
                        </p>
                      </div>
                    )}

                    {day.afternoonNarrative && (
                      <div className="space-y-1">
                        <span className="font-semibold text-indigo uppercase text-[10px] tracking-wider block">
                          Afternoon:
                        </span>
                        <p className="leading-relaxed text-charcoal">
                          {day.afternoonNarrative}
                        </p>
                      </div>
                    )}

                    {day.eveningNarrative && (
                      <div className="space-y-1">
                        <span className="font-semibold text-indigo uppercase text-[10px] tracking-wider block">
                          Evening:
                        </span>
                        <p className="leading-relaxed text-charcoal">
                          {day.eveningNarrative}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Transfer Details Card if Transfer Occurs */}
                  {day.transferDetails && (
                    <div className="p-3.5 rounded-palace bg-haveli/80 border border-jali/60 space-y-1.5 text-xs">
                      <div className="flex items-center justify-between text-indigo font-medium">
                        <span className="flex items-center gap-1.5">
                          <Car className="w-3.5 h-3.5 text-gold-dark" />
                          <span>
                            Transfer: {day.transferDetails.from} &rarr;{" "}
                            {day.transferDetails.to}
                          </span>
                        </span>
                        <span className="text-[11px] text-charcoal">
                          ~{day.transferDetails.distanceKm} km (
                          {day.transferDetails.durationHours} hrs)
                        </span>
                      </div>
                      <p className="text-[11px] text-charcoal leading-relaxed">
                        {day.transferDetails.comfortNotes}
                      </p>
                    </div>
                  )}

                  {/* Hotel & Inclusions Strip */}
                  <div className="pt-2 border-t border-jali/40 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-1.5 text-indigo">
                      <Bed className="w-3.5 h-3.5 text-gold-dark shrink-0" />
                      <span>
                        <strong>Sanctuary:</strong> {day.hotelName} ({day.hotelRoomTier})
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 text-charcoal">
                      <Coffee className="w-3.5 h-3.5 text-sage shrink-0" />
                      <span>
                        <strong>Meals:</strong>{" "}
                        {day.includedMeals.length > 0
                          ? day.includedMeals.join(", ")
                          : "At your leisure"}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
