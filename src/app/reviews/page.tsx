import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { REVIEWS } from "@/data/seedData";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Star, ShieldCheck, Quote, CheckCircle2, Award, Sparkles } from "lucide-react";
import { showPlaceholders } from "@/env";

export const metadata: Metadata = {
  title: "Guest Reviews & Trust Credentials | Chouhan Travels",
  description:
    "Read verified reviews from discerning international guests across the US, UK, and Europe who experienced Delhi, Agra, and Rajasthan with Chouhan Travels.",
};

const CREDENTIALS = [
  {
    title: "Ministry of Tourism",
    sub: "Approved Tour Operator",
    note: "Official recognition from the Government of India",
  },
  {
    title: "IATO Active Member",
    sub: "Indian Association of Tour Operators",
    note: "Apex professional body for inbound luxury tourism",
  },
  {
    title: "ASTA Allied Member",
    sub: "American Society of Travel Advisors",
    note: "Standard of integrity for US travel advisors",
  },
  {
    title: "Condé Nast Traveler",
    sub: "Press Mention & Feature",
    note: "Specialist recognition for Rajasthan palace circuits",
  },
];

export default function ReviewsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-haveli text-indigo">
      {/* 1. HERO HEADER */}
      <section className="bg-gradient-to-b from-[#0F1722] via-[#1A2534] to-[#2B1B18] text-marble py-14 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-[#2C3B4E]">
        <div className="max-w-7xl mx-auto space-y-5">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Guest Testimonials" },
            ]}
          />

          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-gold/40 text-gold-light text-xs font-semibold uppercase tracking-wider font-sans">
              <Star className="w-3.5 h-3.5 text-gold" />
              <span>4.9 / 5.0 Aggregate Guest Rating</span>
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif text-marble font-normal tracking-tight">
              Words From Our Travellers: <br />
              <span className="italic font-light text-gold">Discretion, Care &amp; Royalty</span>
            </h1>

            <p className="text-xs sm:text-base text-marble/85 font-sans leading-relaxed font-light">
              We measure our success not by volume, but by the quiet confidence and peace of mind we deliver to high-net-worth travellers discovering India for the first time or returning for deeper intimacy.
            </p>
          </div>
        </div>
      </section>

      {/* 2. INSTITUTIONAL CREDENTIALS */}
      <section className="bg-marble border-b border-jali/60 py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="text-center space-y-1">
            <span className="text-[10px] uppercase tracking-widest text-gold-dark font-semibold font-sans">
              Institutional Rigour
            </span>
            <h2 className="text-xl font-serif text-indigo">
              Recognized Credentials &amp; Industry Memberships
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CREDENTIALS.map((c, idx) => (
              <div
                key={idx}
                className="p-5 rounded-palace bg-white border border-jali/60 space-y-2 text-center"
              >
                <Award className="w-6 h-6 text-gold-dark mx-auto" />
                <h3 className="font-serif text-base text-indigo font-semibold">
                  {c.title}
                </h3>
                <span className="text-[11px] text-terracotta font-sans font-medium block">
                  {c.sub}
                </span>
                <p className="text-[11px] text-charcoal font-sans leading-tight">
                  {c.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. TESTIMONIALS DIRECTORY */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-8">
        <div className="border-b border-jali/60 pb-6 flex items-center justify-between">
          <div>
            <span className="text-xs uppercase tracking-widest text-gold-dark font-semibold font-sans">
              Verified Reviews
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif text-indigo">
              What Guests Say About Their Journeys
            </h2>
          </div>
          <span className="text-xs font-sans text-charcoal">
            {REVIEWS.length} Verified International Testimonials
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {REVIEWS.map((review) => (
            <div
              key={review.id}
              className="p-6 rounded-palace bg-marble border border-jali/70 shadow-palace-sm space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                {/* 5 Gold Stars */}
                <div className="flex items-center gap-1 text-gold">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                  ))}
                </div>

                <p className="font-serif text-sm sm:text-base text-indigo italic leading-relaxed">
                  &ldquo;{review.comment}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-jali/50 space-y-1 font-sans">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-xs text-indigo">
                    {review.authorName}
                  </span>
                  <span className="text-[10px] uppercase tracking-wider text-charcoal/70">
                    {review.authorLocation}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-charcoal">
                  <span>{review.tourTitle || "Private Rajasthan Circuit"}</span>
                  <span className="text-emerald-700 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    Verified Guest
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. CTA */}
      <section className="bg-indigo text-marble py-16 px-4 sm:px-6 lg:px-8 border-t border-indigo-light">
        <div className="max-w-4xl mx-auto text-center space-y-5">
          <h2 className="text-3xl sm:text-4xl font-serif text-marble">
            Experience the Chouhan Standard Yourself
          </h2>
          <p className="text-xs sm:text-base text-marble/85 font-sans leading-relaxed max-w-xl mx-auto">
            Join discerning guests from across North America and Europe who trust our family to craft their journey.
          </p>
          <div className="pt-2">
            <Link href="/bespoke-planner">
              <Button variant="gold" size="lg" className="font-semibold text-indigo">
                Craft Your Private Journey
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
