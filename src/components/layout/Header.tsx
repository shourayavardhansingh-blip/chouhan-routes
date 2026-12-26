"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { TravelCurrency } from "@/types/content";
import { useCurrency } from "@/context/CurrencyContext";
import { siteConfig } from "@/data/siteConfig";
import { Button } from "@/components/ui/Button";
import { MegaMenu } from "./MegaMenu";
import { MobileNav } from "./MobileNav";
import {
  Menu,
  ChevronDown,
  Phone,
  MessageCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface HeaderProps {
  currentCurrency?: TravelCurrency;
  onCurrencyChange?: (c: TravelCurrency) => void;
}

export function Header({
  currentCurrency,
  onCurrencyChange,
}: HeaderProps = {}) {
  const { currency: contextCurrency, setCurrency: setContextCurrency } = useCurrency();
  const currency = currentCurrency || contextCurrency;

  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCurrencySelect = (c: TravelCurrency) => {
    setContextCurrency(c);
    onCurrencyChange?.(c);
  };

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300">
      {/* Top Utility Reassurance Strip (Mobile & Desktop) */}
      <div className="bg-indigo text-marble/90 text-[11px] py-1 px-3 sm:px-6 border-b border-indigo-light">
        <div className="max-w-7xl mx-auto flex items-center justify-between font-sans">
          <div className="hidden md:flex items-center gap-3">
            <span className="text-gold tracking-wider uppercase font-semibold text-[10px] whitespace-nowrap">
              Royal Host of Rajasthan &amp; The Golden Triangle
            </span>
          </div>

          <div className="flex items-center justify-between md:justify-end w-full md:w-auto gap-3 sm:gap-5">
            <div className="flex items-center gap-3 sm:gap-4">
              <a
                href={`${siteConfig.whatsappLink}?text=Hello%20Chouhan%20Travels`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-gold transition-colors whitespace-nowrap"
                aria-label="Direct WhatsApp Concierge"
              >
                <MessageCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span className="text-[10px] sm:text-[11px]">WhatsApp</span>
              </a>

              <a
                href={`tel:${siteConfig.phoneTel}`}
                className="flex items-center gap-1.5 hover:text-gold transition-colors whitespace-nowrap"
                aria-label="Specialist Phone Call"
              >
                <Phone className="w-3.5 h-3.5 text-gold shrink-0" />
                <span className="hidden sm:inline text-[10px] sm:text-[11px]">{siteConfig.phoneDisplay}</span>
                <span className="inline sm:hidden text-[10px]">Call</span>
              </a>
            </div>

            {/* Currency Selector */}
            <div className="flex items-center gap-1 border-l border-jali/30 pl-2.5 sm:pl-4">
              {(["INR", "USD", "EUR", "GBP"] as TravelCurrency[]).map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={currency === c}
                  onClick={() => handleCurrencySelect(c)}
                  className={cn(
                    "px-1.5 py-0.5 rounded text-[10px] font-semibold transition-colors focus:outline-none focus:ring-1 focus:ring-gold",
                    currency === c
                      ? "bg-gold text-indigo"
                      : "text-marble/70 hover:text-marble"
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={cn(
          "w-full transition-all duration-300 border-b",
          isScrolled
            ? "bg-marble/95 backdrop-blur-md shadow-palace-sm border-jali/80 py-3"
            : "bg-marble border-jali/40 py-4"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4 lg:gap-6 xl:gap-8">
          {/* Brand Logo */}
          <Link href="/" className="group flex flex-col focus:outline-none shrink-0 min-w-0">
            <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.18em] text-gold-dark font-semibold font-sans whitespace-nowrap">
              Royal Rajasthan Journeys
            </span>
            <span className="text-xl sm:text-2xl md:text-3xl font-serif font-medium text-indigo tracking-tight group-hover:text-terracotta transition-colors whitespace-nowrap">
              Chouhan Travels
            </span>
            <span className="text-[11px] sm:text-xs font-serif font-normal text-black leading-tight mt-0.5 whitespace-nowrap">
              Every Journey Has a <strong className="font-bold text-black">Route</strong>.
            </span>
          </Link>

          {/* Desktop Nav Links (Visible on all PCs / laptops starting at lg 1024px) */}
          <nav className="hidden lg:flex items-center gap-3.5 xl:gap-6 2xl:gap-7 text-xs font-sans font-medium uppercase tracking-wider text-indigo">
            <div
              className="relative"
              onMouseEnter={() => setIsMegaMenuOpen(true)}
            >
              <button
                type="button"
                className="flex items-center gap-1 hover:text-terracotta transition-colors py-2 focus:outline-none font-sans text-xs font-medium uppercase tracking-wider text-indigo whitespace-nowrap"
              >
                <span>Destinations</span>
                <ChevronDown className="w-3.5 h-3.5 text-charcoal shrink-0" />
              </button>
            </div>

            <Link
              href="/tours"
              className="hover:text-terracotta transition-colors py-2 whitespace-nowrap"
            >
              Tours
            </Link>

            <Link
              href="/tours/route-builder"
              className="hover:text-terracotta transition-colors py-2 whitespace-nowrap"
            >
              Route Builder
            </Link>

            <Link
              href="/stays"
              className="hover:text-terracotta transition-colors py-2 whitespace-nowrap"
            >
              Stays
            </Link>

            <Link
              href="/experiences"
              className="hover:text-terracotta transition-colors py-2 whitespace-nowrap"
            >
              Experiences
            </Link>

            <Link
              href="/planning-guide"
              className="hover:text-terracotta transition-colors py-2 whitespace-nowrap"
            >
              Guides
            </Link>

            <Link
              href="/about"
              className="hover:text-terracotta transition-colors py-2 whitespace-nowrap"
            >
              About
            </Link>
          </nav>

          {/* Desktop Right CTA (Visible on all PCs starting at lg 1024px) */}
          <div className="hidden lg:flex items-center shrink-0 ml-4 xl:ml-6">
            <Link href="/bespoke-planner">
              <Button variant="primary" size="sm" className="whitespace-nowrap px-4 xl:px-5">
                Plan Your Journey
              </Button>
            </Link>
          </div>

          {/* Mobile Action Icons + Hamburger Button */}
          <div className="flex items-center gap-2 lg:hidden shrink-0">
            <a
              href={`${siteConfig.whatsappLink}?text=Hello%20Chouhan%20Travels`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 flex items-center justify-center rounded-palace border border-jali/80 text-emerald-600 hover:text-emerald-700 hover:border-emerald-400 focus:outline-none transition-colors"
              aria-label="Direct WhatsApp Concierge"
            >
              <MessageCircle className="w-5 h-5 text-emerald-600 shrink-0" />
            </a>
            <button
              onClick={() => setIsMobileNavOpen(true)}
              className="w-11 h-11 flex items-center justify-center rounded-palace border border-jali/80 text-indigo hover:text-gold hover:border-gold/60 focus:outline-none transition-colors"
              aria-label="Open mobile navigation"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {/* MegaMenu Dropdown */}
      <MegaMenu
        isOpen={isMegaMenuOpen}
        onClose={() => setIsMegaMenuOpen(false)}
      />

      {/* Mobile Nav Drawer */}
      <MobileNav
        isOpen={isMobileNavOpen}
        onClose={() => setIsMobileNavOpen(false)}
        currency={currency}
        onCurrencyChange={handleCurrencySelect}
      />
    </header>
  );
}
