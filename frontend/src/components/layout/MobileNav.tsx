"use client";

import React from "react";
import Link from "next/link";
import { X, Phone, MessageCircle, Compass, Shield } from "lucide-react";
import { TravelCurrency } from "@/types/content";
import { siteConfig } from "@/data/siteConfig";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
  currency: TravelCurrency;
  onCurrencyChange: (c: TravelCurrency) => void;
}

export function MobileNav({
  isOpen,
  onClose,
  currency,
  onCurrencyChange,
}: MobileNavProps) {
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex justify-end"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-indigo/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="relative w-full max-w-xs bg-marble h-full shadow-palace-lg flex flex-col z-10 overflow-y-auto border-l border-jali/80">
        {/* Drawer Header */}
        <div className="p-5 flex items-center justify-between border-b border-jali/60 bg-haveli/60">
          <div>
            <span className="text-[10px] uppercase tracking-widest text-gold font-semibold block">
              Royal Rajasthan & Golden Triangle
            </span>
            <span className="text-xl font-serif font-semibold text-indigo">
              Chouhan Travels
            </span>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full border border-jali flex items-center justify-center text-charcoal hover:text-indigo focus:outline-none"
            aria-label="Close navigation"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 p-5 space-y-6">
          {/* Main Links */}
          <nav className="space-y-3 font-serif text-lg text-indigo">
            <Link
              href="/"
              onClick={onClose}
              className="block hover:text-terracotta transition-colors py-1 border-b border-jali/30"
            >
              Home
            </Link>
            <Link
              href="/destinations"
              onClick={onClose}
              className="block hover:text-terracotta transition-colors py-1 border-b border-jali/30"
            >
              Destinations & Regions
            </Link>
            <Link
              href="/tours"
              onClick={onClose}
              className="block hover:text-terracotta transition-colors py-1 border-b border-jali/30"
            >
              Curated Tour Itineraries
            </Link>
            <Link
              href="/tours/route-builder"
              onClick={onClose}
              className="flex items-center justify-between hover:text-terracotta transition-colors py-1 border-b border-jali/30 text-gold"
            >
              <span>Route Builder Helper</span>
              <Compass className="w-4 h-4 text-gold" />
            </Link>
            <Link
              href="/stays"
              onClick={onClose}
              className="block hover:text-terracotta transition-colors py-1 border-b border-jali/30"
            >
              Palaces & Wilderness Stays
            </Link>
            <Link
              href="/experiences"
              onClick={onClose}
              className="block hover:text-terracotta transition-colors py-1 border-b border-jali/30"
            >
              Signature Experiences
            </Link>
            <Link
              href="/planning-guide"
              onClick={onClose}
              className="block hover:text-terracotta transition-colors py-1 border-b border-jali/30"
            >
              Planning & Hygiene Guides
            </Link>
            <Link
              href="/about"
              onClick={onClose}
              className="block hover:text-terracotta transition-colors py-1 border-b border-jali/30"
            >
              About & Travel Designers
            </Link>
            <Link
              href="/contact"
              onClick={onClose}
              className="block hover:text-terracotta transition-colors py-1"
            >
              Contact &amp; Inquiries
            </Link>
          </nav>

          {/* Currency Switcher */}
          <div className="pt-4 border-t border-jali/60 space-y-2">
            <span className="text-[11px] uppercase tracking-wider text-charcoal font-sans font-semibold block">
              Display Currency
            </span>
            <div className="grid grid-cols-4 gap-2">
              {(["INR", "USD", "EUR", "GBP"] as TravelCurrency[]).map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={currency === c}
                  onClick={() => onCurrencyChange(c)}
                  className={`py-1.5 text-xs font-semibold rounded-palace border text-center transition-all focus:outline-none focus:ring-1 focus:ring-gold ${
                    currency === c
                      ? "bg-indigo text-marble border-indigo"
                      : "bg-haveli text-indigo border-jali hover:border-gold"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Direct Contacts */}
          <div className="pt-4 border-t border-jali/60 space-y-2.5 text-xs font-sans">
            <a
              href={`${siteConfig.whatsappLink}?text=Hello%20Chouhan%20Travels%2C%20I%20would%20like%20to%20plan%20a%20luxury%20journey`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 p-2.5 rounded-palace bg-emerald-50 text-emerald-800 border border-emerald-200"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="font-medium">Direct WhatsApp: {siteConfig.whatsapp}</span>
            </a>
            <a
              href={`tel:${siteConfig.phoneTel}`}
              className="flex items-center gap-2 p-2.5 rounded-palace bg-haveli text-indigo border border-jali/60"
            >
              <Phone className="w-4 h-4 text-gold shrink-0" />
              <span>Direct Call: {siteConfig.phoneDisplay}</span>
            </a>
          </div>

          {/* Trust Footnote */}
          <div className="flex items-center gap-2 text-[10px] text-charcoal/80 pt-2">
            <Shield className="w-3.5 h-3.5 text-sage shrink-0" />
            <span>Ministry of Tourism & IATO Allied Member</span>
          </div>
        </div>

        {/* Action Button */}
        <div className="p-5 border-t border-jali/60 bg-haveli/60">
          <Link
            href="/bespoke-planner"
            onClick={onClose}
            className="w-full inline-flex items-center justify-center p-3 bg-terracotta text-marble font-medium rounded-palace text-sm shadow-palace-sm hover:bg-terracotta-dark"
          >
            Craft Your Bespoke Journey
          </Link>
        </div>
      </div>
    </div>
  );
}
