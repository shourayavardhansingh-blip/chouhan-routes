import React from "react";
import Link from "next/link";
import { Tour } from "@/types/content";
import { HOTELS } from "@/data/seedData";
import { HotelCard } from "@/components/ui/HotelCard";
import { Button } from "@/components/ui/Button";

interface HotelShowcaseProps {
  tour: Tour;
}

export function HotelShowcase({ tour }: HotelShowcaseProps) {
  // Extract unique hotel names mentioned in itinerary days
  const hotelNames = Array.from(new Set(tour.days.map((d) => d.hotelName)));

  // Match with full Hotel seed objects where possible
  const matchedHotels = HOTELS.filter((h) =>
    hotelNames.some(
      (hn) =>
        hn.toLowerCase().includes(h.name.toLowerCase()) ||
        h.name.toLowerCase().includes(hn.toLowerCase())
    )
  );

  // Fallback to top hotels if none strictly matched
  const displayHotels =
    matchedHotels.length > 0 ? matchedHotels : HOTELS.slice(0, 3);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-jali/60 pb-6">
        <div className="space-y-1">
          <span className="text-[10px] uppercase tracking-widest text-gold-dark font-semibold font-sans">
            Living Palaces &amp; Sanctuaries
          </span>
          <h3 className="text-2xl sm:text-3xl font-serif text-indigo">
            Featured Accommodations on This Journey
          </h3>
          <p className="text-xs text-charcoal font-sans max-w-xl leading-relaxed">
            Every night is spent in authentic royal heritage havelis, luxury wilderness camps, or legendary Oberoi and Taj palace suites.
          </p>
        </div>

        <Link href="/stays">
          <Button variant="ghost" size="sm" className="font-semibold text-terracotta text-xs">
            Browse All Palaces &rarr;
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayHotels.map((hotel) => (
          <HotelCard key={hotel.id} hotel={hotel} />
        ))}
      </div>
    </div>
  );
}
