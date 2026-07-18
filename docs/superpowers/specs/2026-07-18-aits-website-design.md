# AITS Website — Design Specification

**Date:** 2026-07-18
**Project:** Corporate website for Appiah Information Technology Systems (AITS), Accra, Ghana
**Status:** Approved design, pending implementation plan

---

## 1. Context and Positioning

AITS is an IT consulting, AI, software development, and cybersecurity firm based in Accra, Ghana, founded January 2025 and led by Eric Appiah.

### Positioning decision: founder-led

The site leads with Eric Appiah as the credentialed principal, with AITS as the delivery vehicle. This was chosen deliberately over a corporate-anonymous framing.

**Rationale.** AITS is approximately eighteen months old and cannot honestly claim a decade of enterprise delivery. Eric Appiah can: ~10 years of practice, two master's degrees, ISO certifications, national awards, and roughly 45 delivered training and speaking engagements. Enterprise consulting buyers buy the principal. The credibility is real and it is personal, so the site says so.

### Attribution rules (binding on all content)

Many marquee organisations in Eric's record were engaged through **Mobile Web Ghana** or via speaking platforms, not as AITS clients. Misattributing them would be both inaccurate and a reputational and legal risk.

The following rules are non-negotiable in all copy:

1. **No organisation is presented as an AITS client** unless it is confirmed as one with permission to be named.
2. **No third-party logos** appear in any "Trusted By" or client context without written permission.
3. Training and speaking work is described with accurate framing, e.g. *"AI training delivered for AngloGold Ashanti Ghana, in partnership with Mobile Web Ghana."*
4. **No invented metrics.** Any performance or business figure must be measured. Where no measurement exists, outcomes are described qualitatively.
5. **No fabricated testimonials, client names, or statistics.**

There is no "Trusted By" client logo carousel in phase one. It is replaced by a **Training & Speaking Engagements** section listing institutions in text, with accurate attribution.

### Credible material available (from CV, verified)

- **Education:** MSc Cybersecurity and Digital Forensics (2025); MSc Environmental Sustainability and Management (2024); BSc Computer Science, GIMPA (2022); Executive Certificate in Business Administration, Accra Business School (2023); Data Science and AI Principles, Harvard Online (2026)
- **Certifications:** ISO/IEC 27001, ISO 9001, ISO/IEC 20000 (Skill Front); Accredited Cybersecurity Professional (Ghana Cybersecurity Authority, 2026); Certified Network Security Specialist (International CyberSecurity Institute UK); Certified in AI Security and Governance (Securiti); Prompt Engineering & Programming with OpenAI (Columbia, 2026); West African Regional AI Training (US Embassy Ghana / Google Research, 2026); Professional Diploma in ESG Strategy (ESG Institute UK)
- **Awards:** Tech Personality of the Year Ghana 2023 (Ghana Youth Awards); Global Sustainability Champion Award 2024 and 2025
- **Operational proof:** 20+ active websites maintained; VPS and cPanel administration; Microsoft 365 estate management
- **Engagements:** ~45 training and speaking records, including AngloGold Ashanti Ghana, OXFAM Ghana, US Embassy Ghana American Spaces, GIMPA, Oxford Africa Women Leadership Institute, IPRA, Mac Partners Mining, Anagkazo Bible and Ministry Training College
- **Concurrent roles:** Country Head Ghana, The ESG Institute UK; Lead Instructor (Digital Marketing), GENERATION / Mobile Web Ghana; AI Tools Trainer, Mobile Web Ghana

---

## 2. Goals

1. Generate qualified consulting and training enquiries
2. Establish AITS as a credible enterprise-capable firm in Ghana and West Africa
3. Rank for service-plus-location search terms (e.g. "corporate AI training Ghana", "ISO 27001 consultant Ghana")
4. Convert visitors to consultation bookings

**Primary conversion action:** Book a Consultation (Calendly).
**Secondary:** Contact form submission. **Tertiary:** newsletter signup.

---

## 3. Information Architecture

**Navigation:** Services · Industries · Training · Work · About · Insights · Contact, plus a persistent **Book a Consultation** header button.

### Pages (21)

| Route | Purpose |
|---|---|
| `/` | Homepage — summary, routes to depth |
| `/services` | Overview of all eight service lines |
| `/services/artificial-intelligence` | AI automation, agents, chatbots, voice AI, BI |
| `/services/ai-training` | Corporate AI training (flagship offer) |
| `/services/it-consulting` | Digital transformation, strategy, cloud, process automation |
| `/services/it-support` | Managed IT, network, server administration, help desk |
| `/services/cybersecurity` | Assessment, ISO 27001 readiness, awareness training |
| `/services/software-development` | Web apps, enterprise systems, ERP/CRM, mobile |
| `/services/web-development` | Corporate, e-commerce, education, government portals |
| `/services/digital-marketing` | SEO, PPC, social, marketing automation |
| `/industries` | Overview of all thirteen sectors |
| `/industries/[sector]` | All thirteen built as full pages: government, mining, healthcare, banking, insurance, education, manufacturing, logistics, ngos, retail, construction, agriculture, hospitality |
| `/training` | Course catalogue, engagement record, booking |
| `/work` | Live-site grid plus anonymised case studies |
| `/about` | Company story, founder credentials, awards, engagements |
| `/insights` | Article index |
| `/insights/[slug]` | Article detail |
| `/contact` | Form, details, map, Calendly |
| `/privacy`, `/terms` | Legal |

### Departures from the original brief

- **AI Training promoted to a first-class service page.** It is the most evidenced offer in the record and the best target for paid traffic.
- **All thirteen industry pages built** (decision by Eric, 2026-07-18, overriding the earlier four-page recommendation). The risk this carries is that near-duplicate sector pages are treated as low-value by search engines. **Mitigation, binding:** each page must carry genuinely sector-specific content — the regulatory context, the named systems and workflows of that sector, and the specific problems AITS addresses within it. No page is shipped as a find-and-replace of another. If a sector cannot support distinct content, it is cut back to a card on `/industries` rather than shipped thin.
- **Penetration testing scoped carefully.** The cybersecurity page is built around assessment, ISO 27001 readiness, and awareness training. Penetration testing is framed as a scoped engagement rather than a productised offer. **Open item:** confirm that Ghana Cybersecurity Authority accreditation covers commercial offensive testing before advertising it.
- **No live chat in phase one.** An unstaffed chat widget damages trust with enterprise buyers.
- **No client logo carousel** (see attribution rules).

### Homepage section order

1. Hero — headline, value proposition, dual CTA, canvas particle background
2. Credibility strip — awards, certifications, years of practice, sites maintained
3. Services summary — eight cards linking to service pages
4. About / founder introduction — photo, credentials, link to `/about`
5. AI Solutions showcase
6. Industries grid
7. Work — live-site grid preview
8. Training & Speaking Engagements — accurately attributed
9. Process — Discovery → Consultation → Strategy → Design → Development → Testing → Deployment → Support
10. Why AITS — feature grid
11. Insights preview
12. CTA band
13. Footer

**Deferred until content exists:** testimonials carousel (no testimonials on hand), animated statistics beyond verified figures.

---

## 4. Design System

### Palette

Derived from the AITS logo (green-to-teal gradient wordmark), decision by Eric 2026-07-18. The brief's original navy/cyan/violet scheme is superseded — it conflicted with the mark.

| Token | Value | Use |
|---|---|---|
| `petrol-900` | `#0A3B4D` | Primary dark surface |
| `petrol-800` | `#0F4C63` | Layered dark surface (sampled from logo terminus) |
| `petrol-700` | `#166480` | Borders, tertiary dark |
| `green-600` | `#0E8A3E` | Primary action, sampled from logo origin |
| `green-500` | `#12A34B` | Hover state, lighter accent |
| `teal-400` | `#22D3B8` | Small highlights, active states |
| `white` | `#FFFFFF` | Light surface |
| `gray-50` | `#F4F7F6` | Alternating section background |
| `gray-500` | `#5F6E71` | Secondary text (revised 2026-07-18: the original `#7F8C90` measured 3.47:1 on white and failed AA) |
| `charcoal` | `#14201F` | Body text on light |

**Signature gradient:** `#0E8A3E → #0F4C63`, matching the logo. Reserved for the hero, the CTA band, and section-header accent rules — no more than four uses sitewide.

**Violet is dropped.** Cyan is replaced by teal `#22D3B8` as a small highlight only, never a surface. Restraint is the signal of seniority — the failure mode is gradient-everywhere, which reads as consumer crypto rather than enterprise consultancy.

**Positioning note:** the green is a genuine differentiator. The consulting sector defaults to blue; a teal-green enterprise brand is distinctive in the Ghanaian market and quietly reinforces Eric's ESG and sustainability credentials, which no competing Accra IT consultancy holds.

**Contrast, measured 2026-07-18** (an earlier estimate of ~3.9:1 in this document was wrong; these are computed values):

| Pair | Ratio | Result |
|---|---|---|
| White on `#0E8A3E` (brand green) | 4.45:1 | **Fails** AA (needs 4.5) |
| White on `#0B6F32` (button green) | 6.30:1 | Passes |
| `#5F6E71` on white | 5.31:1 | Passes |
| `#14201F` on `#F4F7F6` | 15.51:1 | Passes |
| White on `#0A3B4D` | 12.03:1 | Passes |
| `#E8EDEC` on `#0A3B4D` (dark mode body) | 10.17:1 | Passes |
| `#22D3B8` on `#0A3B4D` (dark mode accent) | 6.35:1 | Passes |

Primary buttons therefore use `#0B6F32`. The brand green is reserved for large text and UI surfaces, never small body copy.

### Typography

- **Plus Jakarta Sans** — headings
- **Inter** — body
- Self-hosted via `next/font`; no external requests, no layout shift

**Scale:** Display 60/72 · H1 48 · H2 36 · H3 24 · Body 17 · Small 15.
Body line-height 1.7, measure capped at 68 characters.

### Spacing

4px base unit. Section vertical rhythm: 96px mobile, 160px desktop.

### Components

shadcn/ui (Radix primitives) for correct keyboard and screen-reader semantics by default: buttons (primary/secondary/ghost), cards, section headers, stat blocks, accordion, tabs, form fields with inline validation, breadcrumbs, testimonial and article cards, mobile navigation.

### Motion

Framer Motion only. CSS for gradients and scroll effects. No GSAP, no Three.js, no Lottie.

- Scroll reveal: 20px rise, 500ms, 60ms stagger
- Hover: 2px lift
- Counters animate once on entry
- All motion respects `prefers-reduced-motion`

**Rationale for departing from the brief:** loading Framer Motion, GSAP, and Three.js together costs roughly 150–200KB before first paint and directly contradicts the brief's own Core Web Vitals requirement. On the mid-range Android devices and variable connectivity typical of the West African audience this is the difference between a fast and a slow site.

### Hero effect

Canvas particle-network (drifting connected nodes, suggesting a neural graph), ~3KB. Pauses off-screen and on tab hide. Degrades to static gradient on low-end devices and under reduced-motion.

### Dark mode

Included. The palette is navy-native, so the incremental cost is low.

### Accessibility — WCAG 2.2 AA

4.5:1 minimum contrast on body text, visible focus indicators, semantic landmarks, skip link, labelled form fields, full keyboard operability, reduced-motion support.

**Note:** white on the brand green `#0E8A3E` fails AA at body size (~3.9:1). See the contrast requirement in the palette section — buttons use the deepened `#0B6F32`, and green is never used behind small white text.

---

## 5. Technical Architecture

### Stack

Next.js 15 (App Router), React 19, TypeScript (strict), Tailwind CSS v4, shadcn/ui, Framer Motion, Vercel.

### Content layer

All content lives as typed modules under `src/content/`:

```
src/content/
  services.ts      # 8 services: slug, summary, capabilities, outcomes, FAQ, CTA
  industries.ts    # 13 entries, 4 flagged hasPage
  engagements.ts   # ~45 training/speaking records
  credentials.ts   # degrees, certifications, awards
  projects.ts      # live sites + anonymised case studies
  courses.ts       # training catalogue
  insights/*.mdx   # articles
  site.ts          # contact details, social, nav, config
```

Service and industry pages are single templates driven by `generateStaticParams`. Adding a service is a data entry, not a new page. Contact details change in one file. When a CMS is later warranted, the data layer is swapped without touching components.

### Component organisation

```
src/components/
  ui/         # shadcn primitives
  layout/     # header, footer, nav, mobile menu
  sections/   # Hero, ServiceGrid, Stats, Process, Engagements, CTA
  motion/     # Reveal, Stagger, Counter
```

Sections are props-driven and reused across pages, preventing 21 bespoke layouts that drift apart.

### Rendering

Fully static at build time. No database. Only the contact form invokes a server route handler.

### Forms and lead capture

- Contact form → React Hook Form + Zod, validated client and server side → route handler → **Resend** → business inbox
- Honeypot field plus endpoint rate limiting
- Explicit success and failure states; failures are surfaced to the user, never silently swallowed
- **Book a Consultation** → Calendly (embedded on `/contact`, linked from header). If no scheduler account exists at build time, this CTA routes to the contact form rather than to a dead link
- Newsletter → Mailchimp or equivalent

### SEO

Per-page metadata from the content layer; OpenGraph images; `sitemap.xml`; `robots.txt`; canonical URLs. Schema.org: `Organization`, `LocalBusiness` (Accra address), `Service` per service page, `Person` (founder), `Article` (posts). `LocalBusiness` markup is what surfaces the firm in local search and is commonly omitted.

### Performance budget

- First-load JS < 130KB
- LCP < 2.0s on 4G
- CLS < 0.05
- All images via `next/image`, AVIF/WebP, explicit dimensions

Verified with Lighthouse; actual measured numbers reported, not asserted.

### PWA

Manifest, icons, offline fallback. Installable. No aggressive service-worker caching (causes stale-content bugs on a frequently-updated site).

### Explicitly out of scope for phase one

CMS · live chat · client logo carousel · testimonials · portfolio with named clients · nine remaining industry pages · GSAP · Three.js · Lottie

---

## 6. Content Plan

### Written by Claude, reviewed by Eric

All service, industry, about, and training page copy is drafted from CV material and reviewed before publication. No page ships with placeholder text or unverified claims.

### Insights — three launch articles

1. AI adoption for African SMEs
2. ISO 27001 for Ghanaian organisations
3. AI governance and responsible AI

**Condition:** the Insights section ships only if there is intent to publish roughly monthly. A stale blog is worse than none. If not, the section is cut.

### Assets required from Eric

| Asset | Status | Notes |
|---|---|---|
| AITS logo | **Received** (PNG, 2026-07-18) | Green-to-teal gradient wordmark with circuit-node motif. **SVG still wanted** — the PNG will not scale cleanly in the header or on retina displays |
| Domain | **Confirmed** | `aitsapp.com` |
| Founder headshot | **Required** | Highest-impact asset given founder-led positioning |
| Public URLs of sites built | **Required** | Live-work grid |
| 2–3 projects for anonymised write-up | **Required** | Client need, action taken, outcome |
| Business email on own domain | **Strongly recommended** | Now straightforward: `eric@aitsapp.com` or `hello@aitsapp.com`. A Gmail address in the footer undercuts enterprise positioning more than any design choice can compensate for |
| Calendly / Cal.com account | Recommended | Otherwise CTA routes to contact form |
| Mailing list tool | Optional | Otherwise newsletter is deferred |
| Confirmed AITS clients with naming permission | Optional | Unlocks a named-client section later |
| Verified statistics | Optional | Only measured figures are published |

---

## 7. Verification

Before completion:

- TypeScript strict, no `any`; ESLint and Prettier clean
- Production build succeeds
- Every route rendered and checked in a real browser
- Contact form submitted end-to-end and receipt confirmed
- Mobile navigation exercised at 375px
- Keyboard-only traversal reaches all interactive elements
- Lighthouse run; measured scores reported
- Colour contrast verified against WCAG 2.2 AA

Results are reported as observed, including any failures.

---

## 8. Open Items

1. SVG version of the logo (PNG usable meanwhile; will trace a vector wordmark if none exists)
3. Confirmation that cybersecurity accreditation covers commercial penetration testing
4. Decision on whether Insights will be maintained monthly
5. Business email on `aitsapp.com`
6. Founder headshot
7. Live site URLs and case study material
8. Client logos — Eric will supply later, subject to the §1 attribution rules (permission required before any logo is shown in a client context)
