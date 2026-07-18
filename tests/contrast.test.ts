import { describe, expect, it } from "vitest";
import { tokens, contrastRatio } from "@/lib/tokens";

/**
 * These assertions are the mechanism that keeps an inaccessible colour
 * pairing out of production. If one fails, fix the colour — do not weaken
 * the assertion. WCAG 2.2 AA requires 4.5:1 for body-size text.
 */
describe("token contrast (WCAG 2.2 AA)", () => {
  it("button green with white text meets 4.5:1", () => {
    expect(contrastRatio(tokens.green700, tokens.white)).toBeGreaterThanOrEqual(4.5);
  });

  it("brand green with white text does NOT meet 4.5:1 — this is why green700 exists", () => {
    expect(contrastRatio(tokens.green600, tokens.white)).toBeLessThan(4.5);
  });

  it("body text on the light section background meets 4.5:1", () => {
    expect(contrastRatio(tokens.gray50, tokens.charcoal)).toBeGreaterThanOrEqual(4.5);
  });

  it("white text on the primary dark surface meets 4.5:1", () => {
    expect(contrastRatio(tokens.petrol900, tokens.white)).toBeGreaterThanOrEqual(4.5);
  });

  it("secondary text on white meets 4.5:1", () => {
    expect(contrastRatio(tokens.white, tokens.gray500)).toBeGreaterThanOrEqual(4.5);
  });

  it("dark mode body text on petrol meets 4.5:1", () => {
    expect(contrastRatio(tokens.petrol900, tokens.offWhite)).toBeGreaterThanOrEqual(4.5);
  });

  it("teal accent on petrol meets 4.5:1 for dark mode text", () => {
    expect(contrastRatio(tokens.petrol900, tokens.teal400)).toBeGreaterThanOrEqual(4.5);
  });
});
