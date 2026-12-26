"use client";

import React, { useState } from "react";
import Link from "next/link";
import { TOURS } from "@/data/seedData";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { TourCard } from "@/components/ui/TourCard";
import { User, Bookmark, FileText, Compass, ShieldCheck, Phone, Sparkles } from "lucide-react";

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState<"saved" | "proposals" | "documents">(
    "saved"
  );

  const savedTours = TOURS.slice(0, 3);

  return (
    <div className="flex flex-col min-h-screen bg-haveli text-indigo">
      {/* 1. HERO HEADER */}
      <section className="bg-gradient-to-b from-[#0F1722] via-[#1A2534] to-[#2B1B18] text-marble py-14 px-4 sm:px-6 lg:px-8 border-b border-[#2C3B4E]">
        <div className="max-w-7xl mx-auto space-y-4">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Private Guest Portal" },
            ]}
          />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[10px] uppercase tracking-widest text-gold-light font-semibold font-sans">
                Private Guest Sanctuary
              </span>
              <h1 className="text-3xl sm:text-4xl font-serif text-marble font-normal">
                Guest Portal &amp; Saved Circuits
              </h1>
            </div>

            <div className="flex items-center gap-2">
              <Link href="/bespoke-planner">
                <Button variant="gold" size="sm" className="font-semibold text-indigo text-xs">
                  Plan New Circuit
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PORTAL TABS */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-8">
        <div className="flex items-center gap-3 border-b border-jali/60 pb-3 font-sans text-xs">
          <button
            type="button"
            onClick={() => setActiveTab("saved")}
            className={`pb-2 px-3 font-semibold transition-colors border-b-2 flex items-center gap-2 ${
              activeTab === "saved"
                ? "border-gold text-indigo font-bold"
                : "border-transparent text-charcoal/70 hover:text-indigo"
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span>Saved Circuits ({savedTours.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("proposals")}
            className={`pb-2 px-3 font-semibold transition-colors border-b-2 flex items-center gap-2 ${
              activeTab === "proposals"
                ? "border-gold text-indigo font-bold"
                : "border-transparent text-charcoal/70 hover:text-indigo"
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Custom Route Proposals</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("documents")}
            className={`pb-2 px-3 font-semibold transition-colors border-b-2 flex items-center gap-2 ${
              activeTab === "documents"
                ? "border-gold text-indigo font-bold"
                : "border-transparent text-charcoal/70 hover:text-indigo"
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Travel Vouchers &amp; Lookbooks</span>
          </button>
        </div>

        {/* Tab 1: Saved Circuits */}
        {activeTab === "saved" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {savedTours.map((t) => (
                <TourCard key={t.id} tour={t} />
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Custom Proposals */}
        {activeTab === "proposals" && (
          <div className="p-8 rounded-palace bg-marble border border-jali/80 text-center max-w-md mx-auto space-y-4">
            <Compass className="w-10 h-10 text-gold-dark mx-auto" />
            <h3 className="font-serif text-xl text-indigo">No Active Route Drafts</h3>
            <p className="text-xs text-charcoal font-sans leading-relaxed">
              Use our interactive route builder to design a multi-destination Rajasthan circuit, then save it here for private consultation.
            </p>
            <Link href="/tours/route-builder">
              <Button variant="gold" size="sm" className="font-semibold text-indigo text-xs">
                Open Route Builder Helper
              </Button>
            </Link>
          </div>
        )}

        {/* Tab 3: Documents */}
        {activeTab === "documents" && (
          <div className="space-y-4">
            <div className="p-5 rounded-palace bg-white border border-jali/60 flex items-center justify-between text-xs font-sans">
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-gold-dark" />
                <div>
                  <span className="font-semibold text-indigo block">
                    Chouhan Travels Field Guide &amp; Tipping Manual (PDF)
                  </span>
                  <span className="text-[11px] text-charcoal">
                    Comprehensive cultural guidelines &bull; 1.4 MB
                  </span>
                </div>
              </div>
              <a
                href="/api/tours/grand-circuit-rajasthan/pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" size="sm" className="text-xs">
                  Download Lookbook
                </Button>
              </a>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
