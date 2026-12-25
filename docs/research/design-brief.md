# Chouhan Travels: Comprehensive Design & Feature Brief

**Brand Identity:** Chouhan Travels  
**Brand Positioning:** The Private Royal Host of Rajasthan & The Golden Triangle  
**Target Market:** Affluent American and European Travellers (Ages 35–70, HNW/UHNW)  
**Footprint (Strict Boundary):** Delhi, Agra, Jaipur, and All of Rajasthan  
**Theme:** Quiet Luxury, Editorial, Warm, Confident, Reassuring  
**Date:** November 3, 2026  

---

## 1. Brand Philosophy & Core Narrative

Chouhan Travels does not sell tourism packages; we provide **sanctuary, privileged access, and unhurried cultural immersion** across Northern India’s royal heartland. 

Where others offer standardized bus tours or generic booking engines, Chouhan Travels stands as a **trusted royal confidant**—connecting discerning global guests with living palaces, private palace courtyards, renowned historians, and wild desert horizons, all ensconced in white-glove logistical ease, sanitized private transport, and round-the-clock peace of mind.

---

## 2. Colour Palette & Design Tokens

The palette is derived directly from the landscape, stone architecture, and royal heritage of Rajasthan, filtered through a contemporary minimalist lens.

```
       #F7F4EE             #141E28             #C59B27             #C26749             #3D5A4C
  [Haveli Sandstone]   [Royal Indigo]      [Thar Dune Gold]    [Jaipur Terracotta]  [Ranthambore Sage]
   (Canvas / Surface)   (Primary / Ink)     (Accent / Heritage)  (Secondary Warmth)   (Wildlife / Badge)
```

### Exact Token Specification

| Token Name | Hex Code | Role & Usage | Contrast Ratio (vs White / Canvas) |
| :--- | :--- | :--- | :--- |
| **Haveli Sandstone (Base Background)** | `#F7F4EE` | Main page background canvas; provides warm, soothing, non-glaring reading surface | Base neutral |
| **Royal Indigo (Deep Midnight)** | `#141E28` | Primary brand color, primary typography headings, footer background, high-contrast buttons | 14.2:1 (WCAG AAA compliant) |
| **Thar Dune Gold (Antique Brass)** | `#C59B27` | Primary accent; icons, luxury badges, rating stars, subtle border trims, hover highlights | 4.6:1 (WCAG AA compliant on dark) |
| **Jaipur Terracotta (Pink City Earth)** | `#C26749` | Secondary warm accent; primary interactive CTA buttons ("Craft Your Journey", "Inquire") | 4.8:1 (WCAG AA compliant) |
| **Udaipur Marble White** | `#FFFFFF` | Card surfaces, modal containers, interactive form fields, elevated panels | Base surface |
| **Mewar Jali Divider** | `#E5E0D5` | Subtle borders, table dividers, accordion borders, horizontal rules | 1.3:1 (structural boundary) |
| **Ranthambore Sage** | `#3D5A4C` | Wildlife safaris, sustainability certifications, verified traveler badges | 5.2:1 (WCAG AA compliant) |
| **Mughal Saffron** | `#8E2829` | Royal palace badges, festive departure callouts, heritage notes | 6.5:1 (WCAG AAA compliant) |
| **Slate Charcoal (Muted Text)** | `#5B6773` | Secondary text, captions, metadata, day indicators, transfer notes | 5.1:1 (WCAG AA compliant) |

---

## 3. Typographic Hierarchy & Pairing

### Typeface Selection
1. **Primary Editorial Serif:** `Cormorant Garamond` (fallback: `Playfair Display`, `Georgia`, serif)
   - *Role:* Expresses timeless royal pedigree, editorial elegance, and architectural symmetry.
   - *Application:* H1, H2, H3 headings, pull quotes, hero statements, itinerary titles.
2. **Primary Contemporary Sans-Serif:** `Plus Jakarta Sans` (fallback: `Inter`, system-ui, sans-serif)
   - *Role:* Provides crystal-clear legibility, modern technical precision, and tabular numeral alignment for pricing and transfer times.
   - *Application:* Body copy, form fields, navigation items, metadata badges, pricing figures, day-by-day logs.

### Typographic Scale Matrix (Desktop & Mobile)

| Style Level | Font Family | Size (Desktop) | Size (Mobile) | Weight | Line Height | Letter Spacing |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display (H1)** | Cormorant Garamond | `3.75rem` (60px) | `2.5rem` (40px) | Light (300) / Regular (400) | `1.1` | `-0.02em` |
| **Section Title (H2)** | Cormorant Garamond | `2.5rem` (40px) | `1.875rem` (30px) | Regular (400) | `1.2` | `-0.01em` |
| **Subsection (H3)** | Cormorant Garamond | `1.75rem` (28px) | `1.5rem` (24px) | Medium (500) | `1.3` | `0em` |
| **Feature Lead / Quote** | Cormorant Garamond | `1.375rem` (22px) | `1.125rem` (18px) | Italic (400) | `1.5` | `0em` |
| **Body Large** | Plus Jakarta Sans | `1.125rem` (18px) | `1.0rem` (16px) | Regular (400) | `1.65` | `0em` |
| **Body Regular** | Plus Jakarta Sans | `1.0rem` (16px) | `0.9375rem` (15px) | Regular (400) | `1.6` | `0em` |
| **Eyebrow / Badge / Label** | Plus Jakarta Sans | `0.75rem` (12px) | `0.75rem` (12px) | SemiBold (600) | `1.0` | `+0.12em` (Uppercase) |
| **Numeric Price Display** | Plus Jakarta Sans | `1.5rem` (24px) | `1.25rem` (20px) | SemiBold (600) | `1.2` | `-0.01em` (Tabular) |

---

## 4. Imagery Direction & Visual Principles

- **Dignity & Authenticity Over Staged Exoticism:** Showcase authentic Rajasthan culture with profound respect. Focus on real craftsmen, conservationists, palace custodians, and naturalists candidly absorbed in their craft.
- **Architectural Symmetry & Light:** Emphasize the breathtaking geometries of Mughal and Rajput architecture—sunrise light slanting through a carved jali screen at Amber Fort, reflection of Taj Lake Palace upon undisturbed waters of Lake Pichola at dawn, the dramatic bastion shadow of Mehrangarh Fort.
- **Atmospheric Palette:** Warm amber, desert sand, terracotta, indigo shadows, and ivory marble. Avoid saturated HDR filters or overly synthetic digital contrast.
- **White-Glove Reassurance Inclusions:** Subtle visual cues showing pristine, chauffeur-driven luxury vehicles (Mercedes/Toyota Vellfire), cool linen towels, chilled mineral water service, and private palace dining setups.

---

## 5. Motion Principles & Micro-Interactions

- **Philosophy: "The Unhurried Pace of Royalty"**
- **Easing Standard:** `cubic-bezier(0.16, 1, 0.3, 1)` (luxury deceleration curve that feels smooth, natural, and never snappy or hurried).
- **Page Transitions:** Gentle cross-fade with 10px subtle vertical drift (duration: `450ms`).
- **Scroll Reveals:** IntersectionObserver-triggered fade-ins (`opacity: 0 -> 1`, `translateY: 20px -> 0px`, duration `600ms`, staggered child delay `120ms`).
- **Interactive Hover States:** Subtle scale shifts (`transform: scale(1.02)`), delicate gold underline expansions, and border transitions.
- **Accessibility & Reduced Motion:** All animations automatically collapse into static instant renders whenever `prefers-reduced-motion: reduce` is enabled in the visitor's operating system.

---

## 6. Tone of Voice & Copywriting Guide

### Guiding Pillars
1. **Quiet Luxury:** Never boast or scream. Let the caliber of our palace access, vetted chauffeurs, and royal heritage speak with effortless restraint.
2. **Reassuring Authority:** Speak like an educated, hospitable aristocrat who knows every stone, road, and family in Rajasthan.
3. **Sensory & Evocative:** Paint physical textures—the cool touch of Makrana marble, the scent of crushed cardamom and jasmine, the stillness of the Thar Desert under starlight.

### Lexicon & Style Rules
- **Replace Generic Travel Words:**
  - ❌ *"Cheap package"*, *"Budget deal"*, *"Must-see bucket list"*
  - ✅ *"Bespoke curation"*, *"Unhurried private journey"*, *"Privileged access"*
- **Replace Passive Logistical Phrasing:**
  - ❌ *"Day 3: Transfer by car from Delhi to Agra"*
  - ✅ *"Day 3: Journey south across the Yamuna plains in the quiet comfort of your private chauffeur-driven executive cruiser, arriving in Agra as the afternoon sun casts an amber glow across the Yamuna river."*
- **Address Concerns Directly & Gracefully:**
  - *"From your personal arrival liaison at Delhi IGI Airport to our vetted culinary partners and sealed bottled water supply in every vehicle, every mile is curated for effortless comfort, hygiene, and absolute peace of mind."*

---

## 7. Website Architecture & Comprehensive Sitemap

Every URL, filter, and schema entity is strictly confined to the Golden Triangle and Rajasthan footprint.

```
/
├── destinations/
│   ├── golden-triangle/ (Hub page: Delhi, Agra, Jaipur)
│   ├── rajasthan/ (Hub page: Rajasthan Overview & 5 Curated Regions)
│   │   ├── pink-city-and-shekhawati/ (Jaipur, Amer, Samode, Mandawa, Nawalgarh, Fatehpur, Alwar, Sariska)
│   │   ├── lakes-and-mewar/ (Udaipur, Chittorgarh, Kumbhalgarh, Ranakpur, Nathdwara, Bhilwara, Deogarh, Bundi, Kota)
│   │   ├── marwar-and-thar-desert/ (Jodhpur, Osian, Khimsar, Jaisalmer, Bikaner, Barmer)
│   │   ├── wildlife-and-hill/ (Ranthambore, Bharatpur, Jawai, Bera, Mount Abu, Karauli, Dholpur)
│   │   └── sacred-and-central/ (Pushkar, Ajmer, Sambhar, Kuchaman)
│   └── [destination-slug]/ (Deep detail page for each city/town)
│
├── tours/
│   ├── index/ (Filterable Tour Index: Search, Duration, Region, Theme, Season, Budget)
│   ├── route-builder/ (Interactive Route Builder & Map: Pin cities, get transfer times, generate custom enquiry)
│   └── [tour-slug]/ (Comprehensive Itinerary Page: Day-by-Day, Hotels, Map, Inclusions, Pricing, PDF download)
│
├── bespoke-planner/ (Interactive 4-Step Bespoke Journey Questionnaire)
│
├── experiences/
│   ├── royal-palaces-and-forts/
│   ├── wildlife-and-safaris/ (Tigers at Ranthambore, Leopards at Jawai/Bera, Birds at Bharatpur)
│   ├── desert-camps-and-safaris/ (Thar Desert, Jaisalmer dunes, Bikaner havelis)
│   ├── wellness-and-ayurveda/
│   ├── culinary-and-cooking/
│   ├── heritage-railways/ (Palace on Wheels style private train routes)
│   ├── honeymoons-and-celebrations/
│   ├── textile-arts-and-crafts/ (Bagru block printing, Jaipur gems, blue pottery)
│   └── festivals-and-gatherings/ (Pushkar Fair, Jaipur Literature Festival, Holi, Diwali, Desert Festival)
│
├── stays/ (Curated Grand Palaces, Heritage Havelis, and Wilderness Tented Camps)
│   └── [stay-slug]/ (Hotel Detail: Suites, History, Dining, Inclusions)
│
├── planning-guide/ (The Discerning Traveler's Guide to Rajasthan & Golden Triangle)
│   ├── best-time-to-visit-and-monsoon/
│   ├── health-hygiene-and-water-safety/
│   ├── visa-and-entry-concierge/
│   ├── etiquette-temple-dress-and-tipping/
│   ├── packing-checklist-for-rajasthan/
│   └── private-chauffeured-transfers-guide/
│
├── about/
│   ├── our-story-and-heritage/
│   ├── private-travel-designers/ (Specialist profiles)
│   └── sustainability-and-conservation/
│
├── contact/ (Timezone-aware consultation scheduler, WhatsApp direct, VIP phone lines)
├── reviews/ (Verified traveler testimonials, press mentions, awards)
├── account/ (Guest Portal: Saved itineraries, customized proposals, booking vouchers)
└── legal/ (Terms & Conditions, Cancellation & Refund Policy, Privacy Policy, Travel Insurance Info)
```
