import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { IndustryGrid, CtaBand } from "@/components/sections/blocks";
import { bookingHref } from "@/content/site";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "AI, IT, and cybersecurity work for government, mining, healthcare, banking, insurance, education, manufacturing, logistics, NGOs, retail, construction, agriculture, and hospitality in Ghana.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <Hero
        compact
        eyebrow="Industries"
        headline="Thirteen sectors we know well"
        subhead="Each sector carries its own regulation, its own systems, and its own reasons why the obvious solution does not work. We write about what we actually understand."
        primaryCta={{ label: "Discuss your sector", href: bookingHref }}
      />
      <IndustryGrid />
      <CtaBand />
    </>
  );
}
