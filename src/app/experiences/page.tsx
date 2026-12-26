import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { TOURS, DESTINATIONS } from "@/data/seedData";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { TourCard } from "@/components/ui/TourCard";
import { Sparkles, Compass, ShieldCheck, ArrowRight } from "lucide-react";
import { TravelTheme } from "@/types/content";

export const metadata: Metadata = {
  title: "Curated Experiences & Travel Themes | Chouhan Travels",
  description:
    "Explore bespoke themes across Delhi, Agra, and Rajasthan: Royal Palaces, Tiger Safaris, Thar Desert Glamping, Ayurveda, and Noble Feasts.",
};

interface ThemeCategory {
  title: TravelTheme;
  tagline: string;
  narrative: string;
  keyDestinations: string[];
  signatureMoments: string[];
}

const EXPERIENCES: ThemeCategory[] = [
  {
    title: "Royal Palaces & Forts",
    tagline: "Living Dynasties, Fortified Bastions & Private Courtyards",
    narrative:
      "Cross the threshold into residences that have witnessed centuries of royal coronation. From private sunset cocktails on the ramparts of Mehrangarh to staying in suites where British royalty and Maharajas were hosted.",
    keyDestinations: ["Jaipur", "Udaipur", "Jodhpur", "Bikaner", "Neemrana"],
    signatureMoments: [
      "Private evening tour of Jaipur City Palace inner chambers (Sukh Niwas & Sabha Niwas)",
      "Exclusive access to Mehrangarh Fort battlements after public visiting hours",
      "Private candlelit dinner on Lake Pichola with views of illuminated Lake Palace",
    ],
  },
  {
    title: "Wildlife & Tiger Safaris",
    tagline: "Royal Bengal Tigers, Leopard Kopjes & Wilderness Silence",
    narrative:
      "Track majestic Bengal tigers through the ruined pavilions and banyan groves of Ranthambore, and witness wild leopards coexisting alongside Rabari pastoralists among the granite hills of Jawai.",
    keyDestinations: ["Ranthambore", "Jawai", "Bharatpur"],
    signatureMoments: [
      "Customized 4x4 safari cruiser with senior naturalist and private tracker",
      "Sundowner drinks atop granite kopjes in Jawai watching leopard silhouettes",
      "Dawn birdwatching punt boat through Keoladeo National Park wetlands",
    ],
  },
  {
    title: "Desert Camps & Stargazing",
    tagline: "The Great Thar Frontier, Dune Dinners & Princely Tents",
    narrative:
      "Venture deep into the silent sands of the Thar Desert. Sleep under canopies of stars in custom canvas pavilions with handcrafted teak furniture, hot water, and private campfires.",
    keyDestinations: ["Jaisalmer", "Osian", "Khimsar", "Bikaner"],
    signatureMoments: [
      "Sunset camel trek away from crowded tourist dunes to untouched private crests",
      "Acoustic Rajasthani folk musicians around an open desert bonfire",
      "Astronomical telescope stargazing under zero light-pollution desert skies",
    ],
  },
  {
    title: "Wellness & Ayurveda",
    tagline: "Restorative Sanctuaries, Herbal Elixirs & Forest Yoga",
    narrative:
      "Surrender to centuries of restorative healing. Customized Ayurvedic consultations, morning yoga pavilions overlooking serene lakes, and sacred ritual blessings.",
    keyDestinations: ["Udaipur", "Jaipur", "Mount Abu", "Pushkar"],
    signatureMoments: [
      "Private dawn pranayama yoga session on a marble palace pavilion",
      "Tailored Dosha pulse diagnosis with accredited Ayurvedic physicians",
      "Herbal abhyanga warm oil therapies in secluded palace wellness suites",
    ],
  },
  {
    title: "Culinary & Royal Feasts",
    tagline: "Maharaja Banquets, Secret Spice Lanes & Chef Masterclasses",
    narrative:
      "Experience the gastronomic heritage of royal Rajput clans and imperial Mughal courts. From slow-cooked Laal Maas over wood embers to royal thalis crafted by hereditary chefs.",
    keyDestinations: ["Delhi", "Jaipur", "Jodhpur", "Agra"],
    signatureMoments: [
      "Private cooking masterclass with noble family hosts in a historic haveli",
      "Curated night-time street food walk through Old Delhi's spice markets",
      "Private royal dining experience in a 250-year-old palace mirror hall",
    ],
  },
  {
    title: "Textiles, Gems & Artisans",
    tagline: "Block-Printing Ateliers, Emerald Cutters & Rare Crafts",
    narrative:
      "Gain direct entrance into hereditary master artisan workshops. Discover natural indigo vats in Bagru, gem cutting in the Johari Bazaar, and antique miniature painting.",
    keyDestinations: ["Jaipur", "Shekhawati-Mandawa", "Bundi"],
    signatureMoments: [
      "Hands-on woodblock printing with master artisans using natural vegetable dyes",
      "Private viewing of untreated Zambian and Colombian emeralds with jewelry historians",
      "Fresco preservation workshop exploring painted havelis in Shekhawati",
    ],
  },
];

export default function ExperiencesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-haveli text-indigo">
      {/* 1. HERO HEADER */}
      <section className="bg-gradient-to-b from-[#0F1722] via-[#1A2534] to-[#2B1B18] text-marble py-14 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-[#2C3B4E]">
        <div className="max-w-7xl mx-auto space-y-5">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Experiences & Themes" },
            ]}
          />

          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-gold/40 text-gold-light text-xs font-semibold uppercase tracking-wider font-sans">
              <Compass className="w-3.5 h-3.5 text-gold" />
              <span>Curated Passions &amp; Themes</span>
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif text-marble font-normal tracking-tight">
              Curated Private Experiences: <br />
              <span className="italic font-light text-gold">Beyond the Guidebook</span>
            </h1>

            <p className="text-xs sm:text-base text-marble/85 font-sans leading-relaxed font-light">
              We design journeys anchored in what moves you most. Whether pursuing private palace chambers, wild tiger sightings, or ancient textile workshops, every excursion is arranged exclusively for your party.
            </p>
          </div>
        </div>
      </section>

      {/* 2. THEMES DIRECTORY */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-16">
        {EXPERIENCES.map((exp, idx) => {
          const matchingTours = TOURS.filter(
            (t) =>
              t.primaryTheme === exp.title ||
              t.secondaryThemes.includes(exp.title)
          ).slice(0, 2);

          return (
            <div
              key={exp.title}
              className="p-8 sm:p-10 rounded-palace-lg bg-marble border border-jali/80 shadow-palace-sm space-y-8"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 border-b border-jali/60 pb-6">
                <div className="space-y-2 max-w-3xl">
                  <span className="text-[10px] uppercase tracking-widest text-gold-dark font-semibold font-sans block">
                    Curated Passion 0{idx + 1}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-serif text-indigo">
                    {exp.title}
                  </h2>
                  <p className="text-xs sm:text-sm font-serif italic text-gold-dark font-light">
                    &ldquo;{exp.tagline}&rdquo;
                  </p>
                  <p className="text-xs sm:text-sm text-charcoal font-sans leading-relaxed pt-1">
                    {exp.narrative}
                  </p>
                </div>

                <div className="shrink-0 space-y-2">
                  <span className="text-[10px] uppercase tracking-wider text-charcoal font-semibold font-sans block">
                    Key Territories:
                  </span>
                  <div className="flex flex-wrap gap-1.5 max-w-xs">
                    {exp.keyDestinations.map((d) => (
                      <span
                        key={d}
                        className="px-2.5 py-1 rounded-full bg-white text-indigo text-xs border border-jali/60 font-sans shadow-2xs"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Signature Moments List */}
              <div className="space-y-3">
                <span className="text-[11px] uppercase tracking-wider text-indigo font-semibold font-sans block">
                  Signature Private Moments:
                </span>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {exp.signatureMoments.map((m, mIdx) => (
                    <div
                      key={mIdx}
                      className="p-4 rounded-palace bg-haveli border border-jali/50 text-xs font-sans space-y-1.5"
                    >
                      <span className="font-serif text-gold-dark font-bold text-sm block">
                        Moment 0{mIdx + 1}
                      </span>
                      <p className="text-charcoal leading-relaxed">{m}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Matching Itineraries */}
              {matchingTours.length > 0 && (
                <div className="pt-2 border-t border-jali/40 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] uppercase tracking-wider text-charcoal font-semibold font-sans">
                      Featured Itineraries Centered on {exp.title}:
                    </span>
                    <Link href={`/tours?theme=${encodeURIComponent(exp.title)}`}>
                      <span className="text-xs text-terracotta hover:underline font-semibold font-sans">
                        View All Related Tours &rarr;
                      </span>
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {matchingTours.map((t) => (
                      <TourCard key={t.id} tour={t} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </section>

      {/* 3. CTA */}
      <section className="bg-indigo text-marble py-16 px-4 sm:px-6 lg:px-8 border-t border-indigo-light">
        <div className="max-w-4xl mx-auto text-center space-y-5">
          <h2 className="text-3xl sm:text-4xl font-serif text-marble">
            Weave Multiple Passions Into One Route
          </h2>
          <p className="text-xs sm:text-base text-marble/85 font-sans leading-relaxed max-w-xl mx-auto">
            Combine tiger safaris in Ranthambore with royal palace dinners in Jaipur and desert stargazing in Jaisalmer in an unhurried, private circuit.
          </p>
          <div className="pt-2">
            <Link href="/bespoke-planner">
              <Button variant="gold" size="lg" className="font-semibold text-indigo">
                Plan a Custom Thematic Journey
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
