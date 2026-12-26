import React from "react";
import Image from "next/image";
import Link from "next/link";
import fs from "fs";
import path from "path";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { DESTINATIONS, HOTELS, TOURS } from "@/data/seedData";
import { getDestinationImage } from "@/data/destinationImages";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { HotelCard } from "@/components/ui/HotelCard";
import { TourCard } from "@/components/ui/TourCard";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import {
  MapPin,
  Calendar,
  Car,
  Sparkles,
  ShieldCheck,
  Compass,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { showPlaceholders } from "@/env";

interface DestinationPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return DESTINATIONS.map((d) => ({
    slug: d.slug,
  }));
}

export async function generateMetadata({
  params,
}: DestinationPageProps): Promise<Metadata> {
  const destination = DESTINATIONS.find((d) => d.slug === params.slug);
  if (!destination) {
    return {
      title: "Destination Not Found | Chouhan Travels",
    };
  }

  return {
    title: `${destination.name} Luxury Travel Guide | Chouhan Travels`,
    description: destination.description,
  };
}

export default function DestinationDetailPage({ params }: DestinationPageProps) {
  const destination = DESTINATIONS.find((d) => d.slug === params.slug);

  if (!destination) {
    notFound();
  }

  const destinationHotels = HOTELS.filter(
    (h) => h.destinationId === destination.id
  );

  const relatedTours = TOURS.filter(
    (t) =>
      t.regions.includes(destination.region) ||
      t.days.some((day) =>
        day.location.toLowerCase().includes(destination.name.toLowerCase())
      )
  ).slice(0, 3);

  const imageAsset = getDestinationImage(
    destination.slug,
    destination.heroImage,
    destination.name
  );
  const heroSrc =
    destination.heroImage && !destination.heroImage.endsWith(".svg")
      ? destination.heroImage
      : imageAsset.src;
  const isPlaceholderPath = !heroSrc || heroSrc.endsWith(".svg");
  let hasHeroImage = !isPlaceholderPath;
  if (hasHeroImage && heroSrc) {
    try {
      const fullPath = path.join(process.cwd(), "public", heroSrc);
      hasHeroImage = fs.existsSync(fullPath);
    } catch {
      hasHeroImage = false;
    }
  }

  const altText = imageAsset.alt;

  return (
    <div className="flex flex-col min-h-screen bg-haveli text-indigo">
      {/* 1. HERO SECTION */}
      <section className="bg-gradient-to-b from-[#0D1520] via-[#1A2534] to-[#2B1B18] text-marble py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#2C3B4E] relative overflow-hidden">
        {hasHeroImage && heroSrc ? (
          <>
            <Image
              src={heroSrc}
              alt={altText}
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
            {/* Dual gradient overlay for strict WCAG AA text contrast */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/65 to-black/85 z-[1]" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D1520] via-black/40 to-transparent z-[1]" />
          </>
        ) : (
          /* Vector Background Skyline Silhouette */
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-0" />
        )}

        <div className="relative max-w-7xl mx-auto space-y-6 z-10">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Destinations", href: "/destinations" },
              { label: destination.name },
            ]}
          />

          <div className="max-w-3xl space-y-4">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge
                variant="outline"
                className="bg-white/10 text-gold-light border-gold/40 text-xs font-semibold"
              >
                {destination.regionName}
              </Badge>
              <Badge
                variant="outline"
                className="bg-white/5 text-marble/80 border-white/20 text-xs"
              >
                {destination.state}
              </Badge>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif text-marble font-normal tracking-tight">
              {destination.name}
            </h1>

            <p className="text-xl sm:text-2xl font-serif italic text-gold-light font-light">
              &ldquo;{destination.tagline}&rdquo;
            </p>

            <p className="text-sm sm:text-base text-marble/85 font-sans leading-relaxed font-light">
              {destination.description}
            </p>
          </div>

          {/* Quick Metrics Bar */}
          <div className="pt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-white/15">
            <div className="space-y-1">
              <span className="text-[10px] uppercase tracking-widest text-gold-light font-semibold font-sans flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                Best Time to Visit
              </span>
              <span className="text-sm sm:text-base font-serif text-marble font-medium">
                {destination.bestTimeToVisit}
              </span>
            </div>

            <div className="space-y-1">
              <span className="text-[10px] uppercase tracking-widest text-gold-light font-semibold font-sans flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                Coordinates
              </span>
              <span className="text-sm sm:text-base font-serif text-marble font-medium">
                {destination.coordinates.lat.toFixed(4)}&deg; N, {destination.coordinates.lng.toFixed(4)}&deg; E
              </span>
            </div>

            {destination.drivingTimeFromDelhiHours !== undefined && (
              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-widest text-gold-light font-semibold font-sans flex items-center gap-1">
                  <Car className="w-3 h-3" />
                  Driving from Delhi
                </span>
                <span className="text-sm sm:text-base font-serif text-marble font-medium">
                  {destination.drivingTimeFromDelhiHours === 0
                    ? "Base Origin"
                    : `~${destination.drivingTimeFromDelhiHours} Hours`}
                </span>
              </div>
            )}

            {destination.drivingTimeFromJaipurHours !== undefined && (
              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-widest text-gold-light font-semibold font-sans flex items-center gap-1">
                  <Car className="w-3 h-3" />
                  Driving from Jaipur
                </span>
                <span className="text-sm sm:text-base font-serif text-marble font-medium">
                  {destination.drivingTimeFromJaipurHours === 0
                    ? "Base Origin"
                    : `~${destination.drivingTimeFromJaipurHours} Hours`}
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 2. SIGNATURE PRIVATE EXPERIENCES */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-10">
        <div className="space-y-2 border-b border-jali/60 pb-6">
          <span className="text-xs uppercase tracking-widest text-gold-dark font-semibold font-sans">
            Curated Privileges
          </span>
          <h2 className="text-3xl font-serif text-indigo">
            Signature Experiences in {destination.name}
          </h2>
          <p className="text-sm text-charcoal font-sans max-w-2xl leading-relaxed">
            Every excursion is arranged exclusively for your party with private historians, privileged access permissions, and dedicated luxury transport.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {destination.signatureExperiences.map((exp, idx) => (
            <div
              key={idx}
              className="p-6 rounded-palace bg-marble border border-jali/70 shadow-palace-sm space-y-3 hover:border-gold/50 transition-colors"
            >
              <div className="w-9 h-9 rounded-full bg-gold/15 flex items-center justify-center text-gold-dark font-serif font-bold text-sm">
                0{idx + 1}
              </div>
              <h3 className="text-base sm:text-lg font-serif text-indigo font-medium">
                {exp.replace(/\s*\[PLACEHOLDER\]/g, "")}
              </h3>
              <p className="text-xs text-charcoal font-sans leading-relaxed">
                Conducted with vetted specialist guides, unhurried pacing, and private vehicle transfers.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY SECTION (renders only when galleryImages is non-empty) */}
      {destination.galleryImages && destination.galleryImages.length > 0 && (
        <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-8">
          <div className="space-y-2 border-b border-jali/60 pb-6">
            <span className="text-xs uppercase tracking-widest text-gold-dark font-semibold font-sans">
              Visual Gallery
            </span>
            <h2 className="text-3xl font-serif text-indigo">
              {destination.name} Gallery
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {destination.galleryImages.map((img, idx) => (
              <div
                key={idx}
                className="relative aspect-[3/2] rounded-palace overflow-hidden shadow-palace-sm"
              >
                <Image
                  src={img}
                  alt={`${destination.name} gallery image ${idx + 1}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 3. CURATED PALACES & STAYS */}
      {destinationHotels.length > 0 && (
        <section className="bg-marble border-y border-jali/60 py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto space-y-10">
            <div className="space-y-2 border-b border-jali/60 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-xs uppercase tracking-widest text-gold-dark font-semibold font-sans">
                  Sanctuary Portfolio
                </span>
                <h2 className="text-3xl font-serif text-indigo">
                  Curated Stays in {destination.name}
                </h2>
              </div>
              <Link href="/stays">
                <Button variant="ghost" size="sm" className="font-semibold text-terracotta">
                  View All Stays &rarr;
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {destinationHotels.map((hotel) => (
                <HotelCard key={hotel.id} hotel={hotel} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. RECOMMENDED TOURS VISITING THIS DESTINATION */}
      {relatedTours.length > 0 && (
        <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-jali/60 pb-6">
            <div className="space-y-1">
              <span className="text-xs uppercase tracking-widest text-gold-dark font-semibold font-sans">
                Curated Circuits
              </span>
              <h2 className="text-3xl font-serif text-indigo">
                Itineraries Featuring {destination.name}
              </h2>
            </div>
            <Link href="/tours">
              <Button variant="ghost" size="sm" className="font-semibold text-terracotta">
                View All Tours &rarr;
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedTours.map((tour) => (
              <TourCard key={tour.id} tour={tour} />
            ))}
          </div>
        </section>
      )}

      {/* 5. NEARBY ADD-ONS */}
      {destination.nearbyAddons.length > 0 && (
        <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full border-t border-jali/60">
          <div className="bg-white p-6 sm:p-8 rounded-palace border border-jali/60 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <span className="text-xs uppercase tracking-widest text-terracotta font-semibold font-sans">
                Seamless Extensions
              </span>
              <h3 className="text-xl font-serif text-indigo">
                Nearby Excursions &amp; Day Add-Ons
              </h3>
              <p className="text-xs text-charcoal font-sans leading-relaxed">
                Extend your stay in {destination.name} with easy private excursions to:{" "}
                <strong>{destination.nearbyAddons.join(", ")}</strong>.
              </p>
            </div>
            <Link href={`/bespoke-planner?destination=${destination.slug}`}>
              <Button variant="primary" size="sm" className="whitespace-nowrap">
                Include in Custom Route &rarr;
              </Button>
            </Link>
          </div>
        </section>
      )}

      {/* 6. BESPOKE ENQUIRY CTA */}
      <section className="bg-indigo text-marble py-16 px-4 sm:px-6 lg:px-8 border-t border-indigo-light">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-serif text-marble">
            Experience {destination.name} with Chouhan Travels
          </h2>
          <p className="text-sm sm:text-base text-marble/85 font-sans leading-relaxed max-w-2xl mx-auto">
            Let our travel designers weave {destination.name} into a custom private circuit with guaranteed suite allocations and private transport.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href={`/bespoke-planner?destination=${destination.slug}`}>
              <Button variant="gold" size="lg" className="font-semibold text-indigo">
                Plan a Bespoke Trip to {destination.name}
              </Button>
            </Link>
            <Link href="/destinations">
              <Button variant="outline" size="lg" className="border-marble/40 text-marble hover:bg-white/10">
                Browse All Destinations
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
