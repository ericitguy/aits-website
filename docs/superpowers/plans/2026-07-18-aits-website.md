# AITS Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a 30-page statically-generated corporate website for Appiah Information Technology Systems (aitsapp.com) that generates qualified consulting and training enquiries.

**Architecture:** Next.js 15 App Router with all content held in typed, Zod-validated modules under `src/content/`. Service and industry pages are single templates driven by `generateStaticParams` over that data, so adding a service is a data entry rather than a new page. Everything renders statically at build time; only the contact form invokes a server route handler.

**Tech Stack:** Next.js 15 (App Router), React 19, TypeScript strict, Tailwind CSS v4, shadcn/ui (Radix), Framer Motion, Zod, React Hook Form, Resend, Vitest, Playwright. Deployed on Vercel. Node 20.19.4, npm 10.8.2.

**Spec:** `docs/superpowers/specs/2026-07-18-aits-website-design.md`

## Global Constraints

These apply to every task. Every task's requirements implicitly include this section.

**Content honesty (binding — see spec §1):**
- No organisation is presented as an AITS client unless confirmed with permission. AngloGold Ashanti, OXFAM Ghana, US Embassy Ghana, St. Gamel & St. Kathryn Hospital, Anagkazo, Mac Partners Mining and similar were engaged **through Mobile Web Ghana** or via speaking platforms. Frame exactly as: "delivered for X, in partnership with Mobile Web Ghana."
- No third-party logo in a client context without written permission. There is no "Trusted By" client logo carousel in this build.
- **No invented metrics, testimonials, client names, or statistics.** If a number is not in the spec's verified list, it does not go on the site. Unmeasured outcomes are described qualitatively.
- Verified figures only: 20+ active websites maintained; ~45 training and speaking engagements; awards and certifications as listed in spec §1.
- Penetration testing is framed as a scoped engagement, never a productised offer.

**Design tokens (exact values):**
- `petrol-900` `#0A3B4D` · `petrol-800` `#0F4C63` · `petrol-700` `#166480`
- `green-600` `#0E8A3E` · `green-500` `#12A34B` · `green-700` `#0B6F32` (button-safe)
- `teal-400` `#22D3B8` · `white` `#FFFFFF` · `gray-50` `#F4F7F6` · `gray-500` `#7F8C90` · `charcoal` `#14201F`
- Signature gradient `#0E8A3E → #0F4C63`, maximum four uses sitewide (hero, CTA band, section-header rules).
- **White text on `#0E8A3E` fails WCAG AA (~3.9:1). Buttons use `#0B6F32`.** Green is never a background for small white text.

**Typography:** Plus Jakarta Sans (headings), Inter (body), both self-hosted via `next/font`. Display 60/72 · H1 48 · H2 36 · H3 24 · Body 17 · Small 15. Body line-height 1.7, measure capped at 68 characters (`max-w-[68ch]`).

**Spacing:** 4px base. Section vertical rhythm 96px mobile / 160px desktop.

**Performance budget:** first-load JS < 130KB · LCP < 2.0s on 4G · CLS < 0.05. All images via `next/image`, AVIF/WebP, explicit dimensions.

**Accessibility:** WCAG 2.2 AA. 4.5:1 body contrast, visible focus rings, semantic landmarks, skip link, labelled fields, full keyboard operability, `prefers-reduced-motion` respected by all motion.

**Libraries explicitly forbidden:** GSAP, Three.js, Lottie. Framer Motion only, CSS for gradients and scroll effects.

**Conventions:** TypeScript strict, no `any`. Commit after every task. Domain `aitsapp.com`.

---

## File Structure

```
src/
  app/
    layout.tsx                      Root layout, fonts, header/footer, skip link
    page.tsx                        Homepage
    globals.css                     Tailwind v4 theme, tokens
    services/page.tsx               Services overview
    services/[slug]/page.tsx        Service template (8 pages)
    industries/page.tsx             Industries overview
    industries/[slug]/page.tsx      Industry template (13 pages)
    training/page.tsx
    work/page.tsx
    about/page.tsx
    insights/page.tsx
    insights/[slug]/page.tsx
    contact/page.tsx
    privacy/page.tsx
    terms/page.tsx
    api/contact/route.ts            Form handler
    sitemap.ts  robots.ts  manifest.ts
    opengraph-image.tsx
  components/
    ui/                             shadcn primitives
    layout/Header.tsx  MobileNav.tsx  Footer.tsx  SkipLink.tsx
    sections/Hero.tsx  ParticleField.tsx  CredibilityStrip.tsx
              ServiceGrid.tsx  IndustryGrid.tsx  FounderIntro.tsx
              AiShowcase.tsx  WorkPreview.tsx  Engagements.tsx
              Process.tsx  WhyAits.tsx  InsightsPreview.tsx  CtaBand.tsx
    motion/Reveal.tsx  Stagger.tsx  Counter.tsx
    forms/ContactForm.tsx
  content/
    schema.ts       Zod schemas for every content module
    site.ts         Contact details, nav, social, config
    services.ts     8 entries
    industries.ts   13 entries
    engagements.ts  ~45 records
    credentials.ts  degrees, certifications, awards
    projects.ts     live sites + anonymised case studies
    courses.ts      training catalogue
    insights/*.mdx  3 launch articles
  lib/
    contact-schema.ts   Shared Zod schema for the form (client + server)
    rate-limit.ts       In-memory limiter for the contact endpoint
tests/
  content.test.ts       Validates every content module against schema
  contact-schema.test.ts
  contrast.test.ts      Asserts token pairs meet WCAG AA
e2e/
  smoke.spec.ts         Routes render, nav works, keyboard reaches CTAs
```

---

### Task 1: Project scaffold and test harness

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `vitest.config.ts`, `playwright.config.ts`, `.gitignore`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`
- Test: `tests/smoke.test.ts`

**Interfaces:**
- Consumes: nothing
- Produces: a running Next.js app with `npm run dev`, `npm run build`, `npm test` (Vitest), `npm run e2e` (Playwright)

- [ ] **Step 1: Scaffold the app**

Run from the project root:

```bash
npx create-next-app@latest . --typescript --tailwind --app --src-dir --eslint --import-alias "@/*" --no-turbopack --yes
```

If the directory is non-empty (it contains `docs/` and `.git/`), the CLI will prompt; accept proceeding. Do not let it reinitialise git.

- [ ] **Step 2: Install remaining dependencies**

```bash
npm install framer-motion zod react-hook-form @hookform/resolvers resend clsx tailwind-merge class-variance-authority lucide-react
npm install -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/jest-dom @playwright/test
npx playwright install chromium
```

- [ ] **Step 3: Set TypeScript to strict**

In `tsconfig.json`, ensure `compilerOptions` contains:

```json
"strict": true,
"noUncheckedIndexedAccess": true,
"noImplicitOverride": true
```

- [ ] **Step 4: Configure Vitest**

Create `vitest.config.ts`:

```ts
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    include: ["tests/**/*.test.ts", "tests/**/*.test.tsx"],
  },
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
});
```

Add to `package.json` scripts:

```json
"test": "vitest run",
"test:watch": "vitest",
"e2e": "playwright test"
```

- [ ] **Step 5: Configure Playwright**

Create `playwright.config.ts`:

```ts
import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  use: { baseURL: "http://localhost:3000" },
  webServer: {
    command: "npm run build && npm run start",
    url: "http://localhost:3000",
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
  },
});
```

- [ ] **Step 6: Write a failing smoke test**

Create `tests/smoke.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { siteConfig } from "@/content/site";

describe("scaffold", () => {
  it("exposes the site domain", () => {
    expect(siteConfig.domain).toBe("aitsapp.com");
  });
});
```

- [ ] **Step 7: Run it and confirm it fails**

Run: `npm test`
Expected: FAIL — cannot resolve `@/content/site`.

- [ ] **Step 8: Create the minimal site config**

Create `src/content/site.ts`:

```ts
export const siteConfig = {
  name: "Appiah Information Technology Systems",
  shortName: "AITS",
  domain: "aitsapp.com",
  url: "https://aitsapp.com",
} as const;
```

- [ ] **Step 9: Run tests and the build**

Run: `npm test`
Expected: PASS.

Run: `npm run build`
Expected: build completes with no type errors.

- [ ] **Step 10: Commit**

```bash
git add -A
git commit -m "chore: scaffold Next.js app with Vitest and Playwright"
```

---

### Task 2: Design tokens, fonts, and a contrast guard

**Files:**
- Modify: `src/app/globals.css`, `src/app/layout.tsx`
- Create: `src/lib/tokens.ts`, `tests/contrast.test.ts`

**Interfaces:**
- Consumes: Task 1 scaffold
- Produces: `tokens` object from `@/lib/tokens` with the exact hex values; Tailwind theme variables `--color-petrol-900` etc. usable as `bg-petrol-900`, `text-green-600`; fonts `--font-heading`, `--font-body`

- [ ] **Step 1: Write the failing contrast test**

This test is the mechanism that stops the AA failure noted in the spec from reaching production.

Create `tests/contrast.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { tokens, contrastRatio } from "@/lib/tokens";

describe("token contrast (WCAG 2.2 AA)", () => {
  it("button green on white text meets 4.5:1", () => {
    expect(contrastRatio(tokens.green700, tokens.white)).toBeGreaterThanOrEqual(4.5);
  });

  it("brand green on white text does NOT meet 4.5:1 (documents why green700 exists)", () => {
    expect(contrastRatio(tokens.green600, tokens.white)).toBeLessThan(4.5);
  });

  it("body text on light background meets 4.5:1", () => {
    expect(contrastRatio(tokens.gray50, tokens.charcoal)).toBeGreaterThanOrEqual(4.5);
  });

  it("white text on primary dark surface meets 4.5:1", () => {
    expect(contrastRatio(tokens.petrol900, tokens.white)).toBeGreaterThanOrEqual(4.5);
  });

  it("secondary text on white meets 4.5:1", () => {
    expect(contrastRatio(tokens.white, tokens.gray500)).toBeGreaterThanOrEqual(4.5);
  });
});
```

- [ ] **Step 2: Run it and confirm it fails**

Run: `npm test tests/contrast.test.ts`
Expected: FAIL — cannot resolve `@/lib/tokens`.

- [ ] **Step 3: Implement tokens and the contrast function**

Create `src/lib/tokens.ts`:

```ts
export const tokens = {
  petrol900: "#0A3B4D",
  petrol800: "#0F4C63",
  petrol700: "#166480",
  green700: "#0B6F32",
  green600: "#0E8A3E",
  green500: "#12A34B",
  teal400: "#22D3B8",
  white: "#FFFFFF",
  gray50: "#F4F7F6",
  gray500: "#7F8C90",
  charcoal: "#14201F",
} as const;

function channel(value: number): number {
  const c = value / 255;
  return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

export function relativeLuminance(hex: string): number {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

export function contrastRatio(hexA: string, hexB: string): number {
  const a = relativeLuminance(hexA);
  const b = relativeLuminance(hexB);
  const lighter = Math.max(a, b);
  const darker = Math.min(a, b);
  return (lighter + 0.05) / (darker + 0.05);
}
```

- [ ] **Step 4: Run the test**

Run: `npm test tests/contrast.test.ts`
Expected: PASS, 5 tests.

If `gray500` on white fails, darken it until it passes and update both `tokens.ts` and the spec's palette table. Do not weaken the assertion.

- [ ] **Step 5: Define the Tailwind v4 theme**

Replace `src/app/globals.css`:

```css
@import "tailwindcss";

@theme {
  --color-petrol-900: #0a3b4d;
  --color-petrol-800: #0f4c63;
  --color-petrol-700: #166480;
  --color-green-700: #0b6f32;
  --color-green-600: #0e8a3e;
  --color-green-500: #12a34b;
  --color-teal-400: #22d3b8;
  --color-gray-50: #f4f7f6;
  --color-gray-500: #7f8c90;
  --color-charcoal: #14201f;

  --font-heading: var(--font-plus-jakarta), system-ui, sans-serif;
  --font-body: var(--font-inter), system-ui, sans-serif;

  --text-display: 3.75rem;
  --text-h1: 3rem;
  --text-h2: 2.25rem;
  --text-h3: 1.5rem;
  --text-body: 1.0625rem;
  --text-small: 0.9375rem;
}

@layer base {
  body {
    font-family: var(--font-body);
    font-size: var(--text-body);
    line-height: 1.7;
    color: var(--color-charcoal);
    background: #ffffff;
  }
  h1, h2, h3, h4 {
    font-family: var(--font-heading);
    line-height: 1.15;
    letter-spacing: -0.02em;
  }
  :focus-visible {
    outline: 3px solid var(--color-teal-400);
    outline-offset: 2px;
  }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

- [ ] **Step 6: Wire self-hosted fonts**

In `src/app/layout.tsx`:

```tsx
import { Inter, Plus_Jakarta_Sans } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});
```

Apply `className={`${inter.variable} ${jakarta.variable}`}` to the `<html>` element. `next/font` downloads and self-hosts these at build time — no runtime request to Google.

- [ ] **Step 7: Add dark mode**

Install the theme provider:

```bash
npm install next-themes
```

Wrap the root layout in `<ThemeProvider attribute="class" defaultTheme="light" enableSystem>`.

Add dark surface variables to `globals.css`:

```css
@layer base {
  .dark body {
    background: var(--color-petrol-900);
    color: #E8EDEC;
  }
  .dark h1, .dark h2, .dark h3, .dark h4 { color: #FFFFFF; }
}
```

Add a toggle button to the header (Task 10) with `aria-label="Toggle colour theme"`, rendering sun/moon icons from `lucide-react`. Suppress the hydration warning on `<html>` (`suppressHydrationWarning`), which `next-themes` requires.

**Contrast rule for dark mode:** body text is `#E8EDEC` on `#0A3B4D`, and the brand green `#0E8A3E` must not be used for text on dark surfaces — it fails against petrol. Use `teal-400` `#22D3B8` for accent text in dark mode.

- [ ] **Step 8: Add a dark-mode contrast assertion**

Append to `tests/contrast.test.ts`:

```ts
it("dark mode body text on petrol meets 4.5:1", () => {
  expect(contrastRatio(tokens.petrol900, "#E8EDEC")).toBeGreaterThanOrEqual(4.5);
});

it("teal accent on petrol meets 4.5:1 for dark mode text", () => {
  expect(contrastRatio(tokens.petrol900, tokens.teal400)).toBeGreaterThanOrEqual(4.5);
});
```

Run: `npm test tests/contrast.test.ts`
Expected: PASS. If the teal assertion fails, lighten the teal used for dark-mode text and record the new value in the spec palette table.

- [ ] **Step 9: Verify the build**

Run: `npm run build && npm test`
Expected: build succeeds, all tests pass.

- [ ] **Step 10: Commit**

```bash
git add -A
git commit -m "feat: add design tokens, fonts, dark mode, and WCAG contrast guard"
```

---

### Task 3: Content schema layer

**Files:**
- Create: `src/content/schema.ts`, `tests/content.test.ts`
- Modify: `src/content/site.ts`

**Interfaces:**
- Consumes: Task 1
- Produces: exported Zod schemas `serviceSchema`, `industrySchema`, `engagementSchema`, `credentialSchema`, `projectSchema`, `courseSchema`, and inferred types `Service`, `Industry`, `Engagement`, `Credential`, `Project`, `Course`. Also `siteConfig` extended with contact and nav data.

This task exists so that every later content task has a validating contract. `tests/content.test.ts` will be extended by each subsequent content task rather than rewritten.

- [ ] **Step 1: Write the failing schema test**

Create `tests/content.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { serviceSchema } from "@/content/schema";

describe("serviceSchema", () => {
  it("accepts a well-formed service", () => {
    const result = serviceSchema.safeParse({
      slug: "cybersecurity",
      title: "Cybersecurity",
      summary: "Security assessment, ISO 27001 readiness, and awareness training.",
      icon: "shield",
      capabilities: [
        { title: "Security Assessment", description: "Review of systems and controls." },
      ],
      outcomes: ["Documented control gaps against ISO 27001."],
      faqs: [{ question: "Do you certify us?", answer: "We prepare you for audit." }],
      ctaLabel: "Discuss your security posture",
    });
    expect(result.success).toBe(true);
  });

  it("rejects a service with an empty capabilities list", () => {
    const result = serviceSchema.safeParse({
      slug: "cybersecurity",
      title: "Cybersecurity",
      summary: "Short summary here for the service card display.",
      icon: "shield",
      capabilities: [],
      outcomes: ["An outcome."],
      faqs: [],
      ctaLabel: "Talk to us",
    });
    expect(result.success).toBe(false);
  });

  it("rejects a slug that is not URL-safe", () => {
    const result = serviceSchema.safeParse({
      slug: "Cyber Security",
      title: "Cybersecurity",
      summary: "Short summary here for the service card display.",
      icon: "shield",
      capabilities: [{ title: "A", description: "B" }],
      outcomes: ["An outcome."],
      faqs: [],
      ctaLabel: "Talk to us",
    });
    expect(result.success).toBe(false);
  });
});
```

- [ ] **Step 2: Run it and confirm it fails**

Run: `npm test tests/content.test.ts`
Expected: FAIL — cannot resolve `@/content/schema`.

- [ ] **Step 3: Implement the schemas**

Create `src/content/schema.ts`:

```ts
import { z } from "zod";

const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "must be a lowercase URL-safe slug");

export const serviceSchema = z.object({
  slug,
  title: z.string().min(2),
  summary: z.string().min(40).max(200),
  icon: z.string().min(1),
  capabilities: z.array(z.object({
    title: z.string().min(2),
    description: z.string().min(10),
  })).min(1),
  outcomes: z.array(z.string().min(10)).min(1),
  faqs: z.array(z.object({
    question: z.string().min(5),
    answer: z.string().min(10),
  })),
  ctaLabel: z.string().min(3),
});

export const industrySchema = z.object({
  slug,
  name: z.string().min(2),
  summary: z.string().min(40).max(220),
  icon: z.string().min(1),
  hasPage: z.boolean(),
  context: z.string().min(80),
  challenges: z.array(z.string().min(15)).min(3),
  howWeHelp: z.array(z.object({
    title: z.string().min(2),
    description: z.string().min(20),
  })).min(2),
  relatedServices: z.array(slug).min(1),
});

/**
 * `partner` records the organisation the work was delivered through.
 * See spec section 1: engagements delivered via Mobile Web Ghana must not
 * be presented as direct AITS client relationships.
 */
export const engagementSchema = z.object({
  title: z.string().min(5),
  organisation: z.string().min(2),
  partner: z.string().min(2).nullable(),
  role: z.enum(["trainer", "speaker", "both"]),
  date: z.string().regex(/^\d{4}-\d{2}$/, "must be YYYY-MM"),
});

export const credentialSchema = z.object({
  kind: z.enum(["degree", "certification", "award"]),
  title: z.string().min(3),
  issuer: z.string().min(2),
  year: z.number().int().min(2000).max(2100),
});

export const projectSchema = z.object({
  slug,
  title: z.string().min(3),
  kind: z.enum(["live-site", "case-study"]),
  sector: z.string().min(2),
  summary: z.string().min(40),
  url: z.string().url().nullable(),
  clientNamed: z.boolean(),
  challenge: z.string().nullable(),
  approach: z.string().nullable(),
  outcomes: z.array(z.string().min(10)),
  technologies: z.array(z.string().min(1)),
});

export const courseSchema = z.object({
  slug,
  title: z.string().min(3),
  audience: z.string().min(5),
  format: z.enum(["in-person", "virtual", "hybrid"]),
  duration: z.string().min(3),
  summary: z.string().min(40),
  modules: z.array(z.string().min(5)).min(3),
});

export type Service = z.infer<typeof serviceSchema>;
export type Industry = z.infer<typeof industrySchema>;
export type Engagement = z.infer<typeof engagementSchema>;
export type Credential = z.infer<typeof credentialSchema>;
export type Project = z.infer<typeof projectSchema>;
export type Course = z.infer<typeof courseSchema>;
```

- [ ] **Step 4: Run the test**

Run: `npm test tests/content.test.ts`
Expected: PASS, 3 tests.

- [ ] **Step 5: Extend the site config**

Replace `src/content/site.ts`:

```ts
export const siteConfig = {
  name: "Appiah Information Technology Systems",
  shortName: "AITS",
  domain: "aitsapp.com",
  url: "https://aitsapp.com",
  description:
    "AI, digital transformation, IT consulting, cybersecurity and software development for organisations in Ghana and across West Africa.",
  founder: {
    name: "Eric Appiah",
    role: "Director",
    location: "Accra, Ghana",
  },
  contact: {
    // TASK NOTE: replace with the aitsapp.com address once the mailbox exists.
    // Gmail is a placeholder and must not ship — see spec section 6.
    email: "eric@aitsapp.com",
    phone: "+233 20 364 0453",
    phoneAlt: "+233 54 774 7833",
    address: "House 216, GA East, Accra, Ghana",
  },
  social: {
    linkedin: "https://www.linkedin.com/in/ericappiah2007/",
  },
  // Empty string disables the booking CTA and routes it to /contact instead.
  calendlyUrl: "",
  nav: [
    { label: "Services", href: "/services" },
    { label: "Industries", href: "/industries" },
    { label: "Training", href: "/training" },
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Insights", href: "/insights" },
    { label: "Contact", href: "/contact" },
  ],
} as const;
```

- [ ] **Step 6: Run the full suite and build**

Run: `npm test && npm run build`
Expected: all pass.

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "feat: add Zod content schemas and site configuration"
```

---

### Task 4: Services content (8 entries)

**Files:**
- Create: `src/content/services.ts`
- Modify: `tests/content.test.ts`

**Interfaces:**
- Consumes: `serviceSchema`, `Service` from `@/content/schema`
- Produces: `services: Service[]` and `getService(slug: string): Service | undefined`

- [ ] **Step 1: Add the failing validation test**

Append to `tests/content.test.ts`:

```ts
import { services, getService } from "@/content/services";

describe("services content", () => {
  it("has exactly 8 services", () => {
    expect(services).toHaveLength(8);
  });

  it("every service passes the schema", () => {
    for (const service of services) {
      const result = serviceSchema.safeParse(service);
      expect(result.success, `${service.slug}: ${JSON.stringify(result.error?.issues)}`).toBe(true);
    }
  });

  it("has unique slugs", () => {
    const slugs = services.map((s) => s.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("looks up by slug", () => {
    expect(getService("cybersecurity")?.title).toBe("Cybersecurity");
    expect(getService("nonexistent")).toBeUndefined();
  });
});
```

- [ ] **Step 2: Run and confirm failure**

Run: `npm test tests/content.test.ts`
Expected: FAIL — cannot resolve `@/content/services`.

- [ ] **Step 3: Write the services content**

Create `src/content/services.ts`. The eight slugs, in nav order, are exactly:
`artificial-intelligence`, `ai-training`, `it-consulting`, `it-support`, `cybersecurity`, `software-development`, `web-development`, `digital-marketing`.

Write full content for each. One complete worked example to match in depth and tone:

```ts
import type { Service } from "./schema";

export const services: Service[] = [
  {
    slug: "cybersecurity",
    title: "Cybersecurity",
    summary:
      "Security assessment, ISO 27001 readiness, and staff awareness training for organisations that hold sensitive data.",
    icon: "shield",
    capabilities: [
      {
        title: "Security Assessment",
        description:
          "A structured review of your systems, access controls, and configurations, producing a prioritised register of findings with remediation guidance.",
      },
      {
        title: "ISO 27001 Readiness",
        description:
          "Gap analysis against the standard, help building your Statement of Applicability, and support preparing the documentation an external auditor will ask for.",
      },
      {
        title: "Security Awareness Training",
        description:
          "Practical sessions for staff on phishing, credential hygiene, and safe handling of company data. Delivered in person in Accra or virtually.",
      },
      {
        title: "Scoped Penetration Testing",
        description:
          "Targeted testing of a defined system under a written scope and rules of engagement, arranged per engagement.",
      },
    ],
    outcomes: [
      "A documented view of where your controls stand against ISO 27001.",
      "A remediation plan your team can act on, ordered by risk.",
      "Staff who can recognise the attacks that actually reach them.",
    ],
    faqs: [
      {
        question: "Can you certify us to ISO 27001?",
        answer:
          "No — certification is issued by an accredited certification body, and no consultant can both prepare and certify you. We prepare you for that audit and support you through it.",
      },
      {
        question: "Who leads this work?",
        answer:
          "Eric Appiah, who holds an MSc in Cybersecurity and Digital Forensics, is an Accredited Cybersecurity Professional with the Ghana Cybersecurity Authority, and is a Certified Network Security Specialist (International CyberSecurity Institute, UK).",
      },
    ],
    ctaLabel: "Discuss your security posture",
  },
  // ... seven more, same depth
];

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
```

**Content rules for the remaining seven:**
- `ai-training` is the flagship. Ground it in the real record: roughly 45 delivered engagements, audiences from mining sustainability staff to headteachers to hospital management, and the trainer's Columbia prompt-engineering certificate and Google Research / US Embassy AI training. Name organisations only with the partner framing from Global Constraints.
- `it-support` and `web-development` may cite the verified "20+ active websites maintained" and the VPS, cPanel, DNS, SSL, and Microsoft 365 work in the CV.
- Do not claim capabilities with no basis in the record. Where AITS would subcontract or partner, say so plainly rather than implying in-house depth.
- Every `summary` must be 40–200 characters or the schema rejects it.

- [ ] **Step 4: Run the test**

Run: `npm test tests/content.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: add services content"
```

---

### Task 5: Industries content (13 entries)

**Files:**
- Create: `src/content/industries.ts`
- Modify: `tests/content.test.ts`

**Interfaces:**
- Consumes: `industrySchema`, `Industry`
- Produces: `industries: Industry[]`, `getIndustry(slug): Industry | undefined`, `industriesWithPages: Industry[]`

- [ ] **Step 1: Add the failing test**

Append to `tests/content.test.ts`:

```ts
import { industrySchema } from "@/content/schema";
import { industries, getIndustry, industriesWithPages } from "@/content/industries";
import { services as allServices } from "@/content/services";

describe("industries content", () => {
  it("has 13 industries", () => {
    expect(industries).toHaveLength(13);
  });

  it("every industry passes the schema", () => {
    for (const industry of industries) {
      const result = industrySchema.safeParse(industry);
      expect(result.success, `${industry.slug}: ${JSON.stringify(result.error?.issues)}`).toBe(true);
    }
  });

  it("every relatedServices slug refers to a real service", () => {
    const known = new Set(allServices.map((s) => s.slug));
    for (const industry of industries) {
      for (const ref of industry.relatedServices) {
        expect(known.has(ref), `${industry.slug} references unknown service ${ref}`).toBe(true);
      }
    }
  });

  it("industry context text is distinct across sectors", () => {
    const contexts = industries.map((i) => i.context);
    expect(new Set(contexts).size).toBe(contexts.length);
  });

  it("exposes only pages flagged hasPage", () => {
    expect(industriesWithPages.every((i) => i.hasPage)).toBe(true);
  });

  it("looks up by slug", () => {
    expect(getIndustry("mining")?.name).toBe("Mining");
  });
});
```

The distinctness assertion is the automated half of the spec's binding mitigation against thin duplicate pages. It catches copy-paste, not shallowness — the reviewer still has to read the pages.

- [ ] **Step 2: Run and confirm failure**

Run: `npm test tests/content.test.ts`
Expected: FAIL — cannot resolve `@/content/industries`.

- [ ] **Step 3: Write the industries content**

Create `src/content/industries.ts` with all 13 slugs: `government`, `mining`, `healthcare`, `banking`, `insurance`, `education`, `manufacturing`, `logistics`, `ngos`, `retail`, `construction`, `agriculture`, `hospitality`. All have `hasPage: true`.

Worked example showing required depth:

```ts
import type { Industry } from "./schema";

export const industries: Industry[] = [
  {
    slug: "mining",
    name: "Mining",
    summary:
      "Digital and AI capability for mining operations and the service companies that supply them.",
    icon: "pickaxe",
    hasPage: true,
    context:
      "Ghana's mining sector operates under the Minerals Commission and increasingly reports against ESG and sustainability frameworks that did not exist a decade ago. Operations run distributed sites with intermittent connectivity, a contractor workforce that turns over quickly, and reporting obligations that pull data from systems which were never designed to talk to each other.",
    challenges: [
      "Sustainability and ESG reporting assembled by hand from spreadsheets across multiple sites.",
      "Site teams and contractors with uneven digital skills, where training has to reach people who are not office-based.",
      "Operational data spread across systems that do not integrate, making analysis slow and manual.",
      "Security exposure across remote sites and contractor devices.",
    ],
    howWeHelp: [
      {
        title: "AI training for operational and sustainability teams",
        description:
          "Practical AI training designed for staff who are not technologists. Eric Appiah has delivered this format for AngloGold Ashanti Ghana sustainability staff and for engineers at Mac Partners Mining.",
      },
      {
        title: "Reporting automation",
        description:
          "Automating the collection and consolidation that currently happens by hand, so reporting cycles stop consuming analyst weeks.",
      },
      {
        title: "Security assessment for distributed sites",
        description:
          "Reviewing access control and device security across sites and contractor populations against ISO 27001 controls.",
      },
    ],
    relatedServices: ["ai-training", "artificial-intelligence", "cybersecurity", "it-consulting"],
  },
  // ... twelve more
];

export function getIndustry(slug: string): Industry | undefined {
  return industries.find((industry) => industry.slug === slug);
}

export const industriesWithPages: Industry[] = industries.filter((i) => i.hasPage);
```

**Content rules — this is where the thin-page risk lives:**
- Each `context` must name the real regulatory or operational conditions of that sector *in Ghana or West Africa*. Government: the Data Protection Act 2012 (Act 843) and public procurement. Banking: Bank of Ghana directives. Healthcare: patient data handling. Agriculture: smallholder connectivity and cooperative structures.
- `challenges` must be specific to the sector. If a challenge would read identically under three sectors, it is too generic — rewrite it.
- Mining, government, healthcare, and banking get the deepest treatment; they are the four with the most supporting evidence.
- If a sector genuinely cannot support distinct content, set `hasPage: false` and raise it in the task report rather than shipping filler. That is the escape hatch the spec requires.

- [ ] **Step 4: Run the test**

Run: `npm test tests/content.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: add industries content for 13 sectors"
```

---

### Task 6: Credentials and engagements content

**Files:**
- Create: `src/content/credentials.ts`, `src/content/engagements.ts`
- Modify: `tests/content.test.ts`

**Interfaces:**
- Consumes: `credentialSchema`, `engagementSchema`
- Produces: `credentials: Credential[]`, `awards: Credential[]`, `engagements: Engagement[]`, `engagementCount: number`

- [ ] **Step 1: Add the failing test, including the attribution guard**

Append to `tests/content.test.ts`:

```ts
import { credentialSchema, engagementSchema } from "@/content/schema";
import { credentials, awards } from "@/content/credentials";
import { engagements } from "@/content/engagements";

describe("credentials content", () => {
  it("every credential passes the schema", () => {
    for (const c of credentials) {
      expect(credentialSchema.safeParse(c).success, c.title).toBe(true);
    }
  });

  it("includes the three awards", () => {
    expect(awards).toHaveLength(3);
    expect(awards.every((a) => a.kind === "award")).toBe(true);
  });
});

describe("engagements content", () => {
  it("every engagement passes the schema", () => {
    for (const e of engagements) {
      const result = engagementSchema.safeParse(e);
      expect(result.success, `${e.title}: ${JSON.stringify(result.error?.issues)}`).toBe(true);
    }
  });

  it("records at least 40 engagements", () => {
    expect(engagements.length).toBeGreaterThanOrEqual(40);
  });

  // Spec section 1: these organisations were engaged through a partner and
  // must never be presented as direct AITS clients.
  it("attributes partner-delivered engagements correctly", () => {
    const mustHavePartner = [
      "OXFAM Ghana",
      "St. Gamel and St. Kathryn Hospital",
      "Anagkazo Bible and Ministry Training College",
    ];
    for (const org of mustHavePartner) {
      const matches = engagements.filter((e) => e.organisation === org);
      expect(matches.length, `no engagement found for ${org}`).toBeGreaterThan(0);
      for (const match of matches) {
        expect(match.partner, `${org} must record a delivery partner`).not.toBeNull();
      }
    }
  });
});
```

- [ ] **Step 2: Run and confirm failure**

Run: `npm test tests/content.test.ts`
Expected: FAIL — cannot resolve `@/content/credentials`.

- [ ] **Step 3: Write credentials**

Create `src/content/credentials.ts`, transcribing from spec §1 — degrees, certifications, and the three awards. Example shape:

```ts
import type { Credential } from "./schema";

export const credentials: Credential[] = [
  { kind: "degree", title: "MSc Cybersecurity and Digital Forensics", issuer: "University of Ghana (Wisconsin International University College)", year: 2025 },
  { kind: "degree", title: "MSc Environmental Sustainability and Management", issuer: "University of Ghana (Wisconsin International University College)", year: 2024 },
  { kind: "degree", title: "BSc Computer Science", issuer: "Ghana Institute of Management and Public Administration", year: 2022 },
  { kind: "certification", title: "Accredited Cybersecurity Professional", issuer: "Ghana Cybersecurity Authority", year: 2026 },
  { kind: "certification", title: "ISO/IEC 27001 Information Security Associate", issuer: "Skill Front", year: 2022 },
  { kind: "award", title: "Tech Personality of the Year Ghana", issuer: "Ghana Youth Awards", year: 2023 },
  { kind: "award", title: "Global Sustainability Champion Award", issuer: "Global Ambassadors of Sustainability", year: 2024 },
  { kind: "award", title: "Global Sustainability Champion Award", issuer: "Global Ambassadors of Sustainability", year: 2025 },
  // ... remaining certifications from spec section 1
];

export const awards: Credential[] = credentials.filter((c) => c.kind === "award");
```

- [ ] **Step 4: Write engagements**

Create `src/content/engagements.ts`, transcribing the speaker and trainer record. **The `partner` field is the attribution mechanism** — set it to the organisation the work was delivered through, or `null` only where the engagement was direct.

```ts
import type { Engagement } from "./schema";

export const engagements: Engagement[] = [
  {
    title: "AI Training for Sustainability Staff",
    organisation: "AngloGold Ashanti Ghana",
    partner: null,
    role: "trainer",
    date: "2026-07",
  },
  {
    title: "Corporate AI Training",
    organisation: "OXFAM Ghana",
    partner: "Mobile Web Ghana",
    role: "trainer",
    date: "2026-08",
  },
  {
    title: "AI Tools Training for Headteachers",
    organisation: "US Embassy Ghana American Spaces",
    partner: "Mobile Web Ghana",
    role: "trainer",
    date: "2025-11",
  },
  // ... remaining records
];

export const engagementCount = engagements.length;
```

**Transcription rule:** where the CV names a delivering organisation ("Mobile Web Ghana", "US Embassy Ghana American Spaces and Mobile Web Ghana"), that goes in `partner`. Where Eric was engaged directly by the organisation, `partner` is `null`. If a record is ambiguous, set the partner rather than omitting it — over-attributing the partner is safe, under-attributing is not.

- [ ] **Step 5: Run the test**

Run: `npm test tests/content.test.ts`
Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: add credentials and attributed engagement records"
```

---

### Task 7: Projects and courses content

**Files:**
- Create: `src/content/projects.ts`, `src/content/courses.ts`
- Modify: `tests/content.test.ts`

**Interfaces:**
- Consumes: `projectSchema`, `courseSchema`
- Produces: `projects: Project[]`, `liveSites: Project[]`, `caseStudies: Project[]`, `courses: Course[]`

- [ ] **Step 1: Add the failing test with the honesty guard**

Append to `tests/content.test.ts`:

```ts
import { projectSchema, courseSchema } from "@/content/schema";
import { projects, liveSites, caseStudies } from "@/content/projects";
import { courses } from "@/content/courses";

describe("projects content", () => {
  it("every project passes the schema", () => {
    for (const p of projects) {
      const result = projectSchema.safeParse(p);
      expect(result.success, `${p.slug}: ${JSON.stringify(result.error?.issues)}`).toBe(true);
    }
  });

  it("live sites carry a URL; case studies carry a challenge", () => {
    for (const p of liveSites) expect(p.url, `${p.slug} needs a URL`).not.toBeNull();
    for (const p of caseStudies) expect(p.challenge, `${p.slug} needs a challenge`).not.toBeNull();
  });

  // Spec section 1: unnamed clients must not carry identifying detail.
  it("anonymised case studies do not name a client", () => {
    for (const p of caseStudies.filter((c) => !c.clientNamed)) {
      expect(p.title.toLowerCase()).not.toMatch(/ltd|limited|plc|inc\b/);
    }
  });

  // Spec section 1: no invented metrics.
  it("outcomes contain no numeric claims unless the client is named and verified", () => {
    for (const p of projects.filter((x) => !x.clientNamed)) {
      for (const outcome of p.outcomes) {
        expect(outcome, `unverifiable metric in ${p.slug}: "${outcome}"`).not.toMatch(/\d+\s?%/);
      }
    }
  });
});

describe("courses content", () => {
  it("every course passes the schema", () => {
    for (const c of courses) {
      expect(courseSchema.safeParse(c).success, c.slug).toBe(true);
    }
  });
});
```

That last assertion is a hard stop on the failure mode the spec warns about: percentage claims attached to work nobody can verify.

- [ ] **Step 2: Run and confirm failure**

Run: `npm test tests/content.test.ts`
Expected: FAIL — cannot resolve `@/content/projects`.

- [ ] **Step 3: Write projects with the material actually available**

Create `src/content/projects.ts`. **Eric has not yet supplied live site URLs or case study material** (spec §8, open items 6–7). Ship this task with:

- An empty `liveSites` array and a clearly-commented `TODO(eric)` block showing the exact shape to fill.
- Two anonymised case studies drawn from the verifiable CV record — the multi-site hosting and VPS management work, and the Microsoft 365 estate work at Skyboom Telecom — written with **qualitative outcomes only**.

```ts
import type { Project } from "./schema";

export const projects: Project[] = [
  {
    slug: "multi-site-hosting-consolidation",
    title: "Hosting and maintenance for a portfolio of business websites",
    kind: "case-study",
    sector: "Multiple sectors",
    summary:
      "Ongoing management of more than twenty active websites, covering hosting, security, updates, and uptime.",
    url: null,
    clientNamed: false,
    challenge:
      "Sites spread across inconsistent hosting arrangements, with no routine patching and no single point of accountability when something broke.",
    approach:
      "Consolidated hosting onto managed VPS infrastructure with cPanel administration, established a regular update and backup routine, configured SSL and DNS consistently, and set up performance monitoring.",
    outcomes: [
      "Consistent patching and backup routine across the whole portfolio.",
      "A single accountable point of contact for hosting and site issues.",
      "SSL and DNS configured uniformly rather than site by site.",
    ],
    technologies: ["Managed VPS", "cPanel", "WordPress", "SSL/TLS", "DNS"],
  },
  // second case study: Microsoft 365 estate — Exchange Online, SharePoint,
  // Teams, security hardening, backup and recovery, user training.
];

// TODO(eric): add live site entries once public URLs are supplied. Shape:
// {
//   slug: "client-site-name",
//   title: "Client Site Name",
//   kind: "live-site",
//   sector: "Education",
//   summary: "One line on what the site does.",
//   url: "https://example.com",
//   clientNamed: true,
//   challenge: null, approach: null, outcomes: [],
//   technologies: ["WordPress"],
// }

export const liveSites: Project[] = projects.filter((p) => p.kind === "live-site");
export const caseStudies: Project[] = projects.filter((p) => p.kind === "case-study");
```

- [ ] **Step 4: Write the training catalogue**

Create `src/content/courses.ts` with courses derived from formats Eric has actually delivered: Executive AI for leadership, AI for HR, AI for Finance, AI for Marketing, Prompt Engineering, AI Governance and Responsible AI, Cybersecurity Awareness, Digital Skills for SMEs. Each needs `audience`, `format`, `duration`, and at least three `modules`.

- [ ] **Step 5: Run the test**

Run: `npm test tests/content.test.ts`
Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: add projects and training catalogue content"
```

---

### Task 8: UI primitives

**Files:**
- Create: `src/lib/utils.ts`, `src/components/ui/button.tsx`, `src/components/ui/card.tsx`, `src/components/ui/accordion.tsx`, `src/components/ui/input.tsx`, `src/components/ui/textarea.tsx`, `src/components/ui/label.tsx`
- Test: `tests/button.test.tsx`

**Interfaces:**
- Consumes: tokens from Task 2
- Produces: `<Button variant="primary"|"secondary"|"ghost" size="sm"|"md"|"lg" asChild?>`, `<Card>`, `<Accordion>`, `<Input>`, `<Textarea>`, `<Label>`, and `cn()` from `@/lib/utils`

- [ ] **Step 1: Install Radix primitives**

```bash
npm install @radix-ui/react-accordion @radix-ui/react-slot @radix-ui/react-label
```

- [ ] **Step 2: Write the failing button test**

Create `tests/button.test.tsx`:

```tsx
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Button } from "@/components/ui/button";

describe("Button", () => {
  it("renders its label", () => {
    render(<Button>Book a Consultation</Button>);
    expect(screen.getByRole("button", { name: "Book a Consultation" })).toBeDefined();
  });

  it("uses the AA-safe green for the primary variant, never the brand green", () => {
    render(<Button variant="primary">Go</Button>);
    const className = screen.getByRole("button").className;
    expect(className).toContain("bg-green-700");
    expect(className).not.toContain("bg-green-600");
  });
});
```

- [ ] **Step 3: Run and confirm failure**

Run: `npm test tests/button.test.tsx`
Expected: FAIL — cannot resolve `@/components/ui/button`.

- [ ] **Step 4: Implement `cn` and Button**

Create `src/lib/utils.ts`:

```ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

Create `src/components/ui/button.tsx`:

```tsx
import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-all duration-200 focus-visible:outline-3 focus-visible:outline-teal-400 focus-visible:outline-offset-2 disabled:opacity-50 disabled:pointer-events-none",
  {
    variants: {
      variant: {
        // green-700, not green-600: white on green-600 fails WCAG AA.
        primary: "bg-green-700 text-white hover:bg-green-600 hover:-translate-y-0.5",
        secondary: "bg-petrol-900 text-white hover:bg-petrol-800 hover:-translate-y-0.5",
        ghost: "bg-transparent text-petrol-900 border border-petrol-700/30 hover:bg-gray-50",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-6 text-base",
        lg: "h-13 px-8 text-lg",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size }), className)} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";
```

- [ ] **Step 5: Run the test**

Run: `npm test tests/button.test.tsx`
Expected: PASS, 2 tests.

- [ ] **Step 6: Implement the remaining primitives**

Add `card.tsx` (rounded-xl, 1px `border-gray-500/20`, `hover:shadow-lg` and `hover:-translate-y-0.5` transition), `accordion.tsx` (wrapping `@radix-ui/react-accordion`), and `input.tsx`, `textarea.tsx`, `label.tsx` with visible focus rings and `aria-invalid` styling hooks.

- [ ] **Step 7: Build and commit**

```bash
npm test && npm run build
git add -A
git commit -m "feat: add UI primitives with AA-safe button variants"
```

---

### Task 9: Motion primitives

**Files:**
- Create: `src/components/motion/Reveal.tsx`, `src/components/motion/Stagger.tsx`, `src/components/motion/Counter.tsx`, `src/lib/use-reduced-motion.ts`
- Test: `tests/motion.test.tsx`

**Interfaces:**
- Consumes: framer-motion
- Produces: `<Reveal delay?={number}>`, `<Stagger gap?={number}>` (children animate in sequence), `<Counter to={number} suffix?={string} />`

- [ ] **Step 1: Write the failing test**

Create `tests/motion.test.tsx`:

```tsx
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Reveal } from "@/components/motion/Reveal";
import { Counter } from "@/components/motion/Counter";

describe("motion primitives", () => {
  it("Reveal renders its children so content is never hidden from crawlers", () => {
    render(<Reveal><p>Visible content</p></Reveal>);
    expect(screen.getByText("Visible content")).toBeDefined();
  });

  it("Counter renders its final value as text for screen readers and no-JS", () => {
    render(<Counter to={45} suffix="+" />);
    expect(screen.getByText(/45/)).toBeDefined();
  });
});
```

The first assertion matters for SEO: animation must never gate content behind JavaScript execution.

- [ ] **Step 2: Run and confirm failure**

Run: `npm test tests/motion.test.tsx`
Expected: FAIL — cannot resolve the modules.

- [ ] **Step 3: Implement Reveal**

Create `src/components/motion/Reveal.tsx`:

```tsx
"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

export function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const reduce = useReducedMotion();
  if (reduce) return <>{children}</>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
```

- [ ] **Step 4: Implement Stagger and Counter**

`Stagger` maps children through `Reveal` with `delay: index * 0.06` (the 60ms stagger from the spec). `Counter` uses `useInView` plus `animate` from framer-motion, runs once, renders the final value as its initial text content, and returns the static value immediately when `useReducedMotion()` is true.

- [ ] **Step 5: Run the test**

Run: `npm test tests/motion.test.tsx`
Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: add motion primitives respecting reduced-motion"
```

---

### Task 10: Layout — header, mobile nav, footer, skip link

**Files:**
- Create: `src/components/layout/Header.tsx`, `MobileNav.tsx`, `Footer.tsx`, `SkipLink.tsx`
- Modify: `src/app/layout.tsx`
- Test: `tests/header.test.tsx`

**Interfaces:**
- Consumes: `siteConfig.nav`, `Button`
- Produces: `<Header />`, `<Footer />`, `<SkipLink />` rendered by the root layout

- [ ] **Step 1: Write the failing test**

Create `tests/header.test.tsx`:

```tsx
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Header } from "@/components/layout/Header";
import { siteConfig } from "@/content/site";

describe("Header", () => {
  it("renders every nav item", () => {
    render(<Header />);
    for (const item of siteConfig.nav) {
      expect(screen.getAllByText(item.label).length).toBeGreaterThan(0);
    }
  });

  it("routes the booking CTA to /contact when no scheduler is configured", () => {
    render(<Header />);
    const cta = screen.getByRole("link", { name: /book a consultation/i });
    expect(cta.getAttribute("href")).toBe(
      siteConfig.calendlyUrl === "" ? "/contact" : siteConfig.calendlyUrl,
    );
  });
});
```

The second assertion enforces the spec decision that a booking CTA never points at nothing.

- [ ] **Step 2: Run and confirm failure**

Run: `npm test tests/header.test.tsx`
Expected: FAIL.

- [ ] **Step 3: Implement Header**

Sticky, `bg-white/85` with `backdrop-blur-md` and a bottom hairline border that appears only after scroll. Logo left (see Step 5), nav centre, `Book a Consultation` right. `<nav aria-label="Main">`. Below `lg`, nav collapses into `MobileNav`.

Booking href: `const bookingHref = siteConfig.calendlyUrl || "/contact";`

- [ ] **Step 4: Implement MobileNav**

A button with `aria-expanded` and `aria-controls`, opening a full-screen panel. Must trap focus while open, close on Escape, and restore focus to the trigger on close.

- [ ] **Step 5: Add the logo**

Place the supplied PNG at `public/logo-aits.png`. Render with `next/image` at explicit dimensions, `priority`, and `alt="Appiah Information Technology Systems"`.

**Report in the task summary that this is a raster logo** — it will soften on retina displays. An SVG is requested in spec §8 open item 1.

- [ ] **Step 6: Implement Footer and SkipLink**

Footer on `bg-petrol-900`: company overview, services column, industries column, resources, contact block from `siteConfig.contact`, LinkedIn link, newsletter signup, and legal links. No client logos.

SkipLink: visually hidden until focused, targets `#main`. Root layout wraps children in `<main id="main">`.

- [ ] **Step 7: Run tests and build**

Run: `npm test && npm run build`
Expected: pass.

- [ ] **Step 8: Commit**

```bash
git add -A
git commit -m "feat: add header, mobile nav, footer, and skip link"
```

---

### Task 11: Hero and the canvas particle field

**Files:**
- Create: `src/components/sections/Hero.tsx`, `src/components/sections/ParticleField.tsx`
- Test: `tests/hero.test.tsx`

**Interfaces:**
- Consumes: `Button`, `Reveal`
- Produces: `<Hero headline eyebrow subhead primaryCta secondaryCta />`, `<ParticleField />`

- [ ] **Step 1: Write the failing test**

Create `tests/hero.test.tsx`:

```tsx
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Hero } from "@/components/sections/Hero";

describe("Hero", () => {
  it("renders the headline as the page h1", () => {
    render(
      <Hero
        headline="Transforming Businesses Through AI, Technology and Digital Innovation"
        subhead="AI, digital transformation and cybersecurity for organisations across West Africa."
        primaryCta={{ label: "Book a Free Consultation", href: "/contact" }}
        secondaryCta={{ label: "Explore Our Services", href: "/services" }}
      />,
    );
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading.textContent).toContain("Transforming Businesses");
  });
});
```

- [ ] **Step 2: Run and confirm failure**

Run: `npm test tests/hero.test.tsx`
Expected: FAIL.

- [ ] **Step 3: Implement ParticleField**

Client component. A `<canvas>` absolutely positioned behind hero content, `aria-hidden="true"`, `pointer-events-none`.

Requirements, all of which are load-bearing for the performance budget:
- Node count scales with viewport width, capped at 60 on desktop and 25 below 768px.
- Nodes drift slowly; draw a 1px line between any pair closer than 120px, opacity proportional to proximity. Colours: nodes `#22D3B8` at 0.6 alpha, lines `#12A34B` at 0.25 alpha.
- `requestAnimationFrame` loop **must** be cancelled when the canvas leaves the viewport (`IntersectionObserver`) and when `document.visibilityState === "hidden"`.
- If `window.matchMedia("(prefers-reduced-motion: reduce)").matches`, render nothing and let the CSS gradient show through.
- If `navigator.hardwareConcurrency <= 4`, render nothing — this is the low-end device path that protects the West African mobile audience.
- Handle resize with a debounced re-init; set canvas dimensions accounting for `devicePixelRatio`.

- [ ] **Step 4: Implement Hero**

Full-width, `min-h-[85vh]`, `bg-petrol-900` with the signature gradient (`#0E8A3E → #0F4C63`) as an overlay — **gradient use 1 of 4**. ParticleField behind, content above at `z-10`. Eyebrow, `h1` at `text-display` capped `max-w-[18ch]`, subhead at `max-w-[52ch]`, two CTAs.

- [ ] **Step 5: Run the test**

Run: `npm test tests/hero.test.tsx`
Expected: PASS.

- [ ] **Step 6: Verify in a browser**

Run `npm run dev`, open `http://localhost:3000`. Confirm: particles animate; the animation stops when you scroll the hero out of view; enabling "Reduce motion" in OS settings removes the canvas and leaves a clean gradient.

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "feat: add hero with performance-bounded particle field"
```

---

### Task 12: Remaining section components

**Files:**
- Create: `src/components/sections/CredibilityStrip.tsx`, `ServiceGrid.tsx`, `IndustryGrid.tsx`, `FounderIntro.tsx`, `AiShowcase.tsx`, `WorkPreview.tsx`, `Engagements.tsx`, `Process.tsx`, `WhyAits.tsx`, `InsightsPreview.tsx`, `CtaBand.tsx`, `SectionHeader.tsx`
- Test: `tests/engagements.test.tsx`

**Interfaces:**
- Consumes: content modules from Tasks 4–7, `Card`, `Reveal`, `Stagger`, `Counter`
- Produces: each section as a props-driven component. `<SectionHeader eyebrow title description align? />` is used by all of them.

- [ ] **Step 1: Write the failing attribution test**

This is the single most important component test in the plan — it enforces spec §1 at the rendering layer, not just the data layer.

Create `tests/engagements.test.tsx`:

```tsx
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Engagements } from "@/components/sections/Engagements";

describe("Engagements section", () => {
  it("shows the delivery partner alongside partner-delivered work", () => {
    render(
      <Engagements
        items={[
          {
            title: "Corporate AI Training",
            organisation: "OXFAM Ghana",
            partner: "Mobile Web Ghana",
            role: "trainer",
            date: "2026-08",
          },
        ]}
      />,
    );
    const text = screen.getByText(/OXFAM Ghana/).closest("li")?.textContent ?? "";
    expect(text).toContain("Mobile Web Ghana");
    expect(text).toMatch(/in partnership with/i);
  });

  it("omits partner framing for direct engagements", () => {
    render(
      <Engagements
        items={[
          {
            title: "AI Training for Sustainability Staff",
            organisation: "AngloGold Ashanti Ghana",
            partner: null,
            role: "trainer",
            date: "2026-07",
          },
        ]}
      />,
    );
    expect(screen.queryByText(/in partnership with/i)).toBeNull();
  });
});
```

- [ ] **Step 2: Run and confirm failure**

Run: `npm test tests/engagements.test.tsx`
Expected: FAIL.

- [ ] **Step 3: Implement Engagements**

Renders a `<ul>` grouped by year, newest first. Each `<li>` shows title, organisation, date, and — when `partner` is non-null — the exact string `in partnership with {partner}`. Text only; **no logos**. Section heading: "Training & Speaking Engagements".

- [ ] **Step 4: Implement the remaining sections**

- `CredibilityStrip` — four `Counter` stats on `bg-gray-50`: engagements delivered (from `engagementCount`), active websites maintained (20), years of practice (from 2016), awards (3). **Only these verified figures.**
- `ServiceGrid` — 8 cards, icon, title, summary, "Learn more" link. `Stagger`.
- `IndustryGrid` — 13 cards linking to industry pages.
- `FounderIntro` — headshot, name, role, three strongest credentials, link to `/about`. If no headshot has been supplied, render the text side full-width rather than a placeholder silhouette, and report it.
- `AiShowcase` — seven AI capability cards (agents, chatbots, workflow automation, voice AI, knowledge assistants, document intelligence, predictive analytics) on `bg-petrol-900`.
- `WorkPreview` — live-site grid; if `liveSites` is empty, render case studies only and report it.
- `Process` — eight numbered steps in a horizontal scroll on mobile, grid on desktop.
- `WhyAits` — eight-item feature grid.
- `InsightsPreview` — three most recent articles.
- `CtaBand` — signature gradient, **gradient use 2 of 4**, heading plus both CTAs.

- [ ] **Step 5: Run tests and build**

Run: `npm test && npm run build`
Expected: pass.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: add section components with attribution-safe engagements"
```

---

### Task 13: Homepage

**Files:**
- Modify: `src/app/page.tsx`
- Test: covered by `e2e/smoke.spec.ts` in Task 20

**Interfaces:**
- Consumes: every section from Tasks 11–12
- Produces: the `/` route

- [ ] **Step 1: Compose the page**

Assemble in the spec's order: Hero → CredibilityStrip → ServiceGrid → FounderIntro → AiShowcase → IndustryGrid → WorkPreview → Engagements → Process → WhyAits → InsightsPreview → CtaBand.

Headline: `Transforming Businesses Through AI, Technology and Digital Innovation`. CTAs: `Book a Free Consultation` → booking href; `Explore Our Services` → `/services`.

Section rhythm: `py-24 lg:py-40`. Alternate white and `bg-gray-50` backgrounds; the two dark sections are AiShowcase and CtaBand.

- [ ] **Step 2: Add page metadata**

```tsx
export const metadata = {
  title: "AI, IT Consulting & Digital Transformation in Ghana | AITS",
  description: siteConfig.description,
};
```

- [ ] **Step 3: Verify in a browser**

Run `npm run dev` and view `/` at 1440px, 768px, and 375px. Confirm no horizontal overflow at 375px and that every section reads correctly.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: build homepage"
```

---

### Task 14: Service pages

**Files:**
- Create: `src/app/services/page.tsx`, `src/app/services/[slug]/page.tsx`

**Interfaces:**
- Consumes: `services`, `getService`
- Produces: 9 routes (`/services` plus 8)

- [ ] **Step 1: Build the overview page**

`/services` renders `SectionHeader` plus `ServiceGrid` over all eight, then `CtaBand`.

- [ ] **Step 2: Build the template with static params**

```tsx
import { notFound } from "next/navigation";
import { services, getService } from "@/content/services";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: `${service.title} | AITS`,
    description: service.summary,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  // ...
}
```

Note `params` is a Promise in Next.js 15 and must be awaited.

- [ ] **Step 3: Lay out the template**

Breadcrumb → page hero (title, summary, CTA) → capabilities grid → outcomes list → related industries (reverse lookup: industries whose `relatedServices` includes this slug) → FAQ accordion → CtaBand.

- [ ] **Step 4: Verify all eight render**

Run `npm run build` and confirm the output lists all eight `/services/*` routes as static. Visit three in the browser.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: build service overview and detail pages"
```

---

### Task 15: Industry pages

**Files:**
- Create: `src/app/industries/page.tsx`, `src/app/industries/[slug]/page.tsx`

**Interfaces:**
- Consumes: `industries`, `getIndustry`, `industriesWithPages`, `getService`
- Produces: 14 routes

- [ ] **Step 1: Build the overview and template**

Same `generateStaticParams` pattern as Task 14, over `industriesWithPages`.

Template layout: breadcrumb → hero (name, summary) → context paragraph → challenges list → "How we help" cards → related service cards (resolved via `getService`) → CtaBand.

- [ ] **Step 2: Read all thirteen pages in the browser**

This is a required review step, not optional. Open each of the thirteen and read the context and challenges. **If any two pages read as interchangeable, the content has failed the spec's mitigation** — flag it in the task report and either rewrite the weaker page or set `hasPage: false` for that sector.

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat: build industry overview and 13 sector pages"
```

---

### Task 16: About, Training, and Work pages

**Files:**
- Create: `src/app/about/page.tsx`, `src/app/training/page.tsx`, `src/app/work/page.tsx`

**Interfaces:**
- Consumes: `credentials`, `awards`, `engagements`, `courses`, `projects`, `liveSites`, `caseStudies`

- [ ] **Step 1: Build `/about`**

Company story (AITS, founded January 2025, Accra), vision, mission, core values, then the founder section carrying the weight: headshot, biography drawn from the CV, credentials grouped by kind, awards, and a link to the engagements record.

**Do not** state or imply that AITS has operated for longer than it has. The decade of practice belongs to Eric personally and must be worded that way — "Eric Appiah has worked in IT consulting and web development since 2016" is correct; "AITS has over a decade of experience" is not.

- [ ] **Step 2: Build `/training`**

Course catalogue from `courses`, the full `Engagements` list, delivery formats, and a booking CTA. This is the flagship offer — give it the strongest treatment on the site after the homepage.

- [ ] **Step 3: Build `/work`**

Live-site grid (or a note that it is being expanded, if `liveSites` is empty) plus case studies. Client-side filter by sector using `useState` over the distinct `sector` values.

- [ ] **Step 4: Verify and commit**

```bash
npm run build
git add -A
git commit -m "feat: build about, training, and work pages"
```

---

### Task 17: Insights (MDX)

**Files:**
- Create: `src/app/insights/page.tsx`, `src/app/insights/[slug]/page.tsx`, `src/content/insights/*.mdx`, `src/lib/insights.ts`
- Modify: `next.config.ts`

**Interfaces:**
- Produces: `getAllInsights(): InsightMeta[]`, `getInsight(slug): { meta, content }`

- [ ] **Step 1: Install and configure MDX**

```bash
npm install @next/mdx @mdx-js/loader @mdx-js/react gray-matter
```

Configure `next.config.ts` with `createMDX` and add `mdx` to `pageExtensions`.

- [ ] **Step 2: Write the three launch articles**

`ai-adoption-african-smes.mdx`, `iso-27001-ghana.mdx`, `ai-governance-responsible-ai.mdx`. Frontmatter: `title`, `description`, `date`, `author`, `tags`.

Each 800–1200 words, drawn from Eric's actual expertise. **No invented statistics** — cite public sources with links, or write qualitatively.

- [ ] **Step 3: Build index and detail pages**

Index lists articles newest first. Detail page renders MDX with typographic styling, `max-w-[68ch]`, article metadata, and a CTA at the end.

- [ ] **Step 4: Commit**

```bash
npm run build
git add -A
git commit -m "feat: add insights section with three launch articles"
```

---

### Task 18: Contact page and form handler

**Files:**
- Create: `src/lib/contact-schema.ts`, `src/lib/rate-limit.ts`, `src/components/forms/ContactForm.tsx`, `src/app/api/contact/route.ts`, `src/app/contact/page.tsx`, `.env.example`
- Test: `tests/contact-schema.test.ts`

**Interfaces:**
- Consumes: `Input`, `Textarea`, `Label`, `Button`, `siteConfig.contact`
- Produces: `contactSchema` (shared client and server), `POST /api/contact`

- [ ] **Step 1: Write the failing schema test**

Create `tests/contact-schema.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { contactSchema } from "@/lib/contact-schema";

const valid = {
  name: "Ama Mensah",
  email: "ama@example.com",
  organisation: "Example Ltd",
  service: "cybersecurity",
  message: "We need an ISO 27001 gap analysis before our audit in November.",
  website: "",
};

describe("contactSchema", () => {
  it("accepts a valid enquiry", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  it("rejects a malformed email", () => {
    expect(contactSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });

  it("rejects a message that is too short to act on", () => {
    expect(contactSchema.safeParse({ ...valid, message: "hi" }).success).toBe(false);
  });

  it("rejects a filled honeypot", () => {
    expect(contactSchema.safeParse({ ...valid, website: "http://spam.example" }).success).toBe(false);
  });
});
```

- [ ] **Step 2: Run and confirm failure**

Run: `npm test tests/contact-schema.test.ts`
Expected: FAIL.

- [ ] **Step 3: Implement the schema**

Create `src/lib/contact-schema.ts`:

```ts
import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name").max(100),
  email: z.string().email("Please enter a valid email address"),
  organisation: z.string().max(120).optional().or(z.literal("")),
  service: z.string().min(1, "Please select a service"),
  message: z.string().min(20, "Please tell us a little more — at least 20 characters").max(4000),
  // Honeypot: bots fill hidden fields, humans never see this one.
  website: z.literal(""),
});

export type ContactInput = z.infer<typeof contactSchema>;
```

- [ ] **Step 4: Run the test**

Run: `npm test tests/contact-schema.test.ts`
Expected: PASS, 4 tests.

- [ ] **Step 5: Implement rate limiting**

Create `src/lib/rate-limit.ts` — an in-memory `Map` of IP to timestamp array, allowing 3 requests per 10 minutes, pruning entries older than the window.

Note in a comment that this is per-instance and resets on redeploy; adequate for this traffic level, and the upgrade path is Upstash Redis if abuse appears.

- [ ] **Step 6: Implement the route handler**

`src/app/api/contact/route.ts`: read IP from `x-forwarded-for`, check the limiter (return 429 with a clear message), parse the body with `contactSchema` (return 400 with field errors on failure), send via Resend to `siteConfig.contact.email` with `replyTo` set to the enquirer, return 200.

Wrap the Resend call in try/catch. **If sending fails, return 500 with an honest message** — never return 200 on a failed send. A form that reports success while dropping the enquiry is the exact failure the spec calls out.

- [ ] **Step 7: Implement the form component**

React Hook Form with `zodResolver`. Fields: name, email, organisation, service (select populated from `services`), message, plus the hidden honeypot (`aria-hidden`, `tabIndex={-1}`, off-screen). Inline errors wired with `aria-describedby` and `aria-invalid`. Submitting state disables the button. Success and error states are announced in an `aria-live="polite"` region.

- [ ] **Step 8: Build the contact page**

Two columns: form left, contact details right (email, both phone numbers, Accra address, LinkedIn). If `siteConfig.calendlyUrl` is set, embed the scheduler below; otherwise omit the embed entirely rather than leaving a gap.

- [ ] **Step 9: Document environment variables**

Create `.env.example`:

```
RESEND_API_KEY=
CONTACT_TO_EMAIL=eric@aitsapp.com
```

- [ ] **Step 10: Test the form end-to-end**

With a real `RESEND_API_KEY` in `.env.local`, run `npm run dev`, submit the form, and confirm the email arrives. Then submit with an invalid email and confirm the error is shown rather than swallowed.

**Report the actual observed result**, including if the email did not arrive.

- [ ] **Step 11: Commit**

```bash
git add -A
git commit -m "feat: add contact form with validation, rate limiting, and honest error states"
```

---

### Task 19: SEO, structured data, PWA, and legal pages

**Files:**
- Create: `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/manifest.ts`, `src/app/opengraph-image.tsx`, `src/components/JsonLd.tsx`, `src/app/privacy/page.tsx`, `src/app/terms/page.tsx`, `public/icon-192.png`, `public/icon-512.png`
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Root metadata**

In `layout.tsx`, set `metadataBase: new URL(siteConfig.url)`, a title template `%s | AITS`, description, `openGraph`, and `twitter` card config.

- [ ] **Step 2: Sitemap and robots**

`sitemap.ts` enumerates all static routes plus every service, industry, and insight slug from the content layer — never a hardcoded list, so new content is included automatically. `robots.ts` allows all and points to the sitemap.

- [ ] **Step 3: Structured data**

`JsonLd.tsx` emits a `<script type="application/ld+json">`. Render on the relevant pages:
- `Organization` + `LocalBusiness` (Accra address, both phone numbers, `areaServed: "GH"`) in the root layout
- `Service` on each service page
- `Person` for Eric on `/about`, with `alumniOf` and `award`
- `Article` on insight pages

Validate the output against Google's Rich Results Test before considering this step done.

- [ ] **Step 4: OpenGraph image**

`opengraph-image.tsx` using `next/og` ImageResponse: 1200×630, petrol background, signature gradient accent (**gradient use 3 of 4**), AITS wordmark and tagline.

- [ ] **Step 5: PWA manifest**

`manifest.ts` with name, short name `AITS`, `theme_color: "#0A3B4D"`, `background_color: "#FFFFFF"`, `display: "standalone"`, and both icon sizes generated from the logo. No service worker.

- [ ] **Step 6: Legal pages**

Privacy policy covering what the contact form collects, why, retention, and Ghana's Data Protection Act 2012 (Act 843). Terms of use.

**Flag in the task report that these are drafts requiring review before launch.** Do not present generated legal text as reviewed and final.

- [ ] **Step 7: Commit**

```bash
npm run build
git add -A
git commit -m "feat: add SEO, structured data, PWA manifest, and legal pages"
```

---

### Task 20: End-to-end verification

**Files:**
- Create: `e2e/smoke.spec.ts`

- [ ] **Step 1: Write the smoke suite**

Create `e2e/smoke.spec.ts`:

```ts
import { expect, test } from "@playwright/test";
import { services } from "../src/content/services";
import { industriesWithPages } from "../src/content/industries";

const staticRoutes = [
  "/", "/services", "/industries", "/training", "/work",
  "/about", "/insights", "/contact", "/privacy", "/terms",
];

test("every static route renders with an h1 and no console errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (msg) => { if (msg.type() === "error") errors.push(msg.text()); });

  for (const route of staticRoutes) {
    const response = await page.goto(route);
    expect(response?.status(), `${route} status`).toBe(200);
    await expect(page.locator("h1").first(), `${route} h1`).toBeVisible();
  }
  expect(errors, `console errors: ${errors.join(" | ")}`).toHaveLength(0);
});

test("every service page renders", async ({ page }) => {
  for (const service of services) {
    const response = await page.goto(`/services/${service.slug}`);
    expect(response?.status(), service.slug).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(service.title);
  }
});

test("every industry page renders", async ({ page }) => {
  for (const industry of industriesWithPages) {
    const response = await page.goto(`/industries/${industry.slug}`);
    expect(response?.status(), industry.slug).toBe(200);
  }
});

test("keyboard navigation reaches the primary CTA", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.locator(":focus");
  await expect(skip).toContainText(/skip/i);
});

test("mobile navigation opens and closes", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  await page.getByRole("button", { name: /menu/i }).click();
  await expect(page.getByRole("link", { name: "Services" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("link", { name: "Services" })).not.toBeVisible();
});

test("no horizontal overflow at 375px", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  for (const route of staticRoutes) {
    await page.goto(route);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(overflow, `${route} overflows horizontally`).toBe(false);
  }
});
```

- [ ] **Step 2: Run the suite**

Run: `npm run e2e`
Expected: all pass. Fix any failures; do not weaken assertions to make them pass.

- [ ] **Step 3: Measure performance against the budget**

```bash
npm run build && npm run start
npx lighthouse http://localhost:3000 --preset=desktop --output=json --output-path=./lighthouse.json --chrome-flags="--headless"
```

Extract and **report the actual measured numbers**: Performance, Accessibility, Best Practices, SEO, LCP, CLS, and total JS transfer size.

Budget: first-load JS < 130KB, LCP < 2.0s, CLS < 0.05. If any is missed, report the real figure and what is causing it. Do not claim the budget was met if it was not.

- [ ] **Step 4: Manual verification pass**

Confirm and report on each:
- All 30 routes reachable through the navigation, no dead links
- Contact form submits and the email arrives
- Keyboard-only traversal reaches every interactive element with a visible focus ring
- OS "Reduce motion" removes animation across the site
- Dark mode toggles correctly on every page type, with no unreadable text
- Logo is crisp in the header (report if the raster PNG is visibly soft)

- [ ] **Step 5: Write the verification report**

Create `docs/superpowers/verification-2026-07-18.md` recording measured Lighthouse scores, test results, outstanding content gaps from spec §8, and anything that did not pass. **Report what was observed, including failures.**

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "test: add e2e smoke suite and verification report"
```

---

## Post-Implementation: Open Items

These block launch but not implementation. Carried from spec §8:

1. SVG logo (PNG in use; will be soft on retina)
2. Founder headshot — highest-impact missing asset given founder-led positioning
3. Business mailbox on `aitsapp.com` — the Gmail placeholder must not ship
4. Live site URLs for the work grid
5. Two or three case studies with real client context
6. Confirmation that Ghana Cybersecurity Authority accreditation covers commercial penetration testing
7. Legal page review by a qualified person
8. Resend account and verified sending domain
9. Calendly account, or the booking CTA continues routing to `/contact`
10. Decision on Insights publishing cadence
