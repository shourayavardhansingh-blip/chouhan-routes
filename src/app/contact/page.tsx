import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/data/siteConfig";
import { Phone, Mail, MessageCircle, Clock, MapPin, ShieldCheck, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact & Timezone Concierge | Chouhan Travels",
  description:
    "Connect directly with our Rajasthan Travel Designers. WhatsApp direct chat, US/Europe toll-free lines, and timezone-aware consultation scheduling.",
};

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen bg-haveli text-indigo">
      {/* 1. HERO HEADER */}
      <section className="bg-gradient-to-b from-[#0F1722] via-[#1A2534] to-[#2B1B18] text-marble py-14 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-[#2C3B4E]">
        <div className="max-w-7xl mx-auto space-y-5">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              // REVIEW: confirm service hours with owner
              { label: "Contact & Trip Support" },
            ]}
          />

          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-gold/40 text-gold-light text-xs font-semibold uppercase tracking-wider font-sans">
              <Phone className="w-3.5 h-3.5 text-gold" />
              <span>Direct Concierge Access</span>
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif text-marble font-normal tracking-tight">
              Connect With Your Travel Designer: <br />
              <span className="italic font-light text-gold">In Your Timezone</span>
            </h1>

            <p className="text-xs sm:text-base text-marble/85 font-sans leading-relaxed font-light">
              Whether you are in New York, London, Zurich, or San Francisco, our senior travel designers adapt to your schedule for private phone, video, or WhatsApp consultations.
            </p>
          </div>
        </div>
      </section>

      {/* 2. CHANNELS DIRECTORY */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* WhatsApp Direct */}
          <div className="p-8 rounded-palace-lg bg-marble border-2 border-emerald-600/40 shadow-palace-sm space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <MessageCircle className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-serif text-indigo">WhatsApp Direct</h3>
              <p className="text-xs text-charcoal font-sans leading-relaxed">
                Fastest response for quick questions, routing ideas, and live palace availability checks.
              </p>
            </div>
            <a
              href={`${siteConfig.whatsappLink}?text=Hello%20Chouhan%20Travels,%20I%20would%20like%20to%20inquire%20about%20a%20private%20journey`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="gold" size="md" className="w-full font-semibold text-indigo">
                Chat on WhatsApp Now
              </Button>
            </a>
          </div>

          {/* Direct Phone & Email */}
          <div className="p-8 rounded-palace-lg bg-marble border-2 border-gold/40 shadow-palace-sm space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-full bg-gold/15 text-gold-dark flex items-center justify-center">
                <Phone className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-serif text-indigo">Direct Phone &amp; Email</h3>
              <p className="text-xs text-charcoal font-sans leading-relaxed">
                Connect directly with our senior travel curators for custom private routes and booking enquiries.
              </p>
              <div className="space-y-1 text-xs font-sans text-indigo font-semibold pt-1">
                <div>Phone: {siteConfig.phoneDisplay}</div>
                <div>WhatsApp: {siteConfig.whatsapp}</div>
                <div>Email: {siteConfig.email}</div>
              </div>
            </div>
            <a href={`tel:${siteConfig.phoneTel}`}>
              <Button variant="outline" size="md" className="w-full font-semibold text-indigo">
                Call Concierge Desk
              </Button>
            </a>
          </div>

          {/* Bespoke Trip Form */}
          <div className="p-8 rounded-palace-lg bg-marble border border-jali/80 shadow-palace-sm space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-full bg-indigo/10 text-indigo flex items-center justify-center">
                <Mail className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-serif text-indigo">Written Proposal</h3>
              <p className="text-xs text-charcoal font-sans leading-relaxed">
                Complete our 4-step bespoke journey planner for a comprehensive itemized PDF proposal within 24 hours.
              </p>
            </div>
            <Link href="/bespoke-planner">
              <Button variant="primary" size="md" className="w-full font-semibold">
                Launch Trip Planner
              </Button>
            </Link>
          </div>
        </div>

        {/* Physical Office Hubs */}
        <div className="p-8 rounded-palace-lg bg-white border border-jali/60 space-y-6">
          <div className="space-y-1">
            <span className="text-xs uppercase tracking-widest text-gold-dark font-semibold font-sans">
              On-Ground Presence
            </span>
            <h2 className="text-2xl font-serif text-indigo">
              Our Sovereign Offices in India
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs font-sans text-charcoal">
            <div className="p-5 rounded-palace bg-haveli border border-jali/50 space-y-2">
              <div className="flex items-center gap-2 text-indigo font-semibold">
                <MapPin className="w-4 h-4 text-gold-dark" />
                <span className="font-serif text-base">New Delhi Diplomatic Office</span>
              </div>
              <p>Chouhan Travels Ground Logistics, Diplomatic Enclave, Chanakyapuri, New Delhi 110021</p>
              <p className="text-[11px] text-charcoal/70">Oversees airport transfers, guest logistics, and Delhi/Agra fleet coordination.</p>
            </div>

            <div className="p-5 rounded-palace bg-haveli border border-jali/50 space-y-2">
              <div className="flex items-center gap-2 text-indigo font-semibold">
                <MapPin className="w-4 h-4 text-gold-dark" />
                <span className="font-serif text-base">Jodhpur Royal Heritage Headquarters</span>
              </div>
              <p>Chouhan Travels Headquarters, {siteConfig.address.headOffice}</p>
              <p className="text-[11px] text-charcoal/70">Oversees palace hotel allocations, private fleet dispatch, and direct guest concierge.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
