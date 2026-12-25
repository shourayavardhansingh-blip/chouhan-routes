"use client";

import React from "react";
import { Mail, Phone, MessageCircle, Clock, ShieldCheck, User, Globe } from "lucide-react";
import { cn } from "@/lib/utils";

interface StepContactPreferencesProps {
  fullName: string;
  onFullNameChange: (name: string) => void;
  email: string;
  onEmailChange: (email: string) => void;
  phone: string;
  onPhoneChange: (phone: string) => void;
  country: string;
  onCountryChange: (country: string) => void;
  timezone: string;
  onTimezoneChange: (tz: string) => void;
  preferredContact: "WhatsApp" | "Email" | "Phone";
  onPreferredContactChange: (mode: "WhatsApp" | "Email" | "Phone") => void;
  agreedToTerms: boolean;
  onAgreedToTermsChange: (agreed: boolean) => void;
}

const COUNTRIES = [
  "United States",
  "United Kingdom",
  "Germany",
  "France",
  "Switzerland",
  "Canada",
  "Australia",
  "Austria",
  "Italy",
  "Netherlands",
  "Other / Global",
];

const TIMEZONES = [
  "US Eastern Time (ET)",
  "US Central Time (CT)",
  "US Mountain Time (MT)",
  "US Pacific Time (PT)",
  "UK GMT / BST",
  "Central European Time (CET)",
  "Australian Eastern Time (AEST)",
  "India Standard Time (IST)",
];

export function StepContactPreferences({
  fullName,
  onFullNameChange,
  email,
  onEmailChange,
  phone,
  onPhoneChange,
  country,
  onCountryChange,
  timezone,
  onTimezoneChange,
  preferredContact,
  onPreferredContactChange,
  agreedToTerms,
  onAgreedToTermsChange,
}: StepContactPreferencesProps) {
  return (
    <div className="space-y-8">
      {/* 1. Contact Particulars */}
      <div className="space-y-4">
        <label className="text-xs uppercase tracking-wider text-gold-dark font-semibold font-sans block">
          Step 4 &bull; Your Contact Details &amp; Timezone
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-sans text-xs">
          <div className="space-y-1.5">
            <label className="font-semibold text-indigo block">Full Name *</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-charcoal/60" />
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => onFullNameChange(e.target.value)}
                placeholder="Lord / Lady / Dr. / First Last"
                className="w-full pl-9 pr-3 py-2.5 rounded-palace bg-white border border-jali/80 text-xs text-indigo focus:outline-none focus:border-gold"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="font-semibold text-indigo block">Email Address *</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-charcoal/60" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => onEmailChange(e.target.value)}
                placeholder="name@example.com"
                className="w-full pl-9 pr-3 py-2.5 rounded-palace bg-white border border-jali/80 text-xs text-indigo focus:outline-none focus:border-gold"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="font-semibold text-indigo block">
              Direct Phone / WhatsApp *
            </label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-charcoal/60" />
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => onPhoneChange(e.target.value)}
                placeholder="+1 (555) 000-0000"
                className="w-full pl-9 pr-3 py-2.5 rounded-palace bg-white border border-jali/80 text-xs text-indigo focus:outline-none focus:border-gold"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="font-semibold text-indigo block">Country of Residence</label>
            <div className="relative">
              <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-charcoal/60" />
              <select
                value={country}
                onChange={(e) => onCountryChange(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 rounded-palace bg-white border border-jali/80 text-xs text-indigo focus:outline-none focus:border-gold"
              >
                {COUNTRIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Timezone & Preferred Communication Channel */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 font-sans text-xs">
        <div className="space-y-1.5">
          <label className="font-semibold text-indigo block">
            Timezone for Consultations
          </label>
          <div className="relative">
            <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-charcoal/60" />
            <select
              value={timezone}
              onChange={(e) => onTimezoneChange(e.target.value)}
              className="w-full pl-9 pr-3 py-2.5 rounded-palace bg-white border border-jali/80 text-xs text-indigo focus:outline-none focus:border-gold"
            >
              {TIMEZONES.map((tz) => (
                <option key={tz} value={tz}>
                  {tz}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="font-semibold text-indigo block">
            Preferred Method of Contact
          </label>
          <div className="grid grid-cols-3 gap-2">
            {(["WhatsApp", "Email", "Phone"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => onPreferredContactChange(m)}
                className={cn(
                  "py-2.5 px-3 rounded-palace border text-xs font-semibold transition-all flex items-center justify-center gap-1.5",
                  preferredContact === m
                    ? "bg-indigo text-marble border-gold shadow-2xs"
                    : "bg-white text-indigo border-jali/60 hover:border-gold/40"
                )}
              >
                {m === "WhatsApp" && <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />}
                {m === "Email" && <Mail className="w-3.5 h-3.5 text-gold-dark" />}
                {m === "Phone" && <Phone className="w-3.5 h-3.5 text-terracotta" />}
                <span>{m}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Consent & Discretion Attestation */}
      <div className="p-4 rounded-palace bg-white border border-jali/60 space-y-3 font-sans text-xs">
        <label className="flex items-start gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            required
            checked={agreedToTerms}
            onChange={(e) => onAgreedToTermsChange(e.target.checked)}
            className="mt-0.5 rounded border-jali/80 accent-[#C59B27]"
          />
          <span className="text-charcoal leading-relaxed">
            I agree to receive a tailored itinerary proposal and private concierge communications from Chouhan Travels. We adhere to strict GDPR and DPDP privacy standards; your personal information is never transferred or monetized.
          </span>
        </label>
      </div>
    </div>
  );
}
