"use client";

import React from "react";
import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import { MessageCircle, Sparkles } from "lucide-react";

export function StickyEnquiryBar() {
  return (
    <div
      data-testid="sticky-bottom-bar"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-marble/95 backdrop-blur-md border-t border-jali/80 px-4 py-2.5 shadow-palace-lg"
    >
      <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto w-full">
        <a
          href={`${siteConfig.whatsappLink}?text=Hello%20Chouhan%20Travels%2C%20I%20would%20like%20to%20inquire%20about%20a%20private%20tour`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-palace bg-emerald-50 text-emerald-800 border border-emerald-300 text-xs font-semibold shadow-xs transition-colors hover:bg-emerald-100"
          aria-label="Direct WhatsApp Concierge"
        >
          <MessageCircle className="w-4 h-4 text-emerald-600 shrink-0" />
          <span className="truncate">WhatsApp</span>
        </a>

        <Link
          href="/bespoke-planner"
          className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-palace bg-terracotta text-marble text-xs font-semibold shadow-palace-sm active:scale-95 transition-transform hover:bg-terracotta-dark"
        >
          <Sparkles className="w-3.5 h-3.5 text-gold shrink-0" />
          <span className="truncate">Plan Bespoke Trip</span>
        </Link>
      </div>
    </div>
  );
}
