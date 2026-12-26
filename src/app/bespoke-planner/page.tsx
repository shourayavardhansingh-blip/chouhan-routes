import React, { Suspense } from "react";
import { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { MultiStepPlanner } from "@/components/planner/MultiStepPlanner";
import { siteConfig } from "@/data/siteConfig";
import { Sparkles, ShieldCheck, Clock, Phone, MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Bespoke Journey Planner | Chouhan Travels",
  description:
    "Design your tailored private journey across Delhi, Agra, and Rajasthan. Customized private palace suites, comfortable private transport, and 24-hour proposal turnaround.",
};

export default function BespokePlannerPage() {
  return (
    <div className="flex flex-col min-h-screen bg-haveli text-indigo">
      {/* 1. HERO HEADER */}
      <section className="bg-gradient-to-b from-[#0F1722] via-[#1A2534] to-[#2B1B18] text-marble py-14 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-[#2C3B4E]">
        <div className="max-w-4xl mx-auto space-y-5 text-center">
          <div className="flex justify-center">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Bespoke Trip Planner" },
              ]}
            />
          </div>

          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-gold/40 text-gold-light text-xs font-semibold uppercase tracking-wider font-sans mx-auto">
              <Sparkles className="w-3.5 h-3.5 text-gold" />
              <span>Tailored Private Sovereign Travel</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-serif text-marble font-normal tracking-tight">
              Begin Your Bespoke Private Journey
            </h1>

            <p className="text-xs sm:text-base text-marble/85 font-sans leading-relaxed font-light max-w-2xl mx-auto">
              Share your preferred rhythm, dates, and interests. Our travel design team will assemble a tailored itinerary proposal with confirmed hotel options within 24 hours.
            </p>
          </div>

          {/* Reassurance Strip */}
          <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-center border-t border-white/15 max-w-2xl mx-auto text-xs font-sans text-marble/80">
            <div className="flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Strictly Private Vehicles</span>
            </div>
            <div className="flex items-center justify-center gap-1.5">
              <Clock className="w-4 h-4 text-gold shrink-0" />
              <span>24h Proposal Turnaround</span>
            </div>
            <div className="flex items-center justify-center gap-1.5">
              <Sparkles className="w-4 h-4 text-gold shrink-0" />
              <span>Zero Commitment Required</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PLANNER WORKSPACE */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full">
        <Suspense
          fallback={
            <div className="p-12 text-center font-serif text-indigo">
              <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin mx-auto mb-3" />
              <p className="text-xs font-sans uppercase tracking-widest text-gold-dark">
                Loading Private Planner...
              </p>
            </div>
          }
        >
          <MultiStepPlanner />
        </Suspense>
      </section>

      {/* 3. ASSISTANCE BANNER */}
      <section className="bg-marble border-t border-jali/60 py-12 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-2xl mx-auto space-y-3 font-sans text-xs">
          <span className="uppercase tracking-widest text-gold-dark font-semibold block">
            Direct Concierge Assistance
          </span>
          <h3 className="text-xl font-serif text-indigo">
            Prefer an immediate consultation with our Lead Travel Designer?
          </h3>
          <div className="pt-2 flex items-center justify-center gap-6">
            <a
              href={`${siteConfig.whatsappLink}?text=Hello%20Chouhan%20Travels`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-emerald-700 hover:underline font-semibold"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp: {siteConfig.whatsapp}</span>
            </a>
            <span className="text-charcoal/40">&bull;</span>
            <a
              href={`tel:${siteConfig.phoneTel}`}
              className="flex items-center gap-1.5 text-indigo hover:text-gold-dark font-semibold"
            >
              <Phone className="w-4 h-4 text-gold-dark" />
              <span>Direct: {siteConfig.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
