import React from "react";
import Link from "next/link";
import { TOURS, DESTINATIONS, HOTELS, REVIEWS } from "@/data/seedData";
import { TourCard } from "@/components/ui/TourCard";
import { DestinationCard } from "@/components/ui/DestinationCard";
import { HotelCard } from "@/components/ui/HotelCard";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { MotionWrapper } from "@/components/motion/MotionWrapper";
import { HeroSlideshow } from "@/components/ui/HeroSlideshow";
import { CarouselContainer } from "@/components/ui/CarouselContainer";
import { showPlaceholders } from "@/env";
import {
  ShieldCheck,
  Sparkles,
  Compass,
  Star,
  Quote,
  Clock,
  MapPin,
  CheckCircle2,
  XCircle,
  Check,
  ArrowRight,
} from "lucide-react";

export default function HomePage() {
  const featuredTours = TOURS.filter((t) => t.isFeatured).slice(0, 4);
  const featuredDestinations = DESTINATIONS.slice(0, 4);
  const featuredHotels = HOTELS.slice(0, 3);

  return (
    <div className="flex flex-col min-h-screen bg-haveli text-indigo selection:bg-gold selection:text-indigo">
      {/* 1. CINEMATIC EDITORIAL HERO SECTION */}
      <section className="relative flex items-center justify-center overflow-x-clip px-4 sm:px-6 lg:px-8 pt-10 pb-14 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24 bg-[#0A111A] text-marble border-b border-[#202D3B]">
        {/* Full-bleed Photo Background Slideshow */}
        <HeroSlideshow />

        <div className="relative max-w-4xl mx-auto text-center space-y-5 sm:space-y-6 z-10 w-full">
          {/* Subtle Royal Brand Badge */}
          <MotionWrapper delayIndex={0}>
            <div
              data-testid="hero-badge"
              className="inline-flex items-center justify-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-gold/40 shadow-palace-sm max-w-full text-center"
            >
              <Sparkles className="w-3.5 h-3.5 text-gold shrink-0" />
              <span className="text-[10px] sm:text-[11px] font-sans font-semibold uppercase tracking-wider text-gold-light text-center leading-normal">
                Royal Host of Rajasthan &amp; The Golden Triangle
              </span>
            </div>
          </MotionWrapper>

          {/* Hero Headline */}
          <MotionWrapper delayIndex={1}>
            <h1
              data-testid="hero-headline"
              className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-serif text-marble font-normal tracking-tight leading-[1.12] text-center"
            >
              Where Princely Dynasties Meet <br />
              <span className="italic font-light text-gold">
                Effortless Sanctuary
              </span>
            </h1>
          </MotionWrapper>

          {/* Hero Subtitle / Body Copy with WCAG AA High Contrast */}
          <MotionWrapper delayIndex={2}>
            <p
              data-testid="hero-paragraph"
              className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-marble/90 font-sans leading-relaxed font-light text-center px-1"
            >
              Bespoke private journeys across Delhi, Agra, Jaipur, and Rajasthan’s living palaces. Curated for discerning international travellers seeking authentic cultural intimacy, verified hygiene, and unhurried peace of mind.
            </p>
          </MotionWrapper>

          {/* Dual-Speed CTAs: Single-line labels with no wrapping */}
          <MotionWrapper delayIndex={1}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2 w-full max-w-md mx-auto">
              <Link href="/bespoke-planner" className="w-full sm:w-auto flex-1">
                <Button
                  data-testid="hero-cta-plan"
                  variant="gold"
                  size="lg"
                  className="w-full shadow-palace-md justify-center whitespace-nowrap text-sm font-bold text-[#080C10] bg-[#E5B537] hover:bg-gold-light"
                >
                  Plan My Journey
                </Button>
              </Link>
              <Link href="/tours" className="w-full sm:w-auto flex-1">
                <Button
                  data-testid="hero-cta-explore"
                  variant="outline"
                  size="lg"
                  className="w-full bg-white/10 border-marble/40 text-marble hover:bg-white/20 backdrop-blur-xs justify-center whitespace-nowrap text-sm font-semibold"
                >
                  Explore Curated Circuits
                </Button>
              </Link>
            </div>
          </MotionWrapper>

          {/* Trust Reassurance Pillars */}
          <MotionWrapper delayIndex={4}>
            <div className="pt-6 sm:pt-8 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 text-center font-sans">
              <div className="flex flex-col items-center justify-center p-3 rounded-palace bg-white/5 backdrop-blur-sm border border-white/10 space-y-1 shadow-2xs">
                <ShieldCheck className="w-4 h-4 text-sage-light shrink-0" />
                <span className="text-xs font-semibold text-marble block">
                  Seamless Arrival
                </span>
                <span className="text-[11px] text-marble/75 block leading-tight">
                  Airport arrival transfer &amp; hotel check-in
                </span>
              </div>

              <div className="flex flex-col items-center justify-center p-3 rounded-palace bg-white/5 backdrop-blur-sm border border-white/10 space-y-1 shadow-2xs">
                <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
                <span className="text-xs font-semibold text-marble block">
                  The Purity Standard
                </span>
                <span className="text-[11px] text-marble/75 block leading-tight">
                  Bottled Drinking Water &amp; Audited Food
                </span>
              </div>

              <div className="flex flex-col items-center justify-center p-3 rounded-palace bg-white/5 backdrop-blur-sm border border-white/10 space-y-1 shadow-2xs">
                <Clock className="w-4 h-4 text-gold shrink-0" />
                <span className="text-xs font-semibold text-marble block">
                  Unhurried Pacing
                </span>
                <span className="text-[11px] text-marble/75 block leading-tight">
                  Multi-night stays &amp; relaxed pacing
                </span>
              </div>

              <div className="flex flex-col items-center justify-center p-3 rounded-palace bg-white/5 backdrop-blur-sm border border-white/10 space-y-1 shadow-2xs">
                <MapPin className="w-4 h-4 text-terracotta-light shrink-0" />
                <span className="text-xs font-semibold text-marble block">
                  Strict Territory Focus
                </span>
                <span className="text-[11px] text-marble/75 block leading-tight">
                  Delhi, Agra &amp; All 5 Rajasthan Regions
                </span>
              </div>
            </div>
          </MotionWrapper>
        </div>
      </section>

      {/* 2. FEATURED TOURS & CIRCUITS (Mobile Horizontal Scroll-Snap Carousel) */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-jali/60 pb-6">
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-widest text-gold-dark font-semibold font-sans">
              Curated Itineraries
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-indigo">
              Signature Rajasthan Circuits
            </h2>
            <p className="text-sm text-charcoal max-w-xl">
              Each itinerary is hand-crafted with unhurried rhythm, iconic palace suites, and comfortable private transport.
            </p>
          </div>
          <Link href="/tours">
            <Button variant="ghost" size="sm" className="font-semibold text-terracotta">
              View All 20 Itineraries &rarr;
            </Button>
          </Link>
        </div>

        <CarouselContainer gridColsClass="sm:grid-cols-2 lg:grid-cols-4">
          {featuredTours.map((tour, index) => (
            <MotionWrapper key={tour.id} delayIndex={index}>
              <TourCard tour={tour} />
            </MotionWrapper>
          ))}
        </CarouselContainer>
      </section>

      {/* 3. CINEMATIC FULL-BLEED IMAGE BAND */}
      <section className="relative w-full py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#0D141C] text-marble overflow-hidden border-y border-[#223142]">
        {/* Sunset Panorama Backdrop Artwork */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D141C] via-[#1A2636]/90 to-[#4A2618]/70" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0D141C] to-transparent" />

        {/* Vector Thar Dune Silhouette */}
        <svg
          className="absolute bottom-0 inset-x-0 w-full h-32 text-[#080D14]/70"
          viewBox="0 0 1440 120"
          fill="currentColor"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0,80 Q360,20 720,70 T1440,40 L1440,120 L0,120 Z" />
        </svg>

        <div className="relative max-w-4xl mx-auto text-center space-y-4 z-10">
          <span className="text-xs uppercase tracking-[0.25em] text-gold-light font-semibold font-sans">
            Thar Desert Frontier &bull; 26.9157&deg; N, 70.9083&deg; E
          </span>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-serif text-marble leading-tight">
            Golden Dunes, Silent Campfires &amp; Princely Solitude
          </h2>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-marble/90 font-sans font-light leading-relaxed">
            Where the Great Thar Desert meets living history. From sunset camel walks along undisturbed sand crests to royal Rajput encampments under a canopy of unpolluted desert stars.
          </p>
          <div className="pt-2">
            <Link href="/experiences">
              <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-gold-light hover:text-gold font-semibold font-sans transition-colors cursor-pointer">
                Discover Desert &amp; Wilderness Safaris &rarr;
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. THE CHOUHAN MOAT: EDITORIAL SPLIT COMPARISON */}
      <section className="bg-marble border-b border-jali/70 py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs uppercase tracking-widest text-gold-dark font-semibold font-sans">
              The Sovereign Moat
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-indigo">
              The Royal Host vs. Generic Booking Engines
            </h2>
            <p className="text-sm text-charcoal font-sans leading-relaxed">
              Why affluent international travellers choose dedicated regional sovereignty over impersonal multi-destination booking portals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {/* The Chouhan Royal Standard */}
            <div className="p-8 rounded-palace-lg bg-haveli/70 border-2 border-gold/40 shadow-palace-md space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/20 text-indigo text-xs font-semibold uppercase tracking-wider font-sans">
                  <Sparkles className="w-3.5 h-3.5 text-gold-dark" />
                  <span>Chouhan Travels Sovereign Standard</span>
                </div>
                <h3 className="text-2xl font-serif text-indigo">
                  Direct Royal Host &amp; Ground Sovereignty
                </h3>
                <ul className="space-y-3 text-xs sm:text-sm text-charcoal font-sans">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span><strong>Direct Palace Access:</strong> Handshake relationships with royal family residences and boutique haveli owners.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span><strong>Comfortable Private Transport:</strong> Dedicated air-conditioned vehicle with bottled drinking water.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span><strong>Guest Care Standards:</strong> Medically audited dining partners and phone &amp; WhatsApp trip support.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span><strong>Strict Territory Mastery:</strong> Exclusively Golden Triangle &amp; Rajasthan. No diluted pan-India subcontracting.</span>
                  </li>
                </ul>
              </div>
              <div className="pt-4 border-t border-jali/60 text-xs font-bold text-terracotta">
                Verified Peace of Mind from Arrival to Departure &rarr;
              </div>
            </div>

            {/* Mass Booking Platforms */}
            <div className="p-8 rounded-palace-lg bg-marble border border-jali/80 shadow-2xs space-y-6 flex flex-col justify-between opacity-90">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-charcoal/15 text-charcoal-dark text-xs font-semibold uppercase tracking-wider font-sans">
                  <XCircle className="w-3.5 h-3.5 text-charcoal-dark" />
                  <span>Generic Tour Aggregators</span>
                </div>
                <h3 className="text-2xl font-serif text-charcoal-dark">
                  Impersonal Subcontracting &amp; Portals
                </h3>
                <ul className="space-y-3 text-xs sm:text-sm text-charcoal font-sans">
                  <li className="flex items-start gap-2.5">
                    <XCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                    <span><strong>Subcontracted Vendors:</strong> Local handlers handed off to the lowest commercial bidding supplier.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <XCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                    <span><strong>Rushed Highway Marathons:</strong> Cramming 8 cities in 7 days with exhausting transfers and generic chain hotels.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <XCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                    <span><strong>No Verified Hygiene Audits:</strong> Unchecked roadside meals and absence of verified health standards.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <XCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                    <span><strong>Automated Overseas Call Centers:</strong> Impersonal ticketing with no real ground presence in Rajasthan.</span>
                  </li>
                </ul>
              </div>
              <div className="pt-4 border-t border-jali/50 text-xs font-medium text-charcoal">
                Commercial tours with unpredictable local handoffs
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. REGIONAL HUBS (DESTINATIONS - Mobile Horizontal Scroll-Snap Carousel) */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-jali/60 pb-6">
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-widest text-gold-dark font-semibold font-sans">
              Geographic Scope
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-indigo">
              The 5 Royal Regions of Rajasthan
            </h2>
            <p className="text-sm text-charcoal max-w-xl">
              Strictly bounded within Delhi, Agra, and the authentic regional kingdoms of Rajasthan.
            </p>
          </div>
          <Link href="/destinations">
            <Button variant="ghost" size="sm" className="font-semibold text-terracotta">
              Explore All Destinations &rarr;
            </Button>
          </Link>
        </div>

        <CarouselContainer gridColsClass="sm:grid-cols-2 lg:grid-cols-4">
          {featuredDestinations.map((destination) => (
            <DestinationCard key={destination.id} destination={destination} />
          ))}
        </CarouselContainer>
      </section>

      {/* 6. INTERACTIVE ROUTE BUILDER TEASER */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="rounded-palace-lg bg-indigo text-marble p-8 md:p-12 border border-indigo-light shadow-palace-lg relative overflow-hidden">
          <div className="relative z-10 max-w-2xl space-y-4">
            <Badge variant="gold" size="sm" className="bg-gold/20 text-gold border-gold/40">
              Interactive Tool
            </Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-marble leading-tight">
              Design Your Custom Route with Real Highway Driving Times
            </h2>
            <p className="text-sm text-marble/85 font-sans leading-relaxed">
              No hidden 7-hour road marathons. Select your dream destinations across Delhi, Agra, and the 5 Rajasthan regions. Our intelligent route helper sequences the journey, recommends optimal nights per palace, and estimates realistic transfer hours.
            </p>
            <div className="pt-3 flex flex-wrap items-center gap-4">
              <Link href="/tours/route-builder">
                <Button variant="gold" size="md" className="text-indigo font-semibold bg-gold hover:bg-gold-light">
                  <Compass className="w-4 h-4 mr-2" />
                  Launch Route Builder Helper
                </Button>
              </Link>
              <span className="text-xs text-marble/60">
                Covers Delhi, Agra, and 20+ Rajasthan destinations
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CURATED PALACE & TENT STAYS (Mobile Horizontal Scroll-Snap Carousel) */}
      <section className="bg-marble/70 border-t border-jali/60 py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-jali/60 pb-6">
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-widest text-gold-dark font-semibold font-sans">
                Accommodations
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-indigo">
                Grand Palaces &amp; Wilderness Camps
              </h2>
              <p className="text-sm text-charcoal max-w-xl">
                Stay where Maharajas held court. No generic business chains—only verified living heritage and tented luxury.
              </p>
            </div>
            <Link href="/stays">
              <Button variant="ghost" size="sm" className="font-semibold text-terracotta">
                View All Stays &rarr;
              </Button>
            </Link>
          </div>

          <CarouselContainer gridColsClass="sm:grid-cols-1 md:grid-cols-3">
            {featuredHotels.map((hotel) => (
              <HotelCard key={hotel.id} hotel={hotel} />
            ))}
          </CarouselContainer>
        </div>
      </section>

      {/* 8. FULL-WIDTH LUXURY QUOTE BAND */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-haveli-light border-y border-jali/60 text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <Quote className="w-10 h-10 text-gold-dark/60 mx-auto" />
          <blockquote className="text-xl sm:text-2xl md:text-3xl font-serif text-indigo italic font-light leading-relaxed">
            &ldquo;To travel Rajasthan is not merely to visit historical monuments; it is to be received into living dynasties where every palace gate, stone stepwell, and desert campfire holds centuries of princely grace.&rdquo;
          </blockquote>
          <div className="text-xs uppercase tracking-widest font-sans font-semibold text-gold-dark">
            Chouhan Travels &bull; Royal Advisory Council
          </div>
        </div>
      </section>

      {/* 9. VERIFIED REVIEWS & SOCIAL PROOF */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="flex items-center justify-center gap-1 text-gold">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-gold text-gold" />
            ))}
            <span className="text-xs font-semibold text-indigo ml-2 font-sans">
              4.9 / 5.0 Rating
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-indigo">
            Words from Our Discerning Guests
          </h2>
          <p className="text-xs text-charcoal font-sans">
            Verified reviews from international travelers visiting India with Chouhan Travels.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((review) => (
            <article
              key={review.id}
              className="p-7 rounded-palace-md bg-marble border border-jali/80 shadow-palace-sm space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <Quote className="w-8 h-8 text-gold/40" />
                <div className="flex items-center gap-1 text-gold">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-gold text-gold" />
                  ))}
                </div>
                <h3 className="text-base font-serif font-semibold text-indigo">
                  {review.title}
                </h3>
                <p className="text-xs text-charcoal leading-relaxed font-sans italic">
                  &ldquo;{review.comment}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-jali/50 flex items-center justify-between text-[11px] font-sans">
                <div>
                  <span className="font-semibold text-indigo block">
                    {review.authorName}
                  </span>
                  <span className="text-charcoal block">
                    {review.authorLocation}
                  </span>
                </div>
                <Badge variant="sage" size="sm">
                  Verified Guest
                </Badge>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 10. TIMEZONE-AWARE CONSULTATION BANNER */}
      <section className="bg-indigo text-marble py-16 px-4 sm:px-6 lg:px-8 border-t border-indigo-light">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <span className="text-xs uppercase tracking-widest text-gold font-semibold font-sans">
            Personal Concierge Service
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-marble">
            Begin the Conversation
          </h2>
          <p className="text-sm text-marble/80 max-w-xl mx-auto font-sans leading-relaxed">
            Speak directly with our travel design team in your own time zone (US Eastern, Pacific, UK GMT, or Central European Time).
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link href="/bespoke-planner">
              <Button variant="gold" size="lg" className="text-indigo font-semibold bg-gold hover:bg-gold-light">
                Start 4-Step Trip Planner
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" size="lg" className="text-marble border-marble/40 hover:bg-marble/10">
                Schedule a Consultation
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

