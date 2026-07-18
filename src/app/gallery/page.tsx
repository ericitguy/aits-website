import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Section, SectionHeader } from "@/components/sections/SectionHeader";
import { CtaBand } from "@/components/sections/blocks";
import { GalleryGrid } from "@/components/sections/Gallery";
import { gallery } from "@/content/gallery";
import { bookingHref } from "@/content/site";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photographs from AITS training sessions, workshops, and speaking engagements across Ghana and West Africa.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <Hero
        compact
        eyebrow="Gallery"
        headline="From the room"
        subhead="Training sessions, workshops, and speaking engagements delivered across Ghana and beyond."
        primaryCta={{ label: "Plan a training programme", href: bookingHref }}
      />

      <Section tone="light">
        <SectionHeader
          eyebrow="Photographs"
          title="Recent sessions and engagements"
          description="Delivered for mining operations, development organisations, hospitals, colleges, regulators, and diplomatic programmes."
        />
        <GalleryGrid images={gallery} />
      </Section>

      <CtaBand title="Bring this into your organisation" />
    </>
  );
}
