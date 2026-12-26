"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ShieldCheck, X } from "lucide-react";

export function CookieConsentBanner() {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("chouhan_cookie_consent");
    if (!consent) {
      // Delay display slightly for smooth page load
      const timer = setTimeout(() => setShowBanner(true), 1200);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, []);

  const handleAcceptAll = () => {
    localStorage.setItem("chouhan_cookie_consent", "all");
    setShowBanner(false);
  };

  const handleAcceptNecessary = () => {
    localStorage.setItem("chouhan_cookie_consent", "necessary");
    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <div
      role="region"
      aria-label="Privacy and Cookie Consent"
      className="fixed bottom-16 sm:bottom-6 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-50 bg-[#0D141C]/95 backdrop-blur-md text-marble p-5 rounded-palace-lg border border-gold/40 shadow-palace-lg space-y-3 font-sans text-xs animate-in fade-in slide-in-from-bottom-4 duration-500"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 text-gold">
          <ShieldCheck className="w-4 h-4 text-gold shrink-0" />
          <span className="font-serif text-sm font-semibold text-marble">
            Privacy &amp; Discretion Standard
          </span>
        </div>
        <button
          type="button"
          onClick={handleAcceptNecessary}
          className="text-marble/60 hover:text-marble focus:outline-none"
          aria-label="Close cookie banner"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <p className="text-[11px] text-marble/85 leading-relaxed">
        We respect your privacy with uncompromising discretion. We use essential cookies to maintain your multi-currency preference and optional anonymous analytics to refine our itineraries.{" "}
        <Link href="/legal/privacy" className="text-gold underline hover:text-gold-light">
          Review our Privacy Policy
        </Link>
        .
      </p>

      <div className="flex items-center gap-2 pt-1">
        <Button
          variant="gold"
          size="sm"
          onClick={handleAcceptAll}
          className="flex-1 justify-center text-indigo font-semibold text-xs py-1.5"
        >
          Accept All
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={handleAcceptNecessary}
          className="flex-1 justify-center border-white/20 text-marble hover:bg-white/10 text-xs py-1.5"
        >
          Essential Only
        </Button>
      </div>
    </div>
  );
}
