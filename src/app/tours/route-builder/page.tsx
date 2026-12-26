"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { InteractiveRajasthanMap } from "@/components/map/InteractiveRajasthanMap";
import { RouteBuilderHelper } from "@/components/map/RouteBuilderHelper";
import { Compass, Sparkles, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function RouteBuilderPage() {
  const [selectedIds, setSelectedIds] = useState<string[]>([
    "delhi",
    "agra",
    "jaipur",
  ]);

  const handleToggleDestination = (id: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  const handleRemoveDestination = (id: string) => {
    setSelectedIds((prev) => prev.filter((item) => item !== id));
  };

  const handleSetPreset = (ids: string[]) => {
    setSelectedIds(ids);
  };

  const handleClearAll = () => {
    setSelectedIds([]);
  };

  return (
    <div className="flex flex-col min-h-screen bg-haveli text-indigo">
      {/* 1. EDITORIAL HERO */}
      <section className="bg-gradient-to-b from-[#0F1722] via-[#1A2534] to-[#2B1B18] text-marble py-14 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-[#2C3B4E]">
        <div className="max-w-7xl mx-auto space-y-5">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Tours & Circuits", href: "/tours" },
              { label: "Route Builder Helper" },
            ]}
          />

          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-gold/40 text-gold-light text-xs font-semibold uppercase tracking-wider font-sans">
              <Compass className="w-3.5 h-3.5 text-gold" />
              <span>Interactive Route Engineering</span>
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif text-marble font-normal tracking-tight">
              Design Your Royal Circuit: <br />
              <span className="italic font-light text-gold">Map, Distance &amp; Restorative Pacing</span>
            </h1>

            <p className="text-xs sm:text-base text-marble/85 font-sans leading-relaxed font-light">
              Select any sequence of imperial cities, lakeside palaces, and wilderness sanctuaries across Delhi, Agra, and Rajasthan. Our route engine calculates road distances, estimated driving hours, and recommended sanctuary nights.
            </p>
          </div>
        </div>
      </section>

      {/* 2. DUAL-PANE ROUTE BUILDER WORKSPACE */}
      <section className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Interactive SVG Map (7 Cols) */}
          <div className="lg:col-span-7 space-y-4">
            <InteractiveRajasthanMap
              selectedIds={selectedIds}
              onToggleDestination={handleToggleDestination}
            />

            <div className="p-4 rounded-palace bg-white border border-jali/60 text-xs font-sans text-charcoal flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>
                  <strong>Private Sovereign Fleet:</strong> Mercedes E-Class, Toyota Vellfire, and luxury Innova vehicles with unlimited sealed mineral water.
                </span>
              </div>
            </div>
          </div>

          {/* Right: Route Calculations & Step Controls (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            <RouteBuilderHelper
              selectedIds={selectedIds}
              onAddDestination={(id) => {
                if (!selectedIds.includes(id)) {
                  setSelectedIds([...selectedIds, id]);
                }
              }}
              onRemoveDestination={handleRemoveDestination}
              onSetPreset={handleSetPreset}
              onClearAll={handleClearAll}
            />
          </div>
        </div>
      </section>

      {/* 3. REASSURANCE FOOTER */}
      <section className="bg-indigo text-marble py-14 px-4 sm:px-6 lg:px-8 border-t border-indigo-light mt-12">
        <div className="max-w-4xl mx-auto text-center space-y-5">
          <h2 className="text-2xl sm:text-3xl font-serif text-marble">
            Prefer a Travel Designer to Plan Everything?
          </h2>
          <p className="text-xs sm:text-sm text-marble/85 font-sans leading-relaxed max-w-xl mx-auto">
            You don’t have to piece your route together yourself. Share your vision and let our Rajasthan specialists build an unhurried, tailor-made private proposal.
          </p>
          <div className="pt-2">
            <Link href="/bespoke-planner">
              <Button variant="gold" size="lg" className="font-semibold text-indigo">
                Speak With a Travel Designer
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
