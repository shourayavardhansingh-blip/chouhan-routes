"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { Destination } from "@/types/content";
import { DESTINATIONS } from "@/data/seedData";
import { calculateCustomRoute } from "@/lib/routeCalculations";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import {
  Clock,
  Car,
  Moon,
  Sparkles,
  ArrowRight,
  Trash2,
  ShieldCheck,
  MapPin,
  RotateCcw,
} from "lucide-react";

interface RouteBuilderHelperProps {
  selectedIds: string[];
  onAddDestination: (id: string) => void;
  onRemoveDestination: (id: string) => void;
  onSetPreset: (ids: string[]) => void;
  onClearAll: () => void;
}

const PRESET_CIRCUITS = [
  {
    name: "The Imperial Classic",
    ids: ["delhi", "agra", "jaipur"],
    description: "Delhi, Agra & Jaipur (6 Nights)",
  },
  {
    name: "Royal Panorama",
    ids: ["delhi", "agra", "jaipur", "jodhpur", "udaipur"],
    description: "The Grand 5-City Heritage Circuit (11 Nights)",
  },
  {
    name: "Thar Desert & Citadel",
    ids: ["jaipur", "bikaner", "jaisalmer", "jodhpur"],
    description: "Palaces, Dunes & Fortresses (9 Nights)",
  },
  {
    name: "Lakes & Leopards",
    ids: ["jaipur", "ranthambore", "udaipur", "jawai", "jodhpur"],
    description: "Wilderness Safaris & Lakeside Sanctuaries (11 Nights)",
  },
];

export function RouteBuilderHelper({
  selectedIds,
  onAddDestination,
  onRemoveDestination,
  onSetPreset,
  onClearAll,
}: RouteBuilderHelperProps) {
  const calculation = useMemo(
    () => calculateCustomRoute(selectedIds),
    [selectedIds]
  );

  const plannerUrl = useMemo(() => {
    const params = new URLSearchParams();
    if (selectedIds.length > 0) {
      params.set("destinations", selectedIds.join(","));
      params.set("nights", calculation.totalNights.toString());
    }
    return `/bespoke-planner?${params.toString()}`;
  }, [selectedIds, calculation.totalNights]);

  return (
    <div className="space-y-6">
      {/* Preset Buttons */}
      <div className="bg-marble p-4 rounded-palace border border-jali/60 space-y-2.5">
        <span className="text-[11px] uppercase tracking-wider text-gold-dark font-semibold font-sans block">
          Curated Circuit Starting Templates:
        </span>
        <div className="flex flex-wrap gap-2">
          {PRESET_CIRCUITS.map((p) => (
            <button
              key={p.name}
              type="button"
              onClick={() => onSetPreset(p.ids)}
              className="px-3 py-1.5 rounded-full text-xs font-sans font-medium bg-haveli hover:bg-gold/20 text-indigo border border-jali/60 hover:border-gold/60 transition-colors"
            >
              {p.name}
            </button>
          ))}
          {selectedIds.length > 0 && (
            <button
              type="button"
              onClick={onClearAll}
              className="px-3 py-1.5 rounded-full text-xs font-sans font-medium text-terracotta hover:underline ml-auto flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Selected Stops Sequence */}
      <div className="bg-marble p-6 rounded-palace-lg border border-jali/80 shadow-palace-sm space-y-5">
        <div className="flex items-center justify-between border-b border-jali/60 pb-3">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-gold-dark" />
            <h3 className="text-lg font-serif text-indigo font-medium">
              Your Custom Route ({calculation.orderedStops.length} Stops)
            </h3>
          </div>
          {calculation.orderedStops.length > 0 && (
            <Badge variant="gold" size="sm">
              {calculation.recommendedPace}
            </Badge>
          )}
        </div>

        {calculation.orderedStops.length === 0 ? (
          <div className="py-8 text-center space-y-2">
            <p className="text-sm font-serif text-indigo">
              Select destinations from the map or quick presets above.
            </p>
            <p className="text-xs text-charcoal font-sans">
              Our route builder will calculate optimal driving routes, transfer times, and recommended luxury nights.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Step Sequence List */}
            <ol className="space-y-2.5">
              {calculation.orderedStops.map((stop, idx) => (
                <li
                  key={stop.destinationId}
                  className="flex items-center justify-between p-3 rounded-palace bg-haveli/70 border border-jali/50 text-xs font-sans"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-indigo text-marble flex items-center justify-center font-bold text-[10px]">
                      {idx + 1}
                    </span>
                    <div>
                      <span className="font-serif text-sm font-semibold text-indigo block">
                        {stop.destinationName}
                      </span>
                      <span className="text-[11px] text-charcoal flex items-center gap-1">
                        <Moon className="w-3 h-3 text-gold" />
                        {stop.nights} Nights Recommended Sanctuary Stay
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onRemoveDestination(stop.destinationId)}
                    className="text-charcoal/60 hover:text-terracotta p-1 focus:outline-none transition-colors"
                    title={`Remove ${stop.destinationName}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </li>
              ))}
            </ol>

            {/* Calculated Metrics Summary */}
            <div className="grid grid-cols-3 gap-3 p-4 rounded-palace bg-indigo text-marble border border-indigo-light text-center">
              <div className="space-y-0.5">
                <span className="text-[10px] uppercase tracking-widest text-gold-light font-sans flex items-center justify-center gap-1">
                  <Moon className="w-3 h-3" /> Nights
                </span>
                <span className="text-lg font-serif font-bold text-marble">
                  {calculation.totalNights} Nights
                </span>
              </div>

              <div className="space-y-0.5">
                <span className="text-[10px] uppercase tracking-widest text-gold-light font-sans flex items-center justify-center gap-1">
                  <Car className="w-3 h-3" /> Road Dist.
                </span>
                <span className="text-lg font-serif font-bold text-marble">
                  ~{calculation.totalDistanceKm} km
                </span>
              </div>

              <div className="space-y-0.5">
                <span className="text-[10px] uppercase tracking-widest text-gold-light font-sans flex items-center justify-center gap-1">
                  <Clock className="w-3 h-3" /> Drive Time
                </span>
                <span className="text-lg font-serif font-bold text-marble">
                  ~{calculation.totalDrivingHours} hrs
                </span>
              </div>
            </div>

            {/* Transfer Segments with En-Route Pauses */}
            {calculation.segments.length > 0 && (
              <div className="space-y-2 pt-2">
                <span className="text-[11px] uppercase tracking-wider text-charcoal font-semibold font-sans block">
                  Private Vehicle Transfer Breakdown:
                </span>
                <div className="space-y-2">
                  {calculation.segments.map((seg, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-palace bg-white border border-jali/60 text-xs font-sans space-y-1"
                    >
                      <div className="flex items-center justify-between font-medium text-indigo">
                        <span>
                          {seg.from} &rarr; {seg.to}
                        </span>
                        <span className="text-charcoal font-normal text-[11px]">
                          ~{seg.distanceKm} km ({seg.drivingHours} hrs)
                        </span>
                      </div>
                      {seg.recommendedStop && (
                        <p className="text-[11px] text-gold-dark flex items-center gap-1.5 font-medium">
                          <Sparkles className="w-3 h-3 shrink-0" />
                          <span>Curated En-Route Pause: {seg.recommendedStop}</span>
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* CTA: Transfer to Bespoke Planner */}
            <div className="pt-3">
              <Link href={plannerUrl} className="block">
                <Button
                  variant="gold"
                  size="lg"
                  className="w-full justify-center text-sm font-semibold text-indigo shadow-palace-md"
                >
                  <span>Request Bespoke Proposal For This Route</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
