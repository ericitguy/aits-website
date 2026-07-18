import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { ServiceGrid, CtaBand } from "@/components/sections/blocks";
import { bookingHref } from "@/content/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "AI, corporate AI training, IT consulting, IT support, cybersecurity, software development, website development, and digital marketing for organisations in Ghana.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <Hero
        compact
        eyebrow="Services"
        headline="Technology work, delivered end to end"
        subhead="Eight service lines covering strategy, build, security, training, and the ongoing support that keeps everything running afterwards."
        primaryCta={{ label: "Book a Free Consultation", href: bookingHref }}
      />
      <ServiceGrid heading={false} />
      <CtaBand />
    </>
  );
}
