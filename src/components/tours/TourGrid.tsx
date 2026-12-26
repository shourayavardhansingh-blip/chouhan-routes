"use client";

import React from "react";
import Link from "next/link";
import { Tour } from "@/types/content";
import { TourCard } from "@/components/ui/TourCard";
import { Button } from "@/components/ui/Button";
import { Compass, Sparkles } from "lucide-react";

interface TourGridProps {
  tours: Tour[];
  onResetFilters: () => void;
}

export function TourGrid({ tours, onResetFilters }: TourGridProps) {
  if (tours.length === 0) {
    return (
      <div className="py-16 px-6 text-center max-w-xl mx-auto space-y-6 bg-marble rounded-palace-lg border border-jali/80 shadow-palace-sm my-8">
        <div className="w-14 h-14 rounded-full bg-haveli border border-gold/40 flex items-center justify-center mx-auto text-gold-dark shadow-2xs">
          <Compass className="w-7 h-7" />
        </div>

        <div className="space-y-2">
          <h3 className="text-2xl font-serif text-indigo">
            No Fixed Circuits Match Your Selected Criteria
          </h3>
          <p className="text-xs sm:text-sm text-charcoal font-sans leading-relaxed">
            At Chouhan Travels, every itinerary is entirely bespoke. Even if a pre-packaged circuit doesn’t meet your precise duration or thematic balance, our Senior Travel Designers will custom craft one for you.
          </p>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link href="/bespoke-planner">
            <Button variant="gold" size="md" className="font-semibold text-indigo text-xs">
              <Sparkles className="w-3.5 h-3.5 mr-1.5" />
              Design a Custom Journey
            </Button>
          </Link>
          <Button
            variant="outline"
            size="md"
            onClick={onResetFilters}
            className="text-xs border-jali/80 hover:bg-haveli"
          >
            Clear Filters &amp; View All Tours
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {tours.map((tour) => (
        <TourCard key={tour.id} tour={tour} />
      ))}
    </div>
  );
}
