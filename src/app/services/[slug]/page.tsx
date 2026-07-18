import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
import { Hero } from "@/components/sections/Hero";
import { Section, SectionHeader } from "@/components/sections/SectionHeader";
import { CtaBand } from "@/components/sections/blocks";
import { Card, CardBody, CardTitle } from "@/components/ui/card";
import { Stagger } from "@/components/motion/Stagger";
import { Reveal } from "@/components/motion/Reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { services, getService } from "@/content/services";
import { industries } from "@/content/industries";
import { bookingHref } from "@/content/site";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};

  return {
    title: service.title,
    description: service.summary,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: { title: `${service.title} | AITS`, description: service.summary },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  // Reverse lookup: which sectors name this service as relevant?
  const relatedIndustries = industries.filter((industry) =>
    industry.relatedServices.includes(service.slug),
  );

  return (
    <>
      <Hero
        compact
        eyebrow="Services"
        headline={service.title}
        subhead={service.summary}
        primaryCta={{ label: service.ctaLabel, href: bookingHref }}
        secondaryCta={{ label: "All services", href: "/services" }}
      />

      <Section tone="light">
        <SectionHeader eyebrow="Capabilities" title="What this includes" />
        <Stagger className="mt-14 grid gap-6 md:grid-cols-2">
          {service.capabilities.map((capability) => (
            <Card key={capability.title} className="h-full">
              <CardTitle className="text-h3">{capability.title}</CardTitle>
              <CardBody>{capability.description}</CardBody>
            </Card>
          ))}
        </Stagger>
      </Section>

      <Section tone="muted">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeader eyebrow="Outcomes" title="What you should expect" />
          </div>
          <Reveal className="lg:col-span-7" delay={0.1}>
            <ul className="space-y-4">
              {service.outcomes.map((outcome) => (
                <li key={outcome} className="flex gap-3">
                  <Check
                    className="mt-1 h-5 w-5 shrink-0 text-green-700 dark:text-teal-400"
                    aria-hidden="true"
                  />
                  <span className="text-lg text-gray-500 dark:text-off-white/80">{outcome}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      {relatedIndustries.length > 0 && (
        <Section tone="light">
          <SectionHeader
            eyebrow="Sectors"
            title="Where this work most often applies"
            description="Each sector page sets out the regulatory context and the specific problems we address there."
          />
          <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {relatedIndustries.map((industry) => (
              <Link
                key={industry.slug}
                href={`/industries/${industry.slug}`}
                className="group block h-full"
              >
                <Card className="flex h-full items-center justify-between gap-3">
                  <span className="font-heading font-bold group-hover:text-green-700 dark:group-hover:text-teal-400">
                    {industry.name}
                  </span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-green-700 transition-transform group-hover:translate-x-1 dark:text-teal-400"
                    aria-hidden="true"
                  />
                </Card>
              </Link>
            ))}
          </Stagger>
        </Section>
      )}

      {service.faqs.length > 0 && (
        <Section tone="muted">
          <div className="mx-auto max-w-3xl">
            <SectionHeader eyebrow="Questions" title="Frequently asked" />
            <Accordion type="single" collapsible className="mt-10">
              {service.faqs.map((faq, index) => (
                <AccordionItem key={faq.question} value={`faq-${index}`}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionContent>{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </Section>
      )}

      <CtaBand title={`Talk to us about ${service.title.toLowerCase()}`} />
    </>
  );
}
