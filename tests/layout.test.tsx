import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/Reveal";
import { Counter } from "@/components/motion/Counter";
import { siteConfig, bookingHref } from "@/content/site";

vi.mock("next-themes", () => ({
  useTheme: () => ({ resolvedTheme: "light", setTheme: vi.fn() }),
}));

describe("Button", () => {
  it("renders its label", () => {
    render(<Button>Book a Consultation</Button>);
    expect(screen.getByRole("button", { name: "Book a Consultation" })).toBeDefined();
  });

  /**
   * Regression: tailwind-merge treated our custom font sizes (text-small,
   * text-body) as text-COLOUR utilities and stripped text-white from the
   * merged class list, shipping buttons at 2.65:1 contrast. The class
   * string looked right in isolation — only the merged output was wrong.
   */
  it("keeps its text colour after class merging at every size", () => {
    for (const size of ["sm", "md", "lg"] as const) {
      const { unmount } = render(
        <Button size={size} className="hidden sm:inline-flex">
          Book a Consultation
        </Button>,
      );
      expect(
        screen.getByRole("button").className,
        `primary/${size} lost text-white after merge`,
      ).toContain("text-white");
      unmount();
    }
  });

  it("keeps the onDark variant's dark text after merging", () => {
    render(<Button variant="onDark">Subscribe</Button>);
    expect(screen.getByRole("button").className).toContain("text-petrol-900");
  });

  it("uses the AA-safe green for the primary variant, never the brand green", () => {
    render(<Button variant="primary">Go</Button>);
    const className = screen.getByRole("button").className;
    expect(className).toContain("bg-green-700");
    // The brand green must not appear as a background in ANY state —
    // including hover, where white text on it would drop below 4.5:1.
    expect(className).not.toMatch(/(^|\s|:)bg-green-600(\s|$)/);
  });
});

describe("motion primitives", () => {
  it("Reveal renders its children so content is never hidden from crawlers", () => {
    render(
      <Reveal>
        <p>Visible content</p>
      </Reveal>,
    );
    expect(screen.getByText("Visible content")).toBeDefined();
  });

  it("Counter renders its final value as text for screen readers and no-JS", () => {
    render(<Counter to={45} suffix="+" />);
    expect(screen.getByText(/45/)).toBeDefined();
  });
});

describe("Header", () => {
  it("renders every nav item", () => {
    render(<Header />);
    for (const item of siteConfig.nav) {
      expect(screen.getAllByText(item.label).length).toBeGreaterThan(0);
    }
  });

  it("routes the booking CTA to /contact when no scheduler is configured", () => {
    render(<Header />);
    const ctas = screen.getAllByRole("link", { name: /book a consultation/i });
    expect(ctas.length).toBeGreaterThan(0);
    expect(ctas[0]?.getAttribute("href")).toBe(bookingHref);
    // With calendlyUrl empty, this must fall back to the contact page
    // rather than rendering a dead link.
    expect(bookingHref).toBe("/contact");
  });
});
