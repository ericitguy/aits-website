import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { AlertCircle, ArrowRight } from "lucide-react";
import { Hero } from "@/components/sections/Hero";
import { Section, SectionHeader } from "@/components/sections/SectionHeader";
import { CtaBand } from "@/components/sections/blocks";
import { Card, CardBody, CardTitle } from "@/components/ui/card";
import { Stagger } from "@/components/motion/Stagger";
import { Reveal } from "@/components/motion/Reveal";
import { industriesWithPages, getIndustry } from "@/content/industries";
import { getService } from "@/content/services";
import { bookingHref } from "@/content/site";

export function generateStaticParams() {
  return industriesWithPages.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) return {};

  return {
    title: `${industry.name} Technology & AI Solutions`,
    description: industry.summary,
    alternates: { canonical: `/industries/${industry.slug}` },
    openGraph: { title: `${industry.name} | AITS`, description: industry.summary },
  };
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry || !industry.hasPage) notFound();

  const related = industry.relatedServices
    .map((serviceSlug) => getService(serviceSlug))
    .filter((service) => service !== undefined);

  return (
    <>
      <Hero
        compact
        eyebrow="Industries"
        headline={industry.name}
        subhead={industry.summary}
        primaryCta={{ label: "Discuss your sector", href: bookingHref }}
        secondaryCta={{ label: "All industries", href: "/industries" }}
      />

      <Section tone="light">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeader eyebrow="Context" title={`The reality in ${industry.name.toLowerCase()}`} />
          </div>
          <Reveal className="lg:col-span-7" delay={0.1}>
            <p className="text-lg leading-relaxed text-gray-500 dark:text-off-white/80">
              {industry.context}
            </p>
          </Reveal>
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeader eyebrow="Challenges" title="What we hear most often" />
        <Stagger className="mt-12 grid gap-4 md:grid-cols-2">
          {industry.challenges.map((challenge) => (
            <div
              key={challenge}
              className="flex gap-4 rounded-xl border border-gray-500/15 bg-white p-5 dark:border-off-white/10 dark:bg-petrol-900"
            >
              <AlertCircle
                className="mt-0.5 h-5 w-5 shrink-0 text-green-700 dark:text-teal-400"
                aria-hidden="true"
              />
              <p className="text-gray-500 dark:text-off-white/80">{challenge}</p>
            </div>
          ))}
        </Stagger>
      </Section>

      <Section tone="light">
        <SectionHeader eyebrow="How we help" title={`What AITS does for ${industry.name.toLowerCase()}`} />
        <Stagger className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {industry.howWeHelp.map((item) => (
            <Card key={item.title} className="h-full">
              <CardTitle className="text-h3">{item.title}</CardTitle>
              <CardBody>{item.description}</CardBody>
            </Card>
          ))}
        </Stagger>
      </Section>

      <Section tone="muted">
        <SectionHeader eyebrow="Services" title="Most relevant to this sector" />
        <Stagger className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {related.map((service) => (
            <Link key={service.slug} href={`/services/${service.slug}`} className="group block h-full">
              <Card className="flex h-full flex-col bg-white dark:bg-petrol-900">
                <CardTitle className="text-lg group-hover:text-green-700 dark:group-hover:text-teal-400">
                  {service.title}
                </CardTitle>
                <CardBody className="flex-1 text-small">{service.summary}</CardBody>
                <span className="mt-4 inline-flex items-center gap-1.5 text-small font-semibold text-green-700 dark:text-teal-400">
                  Learn more
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Card>
            </Link>
          ))}
        </Stagger>
      </Section>

      <CtaBand title={`Working in ${industry.name.toLowerCase()}? Let us talk.`} />
    </>
  );
}
