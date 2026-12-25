import React from "react";
import { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PHOTO_CREDITS } from "@/data/photoCredits";
import { Camera, ExternalLink } from "lucide-react";

export const metadata: Metadata = {
  title: "Photo Credits & Image Attribution | Chouhan Travels",
  description:
    "Licensing, copyright attribution, and sources for editorial photography and assets utilized across Chouhan Travels.",
};

export default function PhotoCreditsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-haveli text-indigo">
      {/* 1. HERO HEADER */}
      <section className="bg-gradient-to-b from-[#0F1722] via-[#1A2534] to-[#2B1B18] text-marble py-14 px-4 sm:px-6 lg:px-8 border-b border-[#2C3B4E]">
        <div className="max-w-4xl mx-auto space-y-4">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Photo Credits" },
            ]}
          />

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-gold/40 text-gold-light text-xs font-semibold uppercase tracking-wider font-sans">
            <Camera className="w-3.5 h-3.5 text-gold" />
            <span>Creative Attribution</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-serif text-marble font-normal tracking-tight">
            Photo Credits &amp; Attribution
          </h1>

          <p className="text-xs sm:text-sm text-marble/80 font-sans leading-relaxed max-w-2xl font-light">
            Chouhan Travels respects copyright and intellectual property rights. Below is a comprehensive record of photographers, original sources, and licenses for imagery used across our website.
          </p>
        </div>
      </section>

      {/* 2. CREDITS DIRECTORY */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full">
        <div className="bg-marble p-6 sm:p-8 rounded-palace border border-jali/80 shadow-palace-sm space-y-6">
          <div className="border-b border-jali/60 pb-4">
            <h2 className="text-xl font-serif text-indigo font-medium">
              Attributed Photography &amp; Assets
            </h2>
            <p className="text-xs text-charcoal/70 font-sans mt-1">
              All images under Creative Commons or open licenses are credited in accordance with their respective licensing terms.
            </p>
          </div>

          <ul className="divide-y divide-jali/60">
            {PHOTO_CREDITS.map((credit, index) => (
              <li key={`${credit.file}-${index}`} className="py-4 first:pt-0 last:pb-0 space-y-1.5">
                <div className="text-xs sm:text-sm font-sans text-indigo leading-relaxed">
                  <span className="font-serif font-semibold text-base text-indigo">
                    &ldquo;{credit.title}&rdquo;
                  </span>{" "}
                  by <span className="font-medium text-charcoal">{credit.author}</span>,{" "}
                  <a
                    href={credit.licenseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-terracotta hover:underline font-medium inline-flex items-center gap-0.5"
                  >
                    <span>{credit.license}</span>
                    <ExternalLink className="w-3 h-3 inline-block" />
                  </a>,{" "}
                  <a
                    href={credit.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-terracotta hover:underline font-medium inline-flex items-center gap-0.5"
                  >
                    <span>source</span>
                    <ExternalLink className="w-3 h-3 inline-block" />
                  </a>
                  {credit.note && (
                    <>
                      , <span className="text-charcoal/80 italic">{credit.note}</span>
                    </>
                  )}
                </div>
                <div className="text-[11px] font-mono text-charcoal/60">
                  File: {credit.file}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
