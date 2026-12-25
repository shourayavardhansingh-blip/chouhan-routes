import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { BLOG_POSTS } from "@/data/seedData";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Clock, BookOpen, ShieldCheck, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Practical Travel Guides & Journal | Chouhan Travels",
  description:
    "Authoritative guides for international travelers visiting Delhi, Agra, and Rajasthan: visas, health, packing, tipping etiquette, and best seasons.",
};

export default function PlanningGuidePage() {
  return (
    <div className="flex flex-col min-h-screen bg-haveli text-indigo">
      {/* 1. HERO HEADER */}
      <section className="bg-gradient-to-b from-[#0F1722] via-[#1A2534] to-[#2B1B18] text-marble py-14 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-[#2C3B4E]">
        <div className="max-w-7xl mx-auto space-y-5">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Travel Guides & Practicalities" },
            ]}
          />

          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-gold/40 text-gold-light text-xs font-semibold uppercase tracking-wider font-sans">
              <BookOpen className="w-3.5 h-3.5 text-gold" />
              <span>Authoritative On-Ground Guidance</span>
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif text-marble font-normal tracking-tight">
              The Chouhan Field Guide: <br />
              <span className="italic font-light text-gold">Clarity, Health &amp; Culture</span>
            </h1>

            <p className="text-xs sm:text-base text-marble/85 font-sans leading-relaxed font-light">
              Clear, candid advice written by our senior specialists for first-time and returning international travelers. Everything you need to know about visas, health protocols, royal etiquette, and restorative pacing.
            </p>
          </div>
        </div>
      </section>

      {/* 2. GUIDES DIRECTORY */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-8">
        <div className="border-b border-jali/60 pb-6 flex items-center justify-between">
          <div>
            <span className="text-xs uppercase tracking-widest text-gold-dark font-semibold font-sans">
              Curated Articles
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif text-indigo">
              All Practical Travel Guides
            </h2>
          </div>
          <span className="text-xs font-sans text-charcoal">
            {BLOG_POSTS.length} Comprehensive Publications
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.id}
              className="group relative p-6 rounded-palace bg-marble border border-jali/70 shadow-palace-sm space-y-4 flex flex-col justify-between hover:border-gold/50 hover:shadow-palace-md transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Badge variant="outline" size="sm" className="bg-white text-indigo text-[10px]">
                    {post.category}
                  </Badge>
                  <span className="text-[11px] text-charcoal flex items-center gap-1 font-sans">
                    <Clock className="w-3 h-3 text-gold-dark" />
                    {post.readTimeMinutes} min read
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-serif text-indigo group-hover:text-terracotta font-medium leading-snug transition-colors">
                  {post.title}
                </h3>

                <p className="text-xs text-charcoal font-sans leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-jali/50 flex items-center justify-between text-xs font-sans">
                <span className="text-charcoal/80">By {post.authorName}</span>
                <span className="font-semibold text-terracotta group-hover:underline flex items-center gap-1">
                  <span>Read Guide</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>

              <Link
                href={`/planning-guide/${post.slug}`}
                className="absolute inset-0 z-10"
                aria-label={`Read ${post.title}`}
              />
            </article>
          ))}
        </div>
      </section>

      {/* 3. CTA */}
      <section className="bg-indigo text-marble py-16 px-4 sm:px-6 lg:px-8 border-t border-indigo-light">
        <div className="max-w-4xl mx-auto text-center space-y-5">
          <h2 className="text-3xl sm:text-4xl font-serif text-marble">
            Have Specific Travel Questions?
          </h2>
          <p className="text-xs sm:text-base text-marble/85 font-sans leading-relaxed max-w-xl mx-auto">
            Our Senior Travel Designers will gladly walk you through visa requirements, medical recommendations, or regional seasonal nuances.
          </p>
          <div className="pt-2">
            <Link href="/bespoke-planner">
              <Button variant="gold" size="lg" className="font-semibold text-indigo">
                Schedule a Consultation
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
