/**
 * Design tokens, derived from the AITS logo (green-to-teal gradient wordmark).
 *
 * These values are duplicated as CSS custom properties in globals.css. This
 * module exists so that contrast can be asserted in tests — see
 * tests/contrast.test.ts, which is what stops an inaccessible colour pairing
 * reaching production.
 */
export const tokens = {
  petrol900: "#0A3B4D",
  petrol800: "#0F4C63",
  petrol700: "#166480",
  /** Button hover. Darker than green700, so hover never reduces contrast. */
  green800: "#094D23",
  /** Button-safe green. White on green600 fails WCAG AA; this passes. */
  green700: "#0B6F32",
  /** Brand green, sampled from the logo. Large text and surfaces only. */
  green600: "#0E8A3E",
  green500: "#12A34B",
  /** Accent. Measures 6.35:1 on petrol900, so safe for dark-mode text. */
  teal400: "#22D3B8",
  white: "#FFFFFF",
  gray50: "#F4F7F6",
  /**
   * Secondary text. Revised from the spec's #7F8C90, which measured
   * 3.47:1 on white and failed WCAG AA. This measures 5.31:1.
   */
  gray500: "#5F6E71",
  charcoal: "#14201F",
  /** Dark-mode body text. */
  offWhite: "#E8EDEC",
} as const;

function channel(value: number): number {
  const c = value / 255;
  return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

/** WCAG 2.1 relative luminance of a `#rrggbb` colour. */
export function relativeLuminance(hex: string): number {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

/** WCAG contrast ratio between two colours, from 1 to 21. */
export function contrastRatio(hexA: string, hexB: string): number {
  const a = relativeLuminance(hexA);
  const b = relativeLuminance(hexB);
  const lighter = Math.max(a, b);
  const darker = Math.min(a, b);
  return (lighter + 0.05) / (darker + 0.05);
}
