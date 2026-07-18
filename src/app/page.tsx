import Link from "next/link";
import { Hero } from "@/components/sections/Hero";
import { Section, SectionHeader } from "@/components/sections/SectionHeader";
import { Engagements } from "@/components/sections/Engagements";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/Reveal";
import {
  AiShowcase,
  CredibilityStrip,
  CtaBand,
  FounderIntro,
  IndustryGrid,
  Process,
  ServiceGrid,
  WhyAits,
  WorkPreview,
} from "@/components/sections/blocks";
import { GalleryGrid } from "@/components/sections/Gallery";
import { engagements } from "@/content/engagements";
import { homepageGallery } from "@/content/gallery";
import { bookingHref } from "@/content/site";

export default function HomePage() {
  return (
    <>
      <Hero
        eyebrow="Accra, Ghana — serving West Africa"
        headline="Transforming Businesses Through AI, Technology and Digital Innovation"
        subhead="AITS delivers AI adoption, corporate training, cybersecurity, and software engineering for organisations that need the work done properly the first time."
        primaryCta={{ label: "Book a Free Consultation", href: bookingHref }}
        secondaryCta={{ label: "Explore Our Services", href: "/services" }}
      />

      <CredibilityStrip />
      <ServiceGrid />
      <FounderIntro />
      <AiShowcase />
      <IndustryGrid />
      <WorkPreview />

      <Section tone="light">
        <SectionHeader
          eyebrow="Track record"
          title="Training and speaking engagements"
          description="Delivered for mining operations, development organisations, hospitals, colleges, regulators, and diplomatic programmes. Where work was delivered through a partner organisation, that partner is named."
        />
        <Engagements items={engagements} limit={10} />
        <Reveal delay={0.1}>
          <Button asChild variant="ghost" className="mt-10">
            <Link href="/training">See the full record</Link>
          </Button>
        </Reveal>
      </Section>

      {/* Renders only once photographs exist — see src/content/gallery.ts */}
      {homepageGallery.length > 0 && (
        <Section tone="muted">
          <SectionHeader
            eyebrow="Gallery"
            title="From the room"
            description="Training sessions, workshops, and speaking engagements delivered across Ghana and beyond."
          />
          <GalleryGrid images={homepageGallery} />
          <Reveal delay={0.15}>
            <Button asChild variant="ghost" className="mt-10">
              <Link href="/gallery">See the full gallery</Link>
            </Button>
          </Reveal>
        </Section>
      )}

      <Process />
      <WhyAits />
      <CtaBand />
    </>
  );
}
