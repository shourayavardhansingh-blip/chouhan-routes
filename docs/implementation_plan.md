# Implementation Plan: Checkpoint 1 (CP1) Revision Pass

This document details the complete remediation and elevation plan for the Chouhan Travels Flagship Homepage and Layout Shell, fulfilling all criteria specified in the CP1 Revision Pass (Sections A through E).

---

## User Review Required

> [!IMPORTANT]
> **Key Architectural Decisions & User Alignments:**
> 1. **Placeholder Visibility Toggle (`NEXT_PUBLIC_SHOW_PLACEHOLDERS`):** All visible `[PLACEHOLDER ...]` tags will be hidden from the production UI and rendered only when `NEXT_PUBLIC_SHOW_PLACEHOLDERS === "true"` (or in development mode). The unverified claims register remains fully documented in `docs/claims-to-verify.md`.
> 2. **Strengthened Overflow Test:** In addition to `scrollWidth <= innerWidth`, the test suite will inspect `getBoundingClientRect()` for every visible non-decorative element, failing if `right > innerWidth` or `left < 0`. We will demonstrate a verified regression test failure on the un-fixed code before re-verifying the pass.
> 3. **Mobile-First Rhythm:** Converting repeated vertical card lists into touch-enabled horizontal scroll-snap carousels (with visible next-card peek), complemented by a cinematic full-bleed image band and an editorial split section.

---

## Proposed Changes

### Component 1: Hero Look and Feel (Section A)

#### [NEW] [HeroCinematicVisual.tsx](file:///c:/Users/SHOURAYAVARDHAN/OneDrive/Desktop/ficlient/frontend/src/components/ui/HeroCinematicVisual.tsx)
- Replaces flat grey with a deep indigo-to-warm sunset sandstone gradient (`#0D141C` $\rightarrow$ `#1F2E3D` $\rightarrow$ `#C59B27`/`#C26749`).
- Features layered vector silhouettes of the Amber Fort ramparts, Amer bastions, Lake Pichola palace chhatris, and gentle Thar Desert dunes.
- Subtle dark vignette overlay ensures ivory (`#FFFFFF` and `#F7F4EE`) typography maintains strong contrast exceeding WCAG AA (>= 4.5:1).
- Dev-only placeholder imagery tag visible only when enabled.

#### [MODIFY] [page.tsx](file:///c:/Users/SHOURAYAVARDHAN/OneDrive/Desktop/ficlient/frontend/src/app/page.tsx)
- **Above-the-fold ergonomics:** Tighten vertical margins, reduce hero height from `min-h-[88vh]` to an optimized height so that headline and both CTAs are strictly visible above the fold on 375×812, 1280×720, and 1920×1080.
- **CTA single-line formatting:** Prevent CTA label wrapping at 1280px by applying `whitespace-nowrap` and refined button sizing: "Plan My Journey" and "Explore Journeys".
- **Centered text alignment:** Unify all hero text elements (`text-center`) on mobile.
- **Dev-only placeholder toggle:** Wrap claim badges in conditional `ShowPlaceholder` helper. Single clean production badge: "Royal Host of Rajasthan & The Golden Triangle".

---

### Component 2: Header & Utility Bar (Section B)

#### [MODIFY] [Header.tsx](file:///c:/Users/SHOURAYAVARDHAN/OneDrive/Desktop/ficlient/frontend/src/components/layout/Header.tsx)
- **Top Utility Bar:** Streamline into one single line:
  - Left: Tagline (`Royal Host of Rajasthan & The Golden Triangle`)
  - Right: WhatsApp direct link, toll-free specialist phone, and compact currency switcher.
  - Remove the wrapping "Sanctuary Ground Logistics..." sentence.
- **Nav Consistency:** Ensure "Destinations" button uses the exact same typography, font size (`text-xs`), weight (`font-medium`), casing (`uppercase tracking-wider`), and hover states as all sibling links.
- **Mobile Header:** Remove duplicate "PLAN" button from the mobile header to let the brand logo breathe and give the hamburger menu (`☰`) an unobstructed, prominent 44×44px touch target.

---

### Component 3: Homepage Sections & Rhythm (Section C)

#### [NEW] [CarouselContainer.tsx](file:///c:/Users/SHOURAYAVARDHAN/OneDrive/Desktop/ficlient/frontend/src/components/ui/CarouselContainer.tsx)
- Horizontal scroll-snap container on mobile (`flex overflow-x-auto snap-x snap-mandatory scrollbar-none gap-4 pb-4 -mx-4 px-4`).
- Provides a visible peek of the subsequent card (e.g. `w-[84vw] shrink-0 snap-center sm:w-auto`).
- Seamlessly switches to standard CSS grid on desktop (`sm:grid sm:overflow-visible`).
- Fully accessible via touch gestures and keyboard left/right arrow navigation.

#### [MODIFY] [TourCard.tsx](file:///c:/Users/SHOURAYAVARDHAN/OneDrive/Desktop/ficlient/frontend/src/components/ui/TourCard.tsx), [DestinationCard.tsx](file:///c:/Users/SHOURAYAVARDHAN/OneDrive/Desktop/ficlient/frontend/src/components/ui/DestinationCard.tsx), [HotelCard.tsx](file:///c:/Users/SHOURAYAVARDHAN/OneDrive/Desktop/ficlient/frontend/src/components/ui/HotelCard.tsx)
- Replace empty grey blocks with rich 4:3 / 3:2 visual placeholder areas featuring warm amber/dusk gradients, heritage jali patterns, and regional landmark vector silhouettes.

#### [MODIFY] [page.tsx](file:///c:/Users/SHOURAYAVARDHAN/OneDrive/Desktop/ficlient/frontend/src/app/page.tsx)
- **Circuits, Regions, Palaces:** Wrap lists in `CarouselContainer` for mobile-first ergonomics.
- **Full-Bleed Image Band:** Add cinematic Thar Desert Twilight / Mehrangarh panorama band with editorial caption.
- **Editorial Split Section:** Add side-by-side "The Sovereign Host vs. The Booking Engine" comparison.
- **Quote Band:** Full-width luxury quote block with Cormorant Garamond typography.

---

### Component 4: Testing & Proof (Section D)

#### [MODIFY] [tests/overflow.spec.ts](file:///c:/Users/SHOURAYAVARDHAN/OneDrive/Desktop/ficlient/frontend/tests/overflow.spec.ts)
- **Bounding Box Overflow Assertion:**
  - Evaluates all visible, non-decorative elements (excluding `aria-hidden="true"`).
  - Asserts `rect.right <= window.innerWidth + 1` and `rect.left >= -1`.
  - Catches content clipped by `overflow-x: clip`.
- **Proof of Failure / Regression Test:**
  - Document test failure on un-fixed state, then verify 100% pass on fixed state.
- **Axe-core Accessibility Suite:**
  - Install `@axe-core/playwright` and test for WCAG AA contrast violations (`color-contrast` rule).
- **Lighthouse Mobile Audit:**
  - Execute mobile Lighthouse audit with targets: Performance $\ge 90$, Accessibility $\ge 95$, Best Practices $\ge 95$, SEO $\ge 95$.

---

## Verification Plan

### Automated Tests
1. `npm run typecheck` $\rightarrow$ 0 TypeScript errors.
2. `npm run lint` $\rightarrow$ 0 ESLint warnings/errors.
3. `npx playwright test` $\rightarrow$ Viewport bounds tests (375, 390, 768, 1280, 1920 px), mobile navigation test, and axe-core accessibility test all passing.
4. `lighthouse` mobile CLI execution against `http://localhost:3000`.

### Visual Deliverables
- Capture screenshots via Playwright after animation settlement:
  - 375×812 viewports: Hero, Circuits carousel, Regions carousel, Palaces carousel, Testimonials/Quote, Footer.
  - 1280×800 viewports: Hero above-the-fold, mid-page editorial section.
- Compile self-critique table scored out of 10 across all 8 dimensions.
- Update `walkthrough.md`, `CHANGELOG.md`, and `build-graph.json`.
