import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { TOURS, DESTINATIONS } from "@/data/seedData";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { DayByDayTimeline } from "@/components/tour-detail/DayByDayTimeline";
import { InclusionsExclusions } from "@/components/tour-detail/InclusionsExclusions";
import { StickyBookingCard } from "@/components/tour-detail/StickyBookingCard";
import { PdfDownloadButton } from "@/components/tour-detail/PdfDownloadButton";
import { HotelShowcase } from "@/components/tour-detail/HotelShowcase";
import { InteractiveRajasthanMap } from "@/components/map/InteractiveRajasthanMap";
import { AccordionItem } from "@/components/ui/Accordion";
import { TourCard } from "@/components/ui/TourCard";
import { TouristTripJsonLd } from "@/components/seo/JsonLd";
import {
  Clock,
  MapPin,
  Calendar,
  Sparkles,
  ShieldCheck,
  Compass,
  FileText,
  Activity,
  CheckCircle2,
} from "lucide-react";
import { showPlaceholders } from "@/env";

interface TourPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return TOURS.map((t) => ({
    slug: t.slug,
  }));
}

export async function generateMetadata({
  params,
}: TourPageProps): Promise<Metadata> {
  const tour = TOURS.find((t) => t.slug === params.slug);
  if (!tour) {
    return {
      title: "Tour Not Found | Chouhan Travels",
    };
  }

  return {
    title: `${tour.title} (${tour.durationDays}D/${tour.durationNights}N) | Chouhan Travels`,
    description: tour.overviewNarrative,
  };
}

export default function TourDetailPage({ params }: TourPageProps) {
  const tour = TOURS.find((t) => t.slug === params.slug);

  if (!tour) {
    notFound();
  }

  // Derive tour destination IDs from day locations
  const tourDestinationIds = Array.from(
    new Set(
      tour.days.map((d) => {
        const matched = DESTINATIONS.find((dest) =>
          d.location.toLowerCase().includes(dest.name.toLowerCase())
        );
        return matched ? matched.id : "";
      }).filter(Boolean)
    )
  );

  // Fallback to primary region destinations if none parsed
  const activeMapIds =
    tourDestinationIds.length > 0
      ? tourDestinationIds
      : DESTINATIONS.filter((d) => tour.regions.includes(d.region))
          .slice(0, 4)
          .map((d) => d.id);

  // Related tours
  const relatedTours = TOURS.filter(
    (t) => t.id !== tour.id && t.regions.some((r) => tour.regions.includes(r))
  ).slice(0, 3);

  return (
    <div className="flex flex-col min-h-screen bg-haveli text-indigo">
      <TouristTripJsonLd tour={tour} />
      {/* 1. HERO SECTION */}
      <section className="bg-gradient-to-b from-[#0B121A] via-[#162333] to-[#251A18] text-marble py-14 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-[#2C3B4E] relative overflow-hidden">
        {tour.heroImage && !tour.heroImage.endsWith(".svg") && (
          <>
            <Image
              src={tour.heroImage}
              alt={tour.title}
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/65 to-black/85 z-[1]" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B121A] via-black/40 to-transparent z-[1]" />
          </>
        )}
        <div className="relative z-10 max-w-7xl mx-auto space-y-6">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Tours & Circuits", href: "/tours" },
              { label: tour.title },
            ]}
          />

          <div className="max-w-4xl space-y-4">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge
                variant="gold"
                size="sm"
                className="font-semibold uppercase tracking-wider text-[10px]"
              >
                {tour.primaryTheme}
              </Badge>
              <Badge
                variant="outline"
                size="sm"
                className="bg-white/10 text-marble/90 border-white/20 text-[10px]"
              >
                {tour.pace}
              </Badge>
              <Badge
                variant="outline"
                size="sm"
                className="bg-white/10 text-marble/90 border-white/20 text-[10px]"
              >
                Physical: {tour.physicalGrade}
              </Badge>
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif text-marble font-normal tracking-tight">
              {tour.title}
            </h1>

            <p className="text-lg sm:text-xl font-serif italic text-gold-light font-light">
              &ldquo;{tour.tagline}&rdquo;
            </p>

            <p className="text-xs sm:text-base text-marble/85 font-sans leading-relaxed font-light max-w-3xl">
              {tour.overviewNarrative}
            </p>
          </div>

          {/* Quick Metrics Strip */}
          <div className="pt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-white/15">
            <div className="space-y-1">
              <span className="text-[10px] uppercase tracking-widest text-gold-light font-semibold font-sans flex items-center gap-1">
                <Clock className="w-3 h-3" /> Duration
              </span>
              <span className="text-base sm:text-lg font-serif text-marble font-medium">
                {tour.durationDays} Days / {tour.durationNights} Nights
              </span>
            </div>

            <div className="space-y-1">
              <span className="text-[10px] uppercase tracking-widest text-gold-light font-semibold font-sans flex items-center gap-1">
                <MapPin className="w-3 h-3" /> Route Corridor
              </span>
              <span className="text-base sm:text-lg font-serif text-marble font-medium">
                {tour.startCity} &rarr; {tour.endCity}
              </span>
            </div>

            <div className="space-y-1">
              <span className="text-[10px] uppercase tracking-widest text-gold-light font-semibold font-sans flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> Pacing Standard
              </span>
              <span className="text-base sm:text-lg font-serif text-marble font-medium">
                {tour.pace}
              </span>
            </div>

            <div className="space-y-1">
              <span className="text-[10px] uppercase tracking-widest text-gold-light font-semibold font-sans flex items-center gap-1">
                <Activity className="w-3 h-3" /> Effort Level
              </span>
              <span className="text-base sm:text-lg font-serif text-marble font-medium">
                {tour.physicalGrade}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DUAL COLUMN WORKSPACE */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Itinerary Content Column (8 Cols) */}
          <div className="lg:col-span-8 space-y-14">
            {/* Interactive Route Map Preview */}
            <div className="space-y-3">
              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-widest text-gold-dark font-semibold font-sans">
                  Geographic Corridor
                </span>
                <h2 className="text-2xl font-serif text-indigo">
                  Interactive Route Map
                </h2>
              </div>
              <InteractiveRajasthanMap
                selectedIds={activeMapIds}
              />
            </div>

            {/* Day-by-Day Timeline */}
            <div className="space-y-4">
              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-widest text-gold-dark font-semibold font-sans">
                  The Daily Rhythm
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif text-indigo">
                  Detailed Day-by-Day Itinerary
                </h2>
              </div>
              <DayByDayTimeline days={tour.days} />
            </div>

            {/* Palace Accommodations Showcase */}
            <HotelShowcase tour={tour} />

            {/* Inclusions & Exclusions */}
            <div className="space-y-4">
              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-widest text-gold-dark font-semibold font-sans">
                  The Sanctuary Moat
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif text-indigo">
                  Inclusions &amp; Operational Standards
                </h2>
              </div>
              <InclusionsExclusions
                signatureInclusions={tour.signatureInclusions}
                standardExclusions={tour.standardExclusions}
                wildlifeDisclaimer={tour.wildlifeDisclaimer}
                monumentNotes={tour.monumentNotes}
                bookingTerms={tour.bookingTerms}
              />
            </div>

            {/* FAQs Accordion */}
            {tour.faqs.length > 0 && (
              <div className="space-y-4">
                <div className="space-y-1 border-b border-jali/60 pb-3">
                  <span className="text-[10px] uppercase tracking-widest text-gold-dark font-semibold font-sans">
                    Essential Practicalities
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-serif text-indigo">
                    Frequently Asked Questions
                  </h2>
                </div>

                <div className="space-y-3">
                  {tour.faqs.map((faq, idx) => (
                    <AccordionItem
                      key={idx}
                      title={faq.question}
                      defaultOpen={idx === 0}
                    >
                      <p className="text-xs sm:text-sm text-charcoal font-sans leading-relaxed">
                        {faq.answer}
                      </p>
                    </AccordionItem>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sticky Booking Card Column (4 Cols) */}
          <div className="lg:col-span-4">
            <StickyBookingCard tour={tour} />
          </div>
        </div>
      </section>

      {/* 3. RELATED TOURS */}
      {relatedTours.length > 0 && (
        <section className="bg-marble border-t border-jali/60 py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-jali/60 pb-6">
              <div className="space-y-1">
                <span className="text-xs uppercase tracking-widest text-gold-dark font-semibold font-sans">
                  Explore Alternatives
                </span>
                <h2 className="text-3xl font-serif text-indigo">
                  Complementary Circuits
                </h2>
              </div>
              <Link href="/tours">
                <Button variant="ghost" size="sm" className="font-semibold text-terracotta">
                  View All Tours &rarr;
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {relatedTours.map((t) => (
                <TourCard key={t.id} tour={t} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. FOOTER CTA */}
      <section className="bg-indigo text-marble py-16 px-4 sm:px-6 lg:px-8 border-t border-indigo-light">
        <div className="max-w-4xl mx-auto text-center space-y-5">
          <h2 className="text-3xl sm:text-4xl font-serif text-marble">
            Ready to Experience {tour.title}?
          </h2>
          <p className="text-xs sm:text-base text-marble/85 font-sans leading-relaxed max-w-xl mx-auto">
            Our travel team will customize this circuit to your preferred dates, party size, and accommodation preferences.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href={`/bespoke-planner?tour=${tour.slug}`}>
              <Button variant="gold" size="lg" className="font-semibold text-indigo">
                Inquire &amp; Customize This Circuit
              </Button>
            </Link>
            <PdfDownloadButton slug={tour.slug} />
          </div>
        </div>
      </section>
    </div>
  );
}
