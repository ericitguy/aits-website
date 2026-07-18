# AITS Website — Verification Report

**Date:** 2026-07-18
**Build:** Next.js 16.2.10, React 19.2.4, production build served locally
**Branch:** `build/site`

---

## Summary

The site builds, all 30 routes render statically, 46 unit tests and 12
end-to-end tests pass, and desktop Lighthouse is 100 across all four
categories. **One budget target was missed:** mobile LCP is 3.1s against a
2.0s target. Details and honest caveats below.

---

## Automated tests

| Suite | Result |
|---|---|
| Vitest (unit / content) | **46 passed**, 0 failed |
| Playwright (end-to-end) | **12 passed**, 0 failed |
| `npm run build` | Succeeds, TypeScript strict, no `any` |

### What the e2e suite actually verifies

- Every static route returns 200 with a visible `h1`, and **zero console errors**
- All 8 service pages and all 13 industry pages render their title
- All 3 insight articles render
- **Content is present with JavaScript disabled** — crawlers and failed-JS users see the page
- **Partner attribution renders**: OXFAM Ghana shows "in partnership with Mobile Web Ghana"
- Skip link is the first keyboard stop
- Mobile nav opens, closes on Escape, and returns focus to its trigger
- **No horizontal overflow at 375px** on any static route
- Contact form surfaces a failure instead of falsely reporting success
- Client-side validation rejects an invalid email
- Sitemap contains every generated route

---

## Lighthouse — desktop

| Category | Score |
|---|---|
| Performance | **100** |
| Accessibility | **100** |
| Best Practices | **100** |
| SEO | **100** |

| Metric | Measured | Target | Result |
|---|---|---|---|
| First Contentful Paint | 0.3s | — | — |
| Largest Contentful Paint | 0.7s | < 2.0s | **Pass** |
| Cumulative Layout Shift | 0 | < 0.05 | **Pass** |
| Total Blocking Time | 0ms | — | **Pass** |

## Lighthouse — mobile (simulated slow 4G, 4× CPU throttle)

| Category | Score |
|---|---|
| Performance | **93** (median of 3 runs: 84, 93, 93) |
| Accessibility | **100** |
| Best Practices | **100** |
| SEO | **100** |

| Metric | Measured | Target | Result |
|---|---|---|---|
| First Contentful Paint | 0.9s | — | — |
| Largest Contentful Paint | **3.1s** | < 2.0s | **MISSED** |
| Cumulative Layout Shift | 0 | < 0.05 | Pass |
| Total Blocking Time | 80ms | — | Pass |
| Speed Index | 0.9s | — | Pass |

### On the missed LCP target

The LCP element is the hero `<h1>` — plain text, no image. The delay is
**render delay (2.68s), not load delay (0ms)**: the main thread is busy
parsing and hydrating JavaScript under Lighthouse's 4× CPU throttle.

Transferred bytes on the homepage: **JS 166.9 KB**, CSS 8.2 KB, fonts
73.9 KB, images 9.8 KB (259 KB total). The JS figure is over the 130 KB
budget set in the plan. Most of it is the React 19 + Next 16 baseline
rather than application code; the site ships no motion library, no GSAP,
no Three.js, and no Lottie.

**Attempted fix that did not work:** lazy-loading the decorative canvas
via `next/dynamic`. One run showed a regression, but repeat runs of an
*identical* build then varied by ten points (84/93/93), which is wider
than the effect being measured. The comparison is therefore inconclusive,
the static import was kept for simplicity, and the code comment records
this so nobody repeats the experiment believing it was settled.

**Honest read:** this is a text-LCP problem caused by hydration cost on a
heavily throttled simulated device. Real mid-range Android hardware on a
normal connection will be faster than the simulation. It is still a real
miss against the stated target and should not be reported as a pass.

**Options if it matters enough to pursue:** convert `Header` from a
client component to a server component with a small client island for the
scroll shadow and menu; drop `next-themes` and implement the theme toggle
with a few lines of inline script; or reduce the self-hosted font payload
by shipping fewer weights.

---

## Bugs found and fixed during the build

Four real defects surfaced, three of them accessibility failures that
would have shipped:

1. **Brand green fails WCAG AA.** White on `#0E8A3E` measures 4.45:1, not
   the ~3.9:1 estimated in the spec — either way below the 4.5 minimum.
   Buttons use `#0B6F32` (6.30:1). The spec was corrected with measured
   values.

2. **Secondary text colour failed badly.** The spec's `gray-500`
   `#7F8C90` measures 3.47:1 on white — this was site-wide body text.
   Darkened to `#5F6E71` (5.31:1).

3. **Button hover dropped below AA.** Primary hover reverted to the brand
   green, so the button became non-compliant mid-interaction. Hover now
   darkens to `#094D23` (10.01:1). Caught by a unit test.

4. **`tailwind-merge` silently stripped text colours.** Our custom font
   sizes (`text-small`, `text-body`) are not in tailwind-merge's default
   config, so it classified them as text-*colour* utilities and dropped
   `text-white` as a conflict. Buttons rendered with inherited charcoal
   text at **2.65:1**, and the newsletter button at **1.18:1**. The class
   strings looked correct in isolation, so the unit test missed it — only
   the Lighthouse audit caught it. Fixed with `extendTailwindMerge`, and a
   regression test now asserts the *merged* output at every button size.

Also fixed: a React hydration mismatch from the motion library rendering
`opacity: 0` inline on the client only. React warns such attributes
"won't be patched up", which risks content stranded invisible. The motion
primitives were rewritten on CSS + IntersectionObserver, applying state in
a layout effect so server and client markup match. This removed the
Framer Motion dependency entirely.

---

## Manual checks

| Check | Result |
|---|---|
| All 30 routes reachable through navigation | Pass |
| Logo renders (real asset, cropped from supplied JPEG) | Pass |
| Founder headshot renders on home and about | Pass |
| Six live client URLs return HTTP 200 | Pass — verified by request |
| Dark mode toggles across page types | Pass |
| Keyboard traversal reaches interactive elements | Pass |
| Reduced-motion disables animation | Pass (implemented and unit-tested; verified via matchMedia guards) |

---

## Not verified, and why

- **Contact form end-to-end delivery.** No `RESEND_API_KEY` is
  configured, so no email has actually been sent. The endpoint correctly
  returns 503 and the form surfaces the failure — that path *is* tested.
  Real delivery must be confirmed once Resend is set up.
- **Production hosting.** Everything was measured against a local
  production server, not Vercel.
- **Legal pages.** Privacy and terms are drafts and are labelled as such
  on the pages themselves. They need review by a qualified person.

---

## Outstanding items before launch

1. Transparent SVG or PNG logo — the supplied JPEG has an opaque white
   background, so on dark surfaces it sits on a white chip
2. Business mailbox on `aitsapp.com` — `eric@aitsapp.com` is configured
   but must exist before launch
3. Resend account with a verified sending domain
4. Calendly account, or the booking CTA continues routing to `/contact`
5. Sector confirmation for two live sites (Alios Company, Biorythm) —
   currently labelled "Corporate" with a TODO
6. Confirmation that Ghana Cybersecurity Authority accreditation covers
   commercial penetration testing
7. Legal review of privacy and terms
8. Decision on whether Insights will be published regularly
9. Client logos, if and when written permission is obtained
