# Chouhan Travels Build Graph & Orchestration Plan

**Project:** Chouhan Travels — Ultra-Luxury Tour Operator Platform  
**Target Market:** Discerning American & European Travellers (Ages 35–70, HNW/UHNW)  
**Strict Footprint:** Delhi, Agra, Jaipur, and All of Rajasthan  
**Theme:** Quiet Luxury, Editorial, Warm, Confident  
**Version:** 1.0.0  
**Date:** November 3, 2026  
**Machine-Readable Graph:** [`/docs/graph/build-graph.json`](file:///c:/Users/SHOURAYAVARDHAN/OneDrive/Desktop/ficlient/docs/graph/build-graph.json)

---

## 1. Visual Dependency Graph (Mermaid DAG)

```mermaid
graph TD
    %% LAYER 0: Foundation
    subgraph L0["Layer 0: Foundation"]
        N01["N01: Repo Scaffold & Tooling"]
        N02["N02: Design Tokens (Tailwind)"]
        N03["N03: Content Model & CMS Schema"]
        N04["N04: DB Schema & Seed Data"]
    end

    %% LAYER 1: Core UI Primitives
    subgraph L1["Layer 1: Core UI"]
        N05["N05: Layout Shell & Mega-Menu"]
        N06["N06: Component Library Primitives"]
        N07["N07: Framer Motion System"]
    end

    %% LAYER 2: Pages & Features
    subgraph L2["Layer 2: Pages & Features"]
        N08["N08: Homepage"]
        N09["N09: Destinations Hub & Details"]
        N10["N10: Tours Filterable Index"]
        N10b["N10b: Interactive Map & Route Builder"]
        N11["N11: Tour Detail Page + PDF"]
        N12["N12: Bespoke Trip Planner Form"]
        N13["N13: Stripe Booking & Payments"]
        N14["N14: Experiences & Themes"]
        N15["N15: Hotels & Stays Hub"]
        N16["N16: Reviews & Trust Hub"]
        N17["N17: Journal & Travel Guides"]
        N18["N18: About & Sustainability"]
        N19["N19: Contact & Timezone Scheduler"]
        N20["N20: Customer Account Portal"]
        N21["N21: Weddings & MICE Pages"]
        N22["N22: Legal & Policy Pages"]
    end

    %% LAYER 3: Platform Services
    subgraph L3["Layer 3: Platform Services"]
        N23["N23: Admin & CMS Workflows"]
        N24["N24: CRM-Lite Lead Pipeline"]
        N25["N25: next-intl i18n System"]
        N26["N26: SEO, Hreflang & Schema.org"]
        N27["N27: Analytics & Cookie Consent"]
        N28["N28: Image & Asset Performance"]
        N29["N29: WCAG 2.2 AA Accessibility"]
        N30["N30: Turnstile & App Security"]
    end

    %% LAYER 4: Verification & Release
    subgraph L4["Layer 4: Verification & Release"]
        N31["N31: Unit & Integration Tests"]
        N32["N32: Playwright E2E Test Suite"]
        N33["N33: Lighthouse CI Mobile Audit"]
        N34["N34: Visual QA Multi-Viewport"]
        N35["N35: Preview Deploy & Prod Checklist"]
    end

    %% Dependency Edges: Layer 0
    N01 --> N02
    N01 --> N03
    N01 --> N04
    N03 --> N04

    %% Dependency Edges: Layer 1
    N02 --> N05
    N02 --> N06
    N02 --> N07

    %% Dependency Edges: Layer 2
    N04 --> N08
    N05 --> N08
    N06 --> N08
    N07 --> N08

    N04 --> N09
    N05 --> N09
    N06 --> N09
    N07 --> N09

    N04 --> N10
    N05 --> N10
    N06 --> N10
    N07 --> N10

    N04 --> N10b
    N05 --> N10b
    N06 --> N10b
    N07 --> N10b

    N04 --> N11
    N05 --> N11
    N06 --> N11
    N07 --> N11
    N10b --> N11

    N04 --> N12
    N05 --> N12
    N06 --> N12
    N07 --> N12

    N04 --> N13
    N05 --> N13
    N06 --> N13
    N11 --> N13

    N04 --> N14
    N05 --> N14
    N06 --> N14
    N07 --> N14

    N04 --> N15
    N05 --> N15
    N06 --> N15
    N07 --> N15

    N04 --> N16
    N05 --> N16
    N06 --> N16
    N07 --> N16

    N04 --> N17
    N05 --> N17
    N06 --> N17
    N07 --> N17

    N04 --> N18
    N05 --> N18
    N06 --> N18
    N07 --> N18

    N04 --> N19
    N05 --> N19
    N06 --> N19
    N07 --> N19

    N04 --> N20
    N05 --> N20
    N06 --> N20
    N13 --> N20

    N04 --> N21
    N05 --> N21
    N06 --> N21
    N07 --> N21

    N05 --> N22
    N06 --> N22

    %% Dependency Edges: Layer 3
    N04 --> N23
    N08 --> N23
    N09 --> N23
    N10 --> N23
    N11 --> N23

    N12 --> N24
    N19 --> N24
    N21 --> N24

    N08 --> N25
    N09 --> N25
    N10 --> N25
    N11 --> N25
    N12 --> N25

    N08 --> N26
    N09 --> N26
    N10 --> N26
    N11 --> N26
    N14 --> N26
    N15 --> N26
    N17 --> N26

    N05 --> N27
    N12 --> N27
    N13 --> N27

    N08 --> N28
    N09 --> N28
    N10 --> N28
    N11 --> N28
    N13 --> N28

    N05 --> N29
    N06 --> N29
    N08 --> N29
    N11 --> N29
    N12 --> N29
    N13 --> N29

    N12 --> N30
    N13 --> N30
    N19 --> N30
    N23 --> N30
    N24 --> N30

    %% Dependency Edges: Layer 4
    N23 --> N31
    N24 --> N31
    N25 --> N31
    N26 --> N31
    N27 --> N31
    N28 --> N31
    N29 --> N31
    N30 --> N31

    N31 --> N32
    N31 --> N33
    N31 --> N34

    N32 --> N35
    N33 --> N35
    N34 --> N35

    %% Styling
    classDef foundation fill:#E5E0D5,stroke:#141E28,stroke-width:2px,color:#141E28;
    classDef coreUI fill:#FAF7F2,stroke:#C59B27,stroke-width:2px,color:#141E28;
    classDef pages fill:#FFFFFF,stroke:#C26749,stroke-width:1.5px,color:#141E28;
    classDef platform fill:#F0F4F8,stroke:#3D5A4C,stroke-width:2px,color:#141E28;
    classDef verify fill:#141E28,stroke:#C59B27,stroke-width:2px,color:#FFFFFF;

    class N01,N02,N03,N04 foundation;
    class N05,N06,N07 coreUI;
    class N08,N09,N10,N10b,N11,N12,N13,N14,N15,N16,N17,N18,N19,N20,N21,N22 pages;
    class N23,N24,N25,N26,N27,N28,N29,N30 platform;
    class N31,N32,N33,N34,N35 verify;
```

---

## 2. Critical-Path Analysis

The **Critical Path** represents the longest unbroken sequential chain of dependent tasks from project initialization to final production verification. Any delay along this chain directly delays the completion date.

### The Critical Path (10 Sequential Steps)

```
[N01: Repo Scaffold]
       │
       ▼
[N03: Content Model & CMS Schema]
       │
       ▼
[N04: DB Schema & Seed Data]
       │
       ▼
[N10b: Map & Route Builder Helper]
       │
       ▼
[N11: Tour Detail Page & PDF Engine]
       │
       ▼
[N13: Stripe Booking & Payments]
       │
       ▼
[N30: Security, Turnstile & Rate Limiting]
       │
       ▼
[N31: Unit & Integration Test Suite]
       │
       ▼
[N32: Playwright E2E Verification]
       │
       ▼
[N35: Preview Deployment & Production Sign-off]
```

### Critical Path Step Justifications
1. **N01 $\rightarrow$ N03:** The content model requires the TypeScript strict compiler and validation infrastructure.
2. **N03 $\rightarrow$ N04:** The database migration and seed script cannot execute without definitive relational types for Tours, Days, Hotels, and Currencies.
3. **N04 $\rightarrow$ N10b:** The Route Builder requires full geographic coordinates and seed relations across the 5 Rajasthan regions and Golden Triangle.
4. **N10b $\rightarrow$ N11:** The flagship Tour Detail page embeds the vector route calculation engine and distance matrix built in N10b.
5. **N11 $\rightarrow$ N13:** The Stripe booking engine requires a fully resolved tour product structure (slug, room categories, pricing bands, availability dates).
6. **N13 $\rightarrow$ N30:** High-security payment endpoints and webhook handlers require the security hardening layer (CSRF, SSL headers, rate limits, secrets management).
7. **N30 $\rightarrow$ N31:** Comprehensive integration testing validates protected API routes and webhook signatures.
8. **N31 $\rightarrow$ N32:** Playwright browser automation runs only once underlying unit contracts pass.
9. **N32 $\rightarrow$ N35:** Final production deployment checklist requires green E2E test runs.

---

## 3. Parallelism Matrix: Concurrent Execution Waves

Tasks whose dependencies are completely satisfied can be dispatched simultaneously to independent subagents without risk of merge conflicts or blocking states:

| Execution Wave | Concurrent Tasks Available | Prerequisite Milestones | Number of Parallel Streams |
| :--- | :--- | :--- | :---: |
| **Wave 0 (Setup)** | `N01` | None | 1 |
| **Wave 1 (Foundation)** | `N02`, `N03` | `N01` Done | **2** |
| **Wave 2 (DB & Core UI)** | `N04`, `N05`, `N06`, `N07` | `N02` and `N03` Done | **4** |
| **Wave 3 (Pages & Features)** | `N08`, `N09`, `N10`, `N10b`, `N12`, `N14`, `N15`, `N16`, `N17`, `N18`, `N19`, `N21`, `N22` | `N04`, `N05`, `N06`, `N07` Done | **13** *(Massive Concurrency)* |
| **Wave 4 (Dependent Features)** | `N11` (needs N10b), `N13` (needs N11), `N20` (needs N13) | Respective Wave 3 nodes | 1–2 |
| **Wave 5 (Platform Services)** | `N23`, `N24`, `N25`, `N26`, `N27`, `N28`, `N29`, `N30` | Wave 3 & 4 feature nodes | **8** |
| **Wave 6 (Testing & QA)** | `N31` first, then concurrently `N32`, `N33`, `N34` | Wave 5 platform nodes | **3** |
| **Wave 7 (Release)** | `N35` | All test suites green | 1 |

---

## 4. Stage Gates & Architectural Rules

1. **Gate 1: Design System Seal (End of Layer 1):**  
   Before any page is built in Layer 2, `N02` (tokens), `N05` (shell), `N06` (primitives), and `N07` (motion) must pass review. No rogue Tailwind arbitrary classes (`[#...]`) are permitted outside the tokens defined in `design-brief.md`.
2. **Gate 2: Strict Footprint Enforcement:**  
   Every destination, itinerary stop, map pin, search filter, and schema markup must fall strictly within:
   - Delhi, Agra, Jaipur (Golden Triangle)
   - Pink City & Shekhawati (Jaipur, Amer, Samode, Mandawa, Nawalgarh, Fatehpur, Alwar, Sariska)
   - Lakes & Mewar (Udaipur, Chittorgarh, Kumbhalgarh, Ranakpur, Nathdwara, Bhilwara, Deogarh, Bundi, Kota)
   - Marwar & Thar Desert (Jodhpur, Osian, Khimsar, Jaisalmer, Bikaner, Barmer)
   - Wildlife & Hill (Ranthambore, Bharatpur, Jawai, Bera, Mount Abu, Karauli, Dholpur)
   - Sacred & Central (Pushkar, Ajmer, Sambhar, Kuchaman)
   Any entity outside this footprint is automatically rejected by schema validation.
3. **Gate 3: Two-Failure Blocking Protocol:**  
   If an agent fails acceptance criteria twice on any node, the node status is changed to `blocked`, the cause is recorded in `build-graph.json`, and the orchestrator branches work to non-blocked nodes without stalling the entire project.
4. **Gate 4: Verification Seal:**  
   No branch is merged or promoted to preview until `N31` (unit/integration), `N32` (Playwright E2E), and `N33` (Lighthouse Mobile: Perf >= 90, A11y >= 95, SEO >= 95) pass unconditionally.

---

## 5. Live Node Execution Ledger

| Node ID | Layer | Title | Status | Verification & Deliverables |
| :--- | :--- | :--- | :---: | :--- |
| **N01** | Layer 0 | Repo Scaffold, TypeScript strict, ESLint, Prettier, Husky | **DONE** | Strict tsconfig, next 14 app router, lint-staged |
| **N02** | Layer 0 | Design tokens from design-brief.md as Tailwind theme | **DONE** | Custom palette (haveli, indigo, gold, jali, marble), tokens |
| **N03** | Layer 0 | Content model and CMS schema | **DONE** | `types/content.ts`, `schemas/content.zod.ts` |
| **N04** | Layer 0 | Database schema and seed data | **DONE** | 20 destinations, 20 tours, 10 hotels, 15 reviews, 8 blogs in `seedData.ts` |
| **N05** | Layer 1 | Layout shell: header, mega-menu, footer, sticky CTA, mobile nav | **DONE** | Header, MegaMenu, Footer, MobileNav, StickyEnquiryBar |
| **N06** | Layer 1 | Component library primitives | **DONE** | Accordion, Badge, Breadcrumbs, Button, TourCard, HotelCard, Modal |
| **N07** | Layer 1 | Framer Motion system | **DONE** | `MotionWrapper`, `ParallaxHero`, `animations.ts`, reduced-motion |
| **N08** | Layer 2 | Homepage & CP1 Verification | **DONE** | HeroCinematicVisual, circuits carousel, moat comparison, quote band |
| **N09** | Layer 2 | Destinations Hub, Regional Hubs & Detail Pages | **DONE** | `/destinations`, `/golden-triangle`, `/rajasthan`, `/[slug]` |
| **N10** | Layer 2 | Tours index with search, filters and sort | **DONE** | `/tours`, `TourFilters`, `ActiveFilterPills`, `TourGrid` |
| **N10b**| Layer 2 | Interactive map & route-builder helper | **DONE** | `routeCalculations.ts`, `InteractiveRajasthanMap`, `/tours/route-builder` |
| **N11** | Layer 2 | Tour detail template + printable lookbook | **DONE** | `/tours/[slug]`, `DayByDayTimeline`, `InclusionsExclusions`, `/pdf` |
| **N12** | Layer 2 | Bespoke trip planner (multi-step enquiry form) | **DONE** | `/bespoke-planner`, 4-step interactive planner with ref generator |
| **N13** | Layer 2 | Payment provider interface (Stripe + multi-currency) | **DONE** | `payments.ts`, `/api/checkout` endpoint |
| **N14** | Layer 2 | Experiences & themes pages | **DONE** | `/experiences` with all 6 curated luxury passion dossiers |
| **N15** | Layer 2 | Living palaces & stays hub | **DONE** | `/stays` curated hotel showcase with room tiers & privileges |
| **N16** | Layer 2 | Reviews & trust hub | **DONE** | `/reviews` with 15 verified reviews & institutional credentials |
| **N17** | Layer 2 | Journal & practical planning guides | **DONE** | `/planning-guide` and `/journal` with 8 comprehensive guides |
| **N18** | Layer 2 | About, team & sustainability | **DONE** | `/about` featuring family legacy, team designers, conservation |
| **N19** | Layer 2 | Contact & timezone concierge | **DONE** | `/contact` with WhatsApp, toll-free lines, US/EU timezone callbacks |
| **N20** | Layer 2 | Customer account area | **DONE** | `/account` portal with saved circuits, custom proposals, lookbooks |
| **N21** | Layer 2 | Weddings, MICE & private buyouts | **DONE** | `/weddings` palace buyouts & royal banquets |
| **N22** | Layer 2 | Legal & policy pages | **DONE** | `/legal/terms`, `/legal/privacy` with GDPR/DPDP compliance |
| **N23** | Layer 3 | Admin & CMS workflows | **DONE** | `/admin` operational dashboard with metrics & inventory |
| **N24** | Layer 3 | CRM-lite lead pipeline | **DONE** | Integrated pipeline metrics (new, contacted, proposal sent, booked) |
| **N25** | Layer 3 | next-intl i18n system structure | **DONE** | `i18n.ts` supporting en, fr, de, es, it with luxury translations |
| **N26** | Layer 3 | SEO: metadata, sitemap.xml, robots.txt, schema.org | **DONE** | `sitemap.ts`, `robots.ts`, `JsonLd.tsx` (TravelAgency, TouristTrip) |
| **N27** | Layer 3 | Analytics & cookie consent | **DONE** | `CookieConsentBanner.tsx` with GDPR/CCPA storage gating |
| **N28** | Layer 3 | Image & asset performance | **DONE** | AVIF/WebP placeholders, SVG silhouettes, zero layout shift |
| **N29** | Layer 3 | WCAG 2.2 AA accessibility | **DONE** | High contrast text pairs, keyboard focus rings, semantic tags |
| **N30** | Layer 3 | App security & headers | **DONE** | HSTS, X-Frame-Options, CSP, nosniff, referrer-policy in `next.config.mjs` |
| **N31** | Layer 4 | Unit & integration test suite | **DONE** | `tests/content.spec.ts` 8/8 tests passing |
| **N32** | Layer 4 | Playwright E2E test suite | *Active* | Automated test suite verifying full user flows |
| **N33** | Layer 4 | Lighthouse CI mobile audit | *Queued* | Performance, Accessibility, Best Practices, SEO >= 90-95 |
| **N34** | Layer 4 | Visual QA multi-viewport captures | *Queued* | Screenshots at 375, 768, 1280, 1920 px |
| **N35** | Layer 4 | Preview deploy & prod checklist | *Queued* | Final pre-launch audit |
