"use client";

import React from "react";
import Link from "next/link";
import { Tour, TravelCurrency } from "@/types/content";
import { useCurrency } from "@/context/CurrencyContext";
import { getPriceForCurrency } from "@/data/tourPricing";
import { siteConfig } from "@/data/siteConfig";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  ShieldCheck,
  FileText,
  Phone,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { showPlaceholders } from "@/env";

interface StickyBookingCardProps {
  tour: Tour;
}

export function StickyBookingCard({ tour }: StickyBookingCardProps) {
  const { currency, setCurrency, formatPrice } = useCurrency();

  const exactAmount = getPriceForCurrency(tour.fromPrice, currency);
  const formattedPriceWithSymbol = formatPrice(exactAmount, currency);

  return (
    <div className="sticky top-28 bg-marble rounded-palace-lg border-2 border-gold/40 shadow-palace-lg p-6 space-y-6">
      {/* Price Display & Currency Switcher */}
      <div className="space-y-3 border-b border-jali/60 pb-5">
        <div className="flex items-center justify-between">
          <span className="text-[10px] uppercase tracking-widest text-gold-dark font-semibold font-sans">
            Private Luxury Circuit
          </span>

          {/* Currency Toggle Buttons */}
          <div className="flex items-center gap-1 bg-haveli p-0.5 rounded-palace border border-jali/60">
            {(["INR", "USD", "EUR", "GBP"] as TravelCurrency[]).map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={currency === c}
                onClick={() => setCurrency(c)}
                className={cn(
                  "px-2 py-0.5 rounded text-[10px] font-sans font-semibold transition-colors focus:outline-none focus:ring-1 focus:ring-gold",
                  currency === c
                    ? "bg-indigo text-gold shadow-2xs"
                    : "text-charcoal/70 hover:text-indigo"
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-xs text-charcoal font-sans font-medium">From</span>
            <span className="text-3xl sm:text-4xl font-serif text-indigo font-bold tracking-tight">
              {formattedPriceWithSymbol}
            </span>
            <span className="text-xs text-charcoal/80 font-sans">Per Person – Twin Sharing</span>
          </div>

          <p className="text-[10px] text-charcoal/60 italic leading-tight pt-1">
            Approximate, based on indicative rates. Final price confirmed in your proposal.
          </p>

          <p className="text-[11px] text-charcoal/80 font-sans leading-tight pt-1.5">
            {tour.pricingNote || "Based on twin-share in premier palace suites."}
          </p>
        </div>
      </div>

      {/* Circuit Parameters Checklist */}
      <div className="space-y-3 text-xs font-sans text-charcoal">
        <div className="flex items-center justify-between py-1 border-b border-jali/30">
          <span className="text-charcoal/70 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-gold-dark" /> Duration:
          </span>
          <span className="font-semibold text-indigo">
            {tour.durationDays} Days / {tour.durationNights} Nights
          </span>
        </div>

        <div className="flex items-center justify-between py-1 border-b border-jali/30">
          <span className="text-charcoal/70 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-gold-dark" /> Pacing:
          </span>
          <span className="font-semibold text-indigo">{tour.pace}</span>
        </div>

        <div className="flex items-center justify-between py-1 border-b border-jali/30">
          <span className="text-charcoal/70 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-gold-dark" /> Route Axis:
          </span>
          <span className="font-semibold text-indigo">
            {tour.startCity} &rarr; {tour.endCity}
          </span>
        </div>

        <div className="flex items-center justify-between py-1 border-b border-jali/30">
          <span className="text-charcoal/70 flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-gold-dark" /> Party Format:
          </span>
          <span className="font-semibold text-indigo">Strictly Private (1–8 Guests)</span>
        </div>
      </div>

      {/* Booking Actions */}
      <div className="space-y-2.5 pt-1">
        <Link
          href={`/bespoke-planner?tour=${tour.slug}&currency=${currency}`}
          className="block"
        >
          <Button
            variant="gold"
            size="lg"
            className="w-full justify-center text-sm font-semibold text-indigo shadow-palace-md"
          >
            Inquire &amp; Customize This Circuit
          </Button>
        </Link>

        {/* Download PDF Lookbook Button */}
        <a
          href={`/api/tours/${tour.slug}/pdf`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-palace bg-haveli hover:bg-gold/15 text-indigo text-xs font-semibold font-sans border border-jali/80 transition-colors"
        >
          <FileText className="w-4 h-4 text-gold-dark" />
          <span>Download Printable PDF Lookbook</span>
        </a>
      </div>

      {/* Direct Specialist Assistance */}
      <div className="pt-4 border-t border-jali/60 space-y-2 text-center">
        <span className="text-[11px] text-charcoal font-sans block">
          Prefer an immediate conversation?
        </span>
        <div className="flex items-center justify-center gap-4 text-xs font-sans">
          <a
            href={`${siteConfig.whatsappLink}?text=Inquiry%20for%20tour`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-emerald-700 hover:underline font-semibold"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </a>
          <span className="text-charcoal/40">&bull;</span>
          <a
            href={`tel:${siteConfig.phoneTel}`}
            className="flex items-center gap-1 text-indigo hover:text-gold-dark font-semibold"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>{siteConfig.phoneDisplay}</span>
          </a>
        </div>
      </div>

      {/* Safe Booking Reassurance */}
      <div className="p-3 rounded-palace bg-white border border-jali/60 flex items-center gap-2.5 text-[11px] text-charcoal font-sans">
        <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
        <span>
          <strong>Flexible Luxury Terms:</strong> Low initial deposit with full cancellation flexibility up to 30 days prior.
        </span>
      </div>
    </div>
  );
}
