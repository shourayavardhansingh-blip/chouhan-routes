"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { StepDatesTravellers } from "./StepDatesTravellers";
import { StepInterestsStyle } from "./StepInterestsStyle";
import { StepAccommodationsBudget } from "./StepAccommodationsBudget";
import { StepContactPreferences } from "./StepContactPreferences";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/data/siteConfig";
import { TravelTheme, TourPace } from "@/types/content";
import { CheckCircle2, MessageCircle, ArrowRight, ArrowLeft, ShieldCheck, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export function MultiStepPlanner() {
  const searchParams = useSearchParams();

  // Step indicator state (1, 2, 3, 4, or 5 for success)
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [proposalRef, setProposalRef] = useState<string>("");

  // Step 1: Dates & Travellers
  const [partyType, setPartyType] = useState<string>("Couple");
  const [guestCount, setGuestCount] = useState<number>(2);
  const [travelWindow, setTravelWindow] = useState<string>(
    "October – November (Autumn / Diwali Festivals)"
  );
  const [durationNights, setDurationNights] = useState<number>(10);
  const [flexibleDates, setFlexibleDates] = useState<boolean>(true);

  // Step 2: Interests & Style
  const [selectedDestinations, setSelectedDestinations] = useState<string[]>([
    "delhi",
    "jaipur",
    "udaipur",
  ]);
  const [selectedThemes, setSelectedThemes] = useState<TravelTheme[]>([
    "Royal Palaces & Forts",
    "Culinary & Royal Feasts",
  ]);
  const [selectedPace, setSelectedPace] = useState<TourPace>(
    "Unhurried & Restorative"
  );

  // Step 3: Accommodations & Budget
  const [accommodationStyle, setAccommodationStyle] = useState<string>(
    "Curated Heritage Blend"
  );
  const [budgetTier, setBudgetTier] = useState<string>("$10k-$18k");
  const [celebrationType, setCelebrationType] = useState<string>(
    "No specific occasion (Pure leisure)"
  );
  const [specialRequests, setSpecialRequests] = useState<string>("");

  // Step 4: Contact & Preferences
  const [fullName, setFullName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [country, setCountry] = useState<string>("United States");
  const [timezone, setTimezone] = useState<string>("US Eastern Time (ET)");
  const [preferredContact, setPreferredContact] = useState<"WhatsApp" | "Email" | "Phone">(
    "WhatsApp"
  );
  const [agreedToTerms, setAgreedToTermsChange] = useState<boolean>(true);

  // Parse prefill parameters from URL
  useEffect(() => {
    const tourSlug = searchParams.get("tour");
    const singleDest = searchParams.get("destination");
    const destList = searchParams.get("destinations");
    const nights = searchParams.get("nights");

    if (singleDest) {
      setSelectedDestinations([singleDest]);
    } else if (destList) {
      const parsed = destList.split(",").map((s) => s.trim()).filter(Boolean);
      if (parsed.length > 0) {
        setSelectedDestinations(parsed);
      }
    }

    if (nights) {
      const n = parseInt(nights, 10);
      if (!isNaN(n) && n >= 5 && n <= 30) {
        setDurationNights(n);
      }
    }

    if (tourSlug) {
      setSpecialRequests(`Requested custom adaptation of circuit: ${tourSlug}`);
    }
  }, [searchParams]);

  // Handlers for Step 2
  const handleToggleDestination = (id: string) => {
    setSelectedDestinations((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleTheme = (theme: TravelTheme) => {
    setSelectedThemes((prev) =>
      prev.includes(theme) ? prev.filter((item) => item !== theme) : [...prev, theme]
    );
  };

  // Step navigation validation
  const handleNext = () => {
    if (currentStep === 1) {
      if (!partyType) return;
      setCurrentStep(2);
    } else if (currentStep === 2) {
      if (selectedDestinations.length === 0) {
        alert("Please select at least one destination of interest.");
        return;
      }
      setCurrentStep(3);
    } else if (currentStep === 3) {
      setCurrentStep(4);
    } else if (currentStep === 4) {
      if (!fullName.trim() || !email.trim() || !phone.trim() || !agreedToTerms) {
        alert("Please complete your full name, email, direct phone number, and agree to the privacy statement.");
        return;
      }
      handleSubmit();
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    setIsSubmitting(true);
    // Simulate instantaneous, secure proposal creation
    setTimeout(() => {
      const refCode = `CT-${Math.floor(100000 + Math.random() * 900000)}`;
      setProposalRef(refCode);
      setIsSubmitting(false);
      setCurrentStep(5);
    }, 600);
  };

  // SUCCESS CONFIRMATION SCREEN
  if (currentStep === 5) {
    const whatsappText = encodeURIComponent(
      `Hello Chouhan Travels, I have submitted bespoke itinerary request ${proposalRef} for a ${durationNights}-night private journey for ${guestCount} guests (${partyType}).`
    );

    return (
      <div className="bg-marble rounded-palace-lg border-2 border-gold/40 shadow-palace-lg p-8 sm:p-12 text-center max-w-2xl mx-auto space-y-6">
        <div className="w-16 h-16 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-800 flex items-center justify-center mx-auto shadow-2xs">
          <CheckCircle2 className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="text-xs uppercase tracking-widest text-gold-dark font-semibold font-sans">
            Proposal Request Logged
          </span>
          <h2 className="text-3xl font-serif text-indigo">
            Thank You, {fullName || "Guest"}
          </h2>
          <p className="text-xs sm:text-sm text-charcoal font-sans leading-relaxed">
            Your private journey requirements have been received. Reference ID:{" "}
            <strong className="text-indigo font-bold">{proposalRef}</strong>.
          </p>
        </div>

        <div className="p-4 rounded-palace bg-haveli border border-jali/60 text-xs font-sans text-charcoal space-y-2 text-left">
          <div className="flex items-center gap-2 text-indigo font-semibold">
            <Sparkles className="w-4 h-4 text-gold-dark" />
            <span>Next Steps with Your Travel Designer:</span>
          </div>
          <p className="leading-relaxed">
            A travel designer in your timezone (<strong>{timezone}</strong>) will assemble a bespoke circuit draft with verified hotel availability and private transport arrangements.
          </p>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={`${siteConfig.whatsappLink}?text=${whatsappText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto"
          >
            <Button variant="gold" size="lg" className="w-full font-semibold text-indigo">
              <MessageCircle className="w-4 h-4 mr-2 text-emerald-800" />
              <span>Connect on WhatsApp Now</span>
            </Button>
          </a>

          <Button
            variant="outline"
            size="lg"
            onClick={() => {
              setCurrentStep(1);
              setProposalRef("");
            }}
            className="w-full sm:w-auto text-xs"
          >
            Create Another Route
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-marble rounded-palace-lg border border-jali/80 shadow-palace-md overflow-hidden">
      {/* Step Progress Bar Header */}
      <div className="bg-indigo text-marble p-6 border-b border-indigo-light">
        <div className="flex items-center justify-between mb-4 text-xs font-sans">
          <span className="text-gold uppercase tracking-wider font-semibold">
            Step {currentStep} of 4
          </span>
          <span className="text-marble/80">
            {currentStep === 1 && "Party & Pacing"}
            {currentStep === 2 && "Destinations & Passions"}
            {currentStep === 3 && "Accommodations & Investment"}
            {currentStep === 4 && "Contact & Timezone"}
          </span>
        </div>

        {/* 4-Step Indicator Bar */}
        <div className="grid grid-cols-4 gap-2">
          {[1, 2, 3, 4].map((step) => (
            <div
              key={step}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                step <= currentStep ? "bg-gold" : "bg-white/20"
              )}
            />
          ))}
        </div>
      </div>

      {/* Step Form Container */}
      <div className="p-6 sm:p-8">
        {currentStep === 1 && (
          <StepDatesTravellers
            partyType={partyType}
            onPartyTypeChange={setPartyType}
            guestCount={guestCount}
            onGuestCountChange={setGuestCount}
            travelWindow={travelWindow}
            onTravelWindowChange={setTravelWindow}
            durationNights={durationNights}
            onDurationNightsChange={setDurationNights}
            flexibleDates={flexibleDates}
            onFlexibleDatesChange={setFlexibleDates}
          />
        )}

        {currentStep === 2 && (
          <StepInterestsStyle
            selectedDestinations={selectedDestinations}
            onToggleDestination={handleToggleDestination}
            selectedThemes={selectedThemes}
            onToggleTheme={handleToggleTheme}
            selectedPace={selectedPace}
            onPaceChange={setSelectedPace}
          />
        )}

        {currentStep === 3 && (
          <StepAccommodationsBudget
            accommodationStyle={accommodationStyle}
            onAccommodationStyleChange={setAccommodationStyle}
            budgetTier={budgetTier}
            onBudgetTierChange={setBudgetTier}
            celebrationType={celebrationType}
            onCelebrationTypeChange={setCelebrationType}
            specialRequests={specialRequests}
            onSpecialRequestsChange={setSpecialRequests}
          />
        )}

        {currentStep === 4 && (
          <StepContactPreferences
            fullName={fullName}
            onFullNameChange={setFullName}
            email={email}
            onEmailChange={setEmail}
            phone={phone}
            onPhoneChange={setPhone}
            country={country}
            onCountryChange={setCountry}
            timezone={timezone}
            onTimezoneChange={setTimezone}
            preferredContact={preferredContact}
            onPreferredContactChange={setPreferredContact}
            agreedToTerms={agreedToTerms}
            onAgreedToTermsChange={setAgreedToTermsChange}
          />
        )}

        {/* Navigation Buttons Row */}
        <div className="pt-8 mt-8 border-t border-jali/60 flex items-center justify-between">
          {currentStep > 1 ? (
            <Button
              type="button"
              variant="outline"
              size="md"
              onClick={handleBack}
              className="text-xs"
            >
              <ArrowLeft className="w-3.5 h-3.5 mr-1.5" />
              <span>Back</span>
            </Button>
          ) : (
            <div />
          )}

          <Button
            type="button"
            variant="gold"
            size="lg"
            onClick={handleNext}
            disabled={isSubmitting}
            className="font-semibold text-indigo text-xs sm:text-sm shadow-palace-sm"
          >
            <span>
              {currentStep === 4
                ? isSubmitting
                  ? "Securing Proposal..."
                  : "Submit Bespoke Request"
                : "Continue to Next Step"}
            </span>
            {currentStep < 4 && <ArrowRight className="w-4 h-4 ml-1.5" />}
          </Button>
        </div>
      </div>
    </div>
  );
}
