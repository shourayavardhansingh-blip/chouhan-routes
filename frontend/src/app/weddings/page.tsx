import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Sparkles, Heart, Crown, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Palace Weddings & Private Buyouts | Chouhan Travels",
  description:
    "Exclusive private buyout coordination for weddings, milestone anniversaries, and executive retreats across Rajasthan's living palaces.",
};

export default function WeddingsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-haveli text-indigo">
      {/* 1. HERO HEADER */}
      <section className="bg-gradient-to-b from-[#0F1722] via-[#1A2534] to-[#2B1B18] text-marble py-14 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-[#2C3B4E]">
        <div className="max-w-7xl mx-auto space-y-5">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Weddings & Private Buyouts" },
            ]}
          />

          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-gold/40 text-gold-light text-xs font-semibold uppercase tracking-wider font-sans">
              <Crown className="w-3.5 h-3.5 text-gold" />
              <span>Exclusive Palace Buyouts</span>
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif text-marble font-normal tracking-tight">
              Royal Weddings &amp; Private Buyouts: <br />
              <span className="italic font-light text-gold">An Entire Palace, Solely Yours</span>
            </h1>

            <p className="text-xs sm:text-base text-marble/85 font-sans leading-relaxed font-light">
              For milestone anniversaries, intimate aristocratic nuptials, or private executive retreats. We coordinate complete palace buyouts with private aviation, royal banquet catering, and seamless ground sanctuary.
            </p>
          </div>
        </div>
      </section>

      {/* 2. PILLARS */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-8 rounded-palace bg-marble border border-jali/70 space-y-3">
            <Crown className="w-6 h-6 text-gold-dark" />
            <h3 className="font-serif text-xl text-indigo font-medium">Full Fortress &amp; Haveli Buyouts</h3>
            <p className="text-xs text-charcoal font-sans leading-relaxed">
              Complete closure to the public. Exclusive use of all palace suites, courtyards, terraces, and royal gardens for your guests.
            </p>
          </div>

          <div className="p-8 rounded-palace bg-marble border border-jali/70 space-y-3">
            <Sparkles className="w-6 h-6 text-gold-dark" />
            <h3 className="font-serif text-xl text-indigo font-medium">Bespoke Banquet Curations</h3>
            <p className="text-xs text-charcoal font-sans leading-relaxed">
              Hereditary royal chefs preparing imperial Thali feasts, European sommeliers, and candlelight floral illuminations across lake pavilions.
            </p>
          </div>

          <div className="p-8 rounded-palace bg-marble border border-jali/70 space-y-3">
            <ShieldCheck className="w-6 h-6 text-emerald-700" />
            <h3 className="font-serif text-xl text-indigo font-medium">End-to-End Guest Logistics</h3>
            <p className="text-xs text-charcoal font-sans leading-relaxed">
              Chartered aircraft transfers from Delhi, dedicated executive vehicle fleet for all guests, and on-site hospitality and medical team.
            </p>
          </div>
        </div>

        <div className="text-center pt-6">
          <Link href="/bespoke-planner?theme=Honeymoons%20%26%20Romance">
            <Button variant="gold" size="lg" className="font-semibold text-indigo">
              Inquire Regarding a Private Palace Buyout
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
