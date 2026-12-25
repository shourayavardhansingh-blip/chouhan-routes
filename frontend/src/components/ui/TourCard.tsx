"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Tour, TravelCurrency } from "@/types/content";
import { useCurrency } from "@/context/CurrencyContext";
import { Badge } from "./Badge";
import { PriceBadge } from "./PriceBadge";
import { Button } from "./Button";
import { Clock, MapPin, ShieldCheck, Compass } from "lucide-react";
import { showPlaceholders } from "@/env";

interface TourCardProps {
  tour: Tour;
  currency?: TravelCurrency;
  priority?: boolean;
}

export function TourCard({ tour, currency, priority }: TourCardProps) {
  const { currency: contextCurrency } = useCurrency();
  const activeCurrency = currency || contextCurrency;
  const [imageError, setImageError] = useState(false);
  const hasPhoto = Boolean(
    tour.heroImage && !tour.heroImage.endsWith(".svg") && !imageError
  );

  return (
    <article className="group flex flex-col h-full bg-marble rounded-palace-md overflow-hidden border border-jali/60 hover:border-gold/50 shadow-palace-sm hover:shadow-palace-md transition-all duration-500">
      {/* Media Container */}
      <div className="relative aspect-[16/10] overflow-hidden bg-indigo shrink-0">
        {hasPhoto ? (
          <>
            <Image
              src={tour.heroImage}
              alt={tour.title}
              fill
              priority={priority}
              loading={priority ? undefined : "lazy"}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              onError={() => setImageError(true)}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/30 z-10 pointer-events-none" />
          </>
        ) : (
          <>
            {/* Rich Sandstone Sunset Gradient Backdrop */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#121B24] via-[#241A1C] to-[#8B4826] group-hover:scale-105 transition-transform duration-700 ease-out" />

            {/* Vector Architectural Fortress Horizon */}
            <svg
              className="absolute bottom-0 inset-x-0 w-full h-16 text-[#0A1016]/90 opacity-80"
              viewBox="0 0 300 60"
              fill="currentColor"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path d="M0,60 L0,35 L20,35 L20,30 L25,30 L25,25 C25,22 30,22 30,25 L30,30 L35,30 L35,35 L70,35 L70,28 L75,28 L75,22 C75,18 85,18 85,22 L85,28 L90,28 L90,35 L140,35 L140,25 L145,25 L145,20 C145,16 155,16 155,20 L155,25 L160,25 L160,35 L210,35 L210,30 L215,30 L215,24 C215,20 225,20 225,24 L225,30 L230,30 L230,35 L270,35 L270,26 L275,26 L275,20 C275,16 285,16 285,20 L285,26 L290,26 L290,35 L300,35 L300,60 Z" />
            </svg>

            {/* Center Emblem & Labeled Tag */}
            <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center z-10">
              <div className="w-10 h-10 rounded-full bg-marble/10 border border-gold/40 flex items-center justify-center backdrop-blur-xs mb-1.5 shadow-2xs">
                <Compass className="w-5 h-5 text-gold" />
              </div>
              {showPlaceholders && (
                <span className="text-[9px] uppercase tracking-wider font-sans font-medium text-gold/90 bg-indigo/80 px-2 py-0.5 rounded-full border border-gold/30">
                  [PLACEHOLDER IMAGERY]
                </span>
              )}
              <span className="text-xs font-serif font-medium text-marble/95 mt-1 tracking-wide line-clamp-1">
                {tour.title}
              </span>
            </div>
          </>
        )}

        {/* Floating Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-20">
          <Badge variant="gold" size="sm" className="bg-indigo/90 text-gold border-gold/40 backdrop-blur-xs">
            {tour.durationDays}D / {tour.durationNights}N
          </Badge>
          <Badge variant="sage" size="sm" className="bg-indigo/90 text-sage-light border-sage/40 backdrop-blur-xs">
            {tour.pace}
          </Badge>
        </div>

        {/* Start / End Route Strip */}
        <div className="absolute bottom-2.5 left-3 right-3 flex items-center gap-1.5 text-xs text-marble/90 z-20 font-sans">
          <MapPin className="w-3.5 h-3.5 text-gold shrink-0" />
          <span className="truncate text-[11px] font-medium tracking-wide">
            {tour.startCity} &rarr; {tour.endCity}
          </span>
        </div>
      </div>

      {/* Content Details */}
      <div className="flex flex-col flex-1 p-5 md:p-6 justify-between gap-4">
        <div className="space-y-2">
          <span className="text-[11px] uppercase tracking-widest text-gold-dark font-semibold">
            {tour.primaryTheme}
          </span>
          <h3 className="text-xl md:text-2xl font-serif text-indigo group-hover:text-terracotta transition-colors duration-300 leading-snug">
            <Link href={`/tours/${tour.slug}`} className="focus:outline-none">
              {tour.title}
            </Link>
          </h3>
          <p className="text-xs text-charcoal line-clamp-2 leading-relaxed">
            {tour.tagline}
          </p>
        </div>

        {/* Key Luxury Inclusions Checkpoint */}
        <div className="pt-2 border-t border-jali/50 flex flex-col gap-1.5 text-xs text-charcoal">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-3.5 h-3.5 text-sage shrink-0" />
            <span className="leading-tight">Private Transport &amp; Airport Transfer</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-gold shrink-0" />
            <span className="leading-tight">Premier Palace Suites</span>
          </div>
        </div>

        {/* Pricing and Action Footer */}
        <div className="mt-auto pt-4 border-t border-jali/60 flex flex-col gap-2.5">
          <div className="flex items-baseline justify-between gap-2">
            <PriceBadge prices={tour.fromPrice} currency={activeCurrency} />
            <span className="text-[10px] text-charcoal/80 font-medium text-right leading-tight">
              Per Person – Twin Sharing
            </span>
          </div>
          <p className="text-[9px] text-charcoal/60 italic leading-tight">
            Approximate, based on indicative rates. Final price confirmed in your proposal.
          </p>
          <Link href={`/tours/${tour.slug}`} className="w-full block pt-1">
            <Button
              variant="primary"
              size="sm"
              className="w-full whitespace-nowrap justify-center text-xs font-semibold py-2"
            >
              View Itinerary
            </Button>
          </Link>
        </div>
      </div>
    </article>
  );
}
