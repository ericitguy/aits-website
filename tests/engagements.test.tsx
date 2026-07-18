import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Engagements } from "@/components/sections/Engagements";

/**
 * These assertions enforce spec section 1 at the rendering layer, not just
 * in the data. A correct `partner` field that the component fails to
 * display would still put a false claim on the page.
 */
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
    const item = screen.getByText(/OXFAM Ghana/).closest("li");
    expect(item?.textContent).toContain("Mobile Web Ghana");
    expect(item?.textContent).toMatch(/in partnership with/i);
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

  it("orders engagements newest first", () => {
    render(
      <Engagements
        items={[
          { title: "Older talk", organisation: "Org A", partner: null, role: "speaker", date: "2024-01" },
          { title: "Newer talk", organisation: "Org B", partner: null, role: "speaker", date: "2026-05" },
        ]}
      />,
    );
    const items = screen.getAllByRole("listitem");
    expect(items[0]?.textContent).toContain("Newer talk");
  });
});
