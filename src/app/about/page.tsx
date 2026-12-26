import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { TEAM_MEMBERS } from "@/data/seedData";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Sparkles, ShieldCheck, Heart, Award, ArrowRight, Compass } from "lucide-react";
import { showPlaceholders } from "@/env";

export const metadata: Metadata = {
  title: "About Us & Royal Heritage | Chouhan Travels",
  description:
    "Discover the story of Chouhan Travels: multi-generational Rajasthan hospitality, dedicated ground sovereignty, and responsible luxury travel.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-haveli text-indigo">
      {/* 1. HERO HEADER */}
      <section className="bg-gradient-to-b from-[#0F1722] via-[#1A2534] to-[#2B1B18] text-marble py-14 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-[#2C3B4E]">
        <div className="max-w-7xl mx-auto space-y-5">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "About Chouhan Travels" },
            ]}
          />

          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-gold/40 text-gold-light text-xs font-semibold uppercase tracking-wider font-sans">
              <Compass className="w-3.5 h-3.5 text-gold" />
              <span>Quiet Luxury &bull; Direct Sovereignty</span>
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif text-marble font-normal tracking-tight">
              The Sovereign Host: <br />
              <span className="italic font-light text-gold">Where Rajasthan Is Home</span>
            </h1>

            <p className="text-xs sm:text-base text-marble/85 font-sans leading-relaxed font-light">
              We are not a tech platform or an impersonal London broker subcontracting to anonymous third parties. We are Rajput hosts with deep genealogical roots in Rajasthan, welcoming discerning international travelers to our ancestral home.
            </p>
          </div>
        </div>
      </section>

      {/* 2. THE CHOUHAN PHILOSOPHY */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-12">
        <div className="max-w-3xl space-y-4">
          <span className="text-xs uppercase tracking-widest text-gold-dark font-semibold font-sans">
            Our Purpose
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif text-indigo">
            Hospitality as Sanctuary, Not Transaction
          </h2>
          <p className="text-sm text-charcoal font-sans leading-relaxed">
            For decades, international travelers to India have faced a false dilemma: either submit to large tour groups with rigid, rushed schedules, or endure the logistical anxiety of navigating crowded cities alone. Chouhan Travels was founded to provide the third way: <strong>effortless sanctuary</strong>.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-palace bg-marble border border-jali/70 space-y-3">
            <div className="w-10 h-10 rounded-full bg-gold/15 flex items-center justify-center text-gold-dark">
              <Compass className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-xl text-indigo font-medium">Strict Regional Sovereignty</h3>
            <p className="text-xs text-charcoal font-sans leading-relaxed">
              We operate exclusively in Delhi, Agra, and Rajasthan. By refusing to dilute our focus across the continent, our local connections, palace allocations, and emergency networks are peerless.
            </p>
          </div>

          <div className="p-6 rounded-palace bg-marble border border-jali/70 space-y-3">
            <div className="w-10 h-10 rounded-full bg-gold/15 flex items-center justify-center text-gold-dark">
              <ShieldCheck className="w-5 h-5 text-emerald-700" />
            </div>
            <h3 className="font-serif text-xl text-indigo font-medium">The Purity Standard</h3>
            <p className="text-xs text-charcoal font-sans leading-relaxed">
              Total peace of mind. Vetted dining partners, bottled drinking water in vehicles, clean air-conditioned transport, and support via phone and WhatsApp in every city.
            </p>
          </div>

          <div className="p-6 rounded-palace bg-marble border border-jali/70 space-y-3">
            <div className="w-10 h-10 rounded-full bg-gold/15 flex items-center justify-center text-gold-dark">
              <Heart className="w-5 h-5 text-terracotta" />
            </div>
            <h3 className="font-serif text-xl text-indigo font-medium">Patronage &amp; Conservation</h3>
            <p className="text-xs text-charcoal font-sans leading-relaxed">
              Fair living wages for chauffeurs and hereditary artisans. Elimination of single-use vehicle plastics. Active financial patronage of Shekhawati fresco restoration and Jawai leopard habitats.
            </p>
          </div>
        </div>
      </section>

      {/* 3. SENIOR TRAVEL DESIGNERS */}
      <section className="bg-marble border-t border-jali/60 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="space-y-2 border-b border-jali/60 pb-6">
            <span className="text-xs uppercase tracking-widest text-gold-dark font-semibold font-sans">
              On-Ground Curators
            </span>
            <h2 className="text-3xl font-serif text-indigo">
              Your Senior Travel Designers
            </h2>
            <p className="text-xs sm:text-sm text-charcoal font-sans max-w-2xl leading-relaxed">
              Each guest is assigned a designated specialist who oversees your journey from first conversation through departure.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.id}
                className="p-5 rounded-palace bg-white border border-jali/70 space-y-3 shadow-2xs font-sans"
              >
                <div className="w-12 h-12 rounded-full bg-haveli border border-gold/40 flex items-center justify-center text-indigo font-serif font-bold text-lg">
                  {member.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div>
                  <h3 className="font-serif text-base text-indigo font-semibold">
                    {member.name}
                  </h3>
                  <span className="text-[11px] text-gold-dark font-medium block">
                    {member.role}
                  </span>
                </div>
                <p className="text-xs text-charcoal leading-relaxed">
                  {member.bio}
                </p>
                <div className="text-[11px] text-terracotta font-medium pt-1 border-t border-jali/40">
                  Languages: {member.languagesSpoken.join(", ")}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CTA */}
      <section className="bg-indigo text-marble py-16 px-4 sm:px-6 lg:px-8 border-t border-indigo-light">
        <div className="max-w-4xl mx-auto text-center space-y-5">
          <h2 className="text-3xl sm:text-4xl font-serif text-marble">
            Let Us Host You in Rajasthan
          </h2>
          <p className="text-xs sm:text-base text-marble/85 font-sans leading-relaxed max-w-xl mx-auto">
            Experience India with the ease and intimacy of a royal house guest.
          </p>
          <div className="pt-2">
            <Link href="/bespoke-planner">
              <Button variant="gold" size="lg" className="font-semibold text-indigo">
                Plan Your Private Journey
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
