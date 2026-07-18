import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/sections/Hero";
import { Section, SectionHeader } from "@/components/sections/SectionHeader";
import { CtaBand } from "@/components/sections/blocks";
import { Card, CardBody, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger } from "@/components/motion/Stagger";
import { Check } from "lucide-react";
import { degrees, certifications, awards, affiliations } from "@/content/credentials";
import { engagementCount, organisationSummaries } from "@/content/engagements";
import { bookingHref, siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "About AITS",
  description:
    "Appiah Information Technology Systems is an Accra-based AI, IT consulting, and cybersecurity firm led by Eric Appiah — Tech Personality of the Year Ghana 2023.",
  alternates: { canonical: "/about" },
};

const VALUES = [
  {
    title: "Say the honest thing",
    body: "Including when the honest thing is that you do not need the project, or that an existing product would serve you better than a build.",
  },
  {
    title: "Build what can be maintained",
    body: "Systems your team can operate and another supplier could pick up. Delivered with documentation and handover, not lock-in.",
  },
  {
    title: "Security is not a phase",
    body: "Access, data handling, and recovery are considered from the first conversation rather than reviewed before launch.",
  },
  {
    title: "Built for here",
    body: "Ghanaian connectivity, Ghanaian devices, Ghanaian payment methods, and Ghanaian regulation — not assumptions imported from elsewhere.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Hero
        compact
        eyebrow="About"
        headline="A technology partner accountable to the outcome"
        subhead="AITS was founded in Accra in January 2025 to bring AI, cybersecurity, and software engineering to organisations across Ghana and West Africa."
        primaryCta={{ label: "Book a Free Consultation", href: bookingHref }}
      />

      <Section tone="light">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeader eyebrow="Our story" title="Why AITS exists" />
          </div>
          <Reveal className="lg:col-span-7 space-y-5 text-lg text-gray-500 dark:text-off-white/80" delay={0.1}>
            <p>
              Appiah Information Technology Systems was established in Accra in January 2025,
              formalising work its director had been delivering for close to a decade — websites,
              hosting, IT support, and security advice for Ghanaian businesses that needed
              technology handled properly rather than handled cheaply.
            </p>
            <p>
              The firm is deliberately small and senior. When you engage AITS, the person assessing
              your problem is the person who has done the work before, not a coordinator relaying
              messages to a delivery team you never meet.
            </p>
            <p>
              What has changed since 2016 is the scope. AI moved from curiosity to operational
              reality faster than most organisations could form a position on it, and a substantial
              part of our work is now helping teams adopt it deliberately — with the governance and
              data-handling questions answered before the tools are already in use.
            </p>
          </Reveal>
        </div>
      </Section>

      <Section tone="muted">
        <div className="grid gap-10 md:grid-cols-2">
          <Reveal>
            <Card className="h-full bg-white dark:bg-petrol-900">
              <CardTitle>Vision</CardTitle>
              <CardBody>
                To be West Africa&apos;s most trusted partner for AI adoption and digital
                transformation — trusted because of what we decline as much as what we deliver.
              </CardBody>
            </Card>
          </Reveal>
          <Reveal delay={0.08}>
            <Card className="h-full bg-white dark:bg-petrol-900">
              <CardTitle>Mission</CardTitle>
              <CardBody>
                To give organisations across Ghana and West Africa practical access to AI,
                cybersecurity, and software engineering capability — built for local conditions and
                supported after launch.
              </CardBody>
            </Card>
          </Reveal>
        </div>

        <SectionHeader eyebrow="Values" title="How we work" className="mt-20" />
        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((value) => (
            <div key={value.title}>
              <p className="font-heading text-lg font-bold">{value.title}</p>
              <p className="mt-2 text-small text-gray-500 dark:text-off-white/70">{value.body}</p>
            </div>
          ))}
        </Stagger>
      </Section>

      <Section tone="light" id="founder">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <Image
              src="/eric-appiah.png"
              alt="Eric Appiah, Director of Appiah Information Technology Systems"
              width={800}
              height={800}
              className="w-full rounded-2xl object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
            <div className="mt-6">
              <p className="font-heading text-h3 font-extrabold">{siteConfig.founder.name}</p>
              <p className="text-gray-500 dark:text-off-white/70">
                Director, {siteConfig.shortName} — {siteConfig.founder.location}
              </p>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow="Leadership"
              title="Award-winning technology and sustainability professional"
            />
            <Reveal
              className="mt-6 space-y-5 text-lg text-gray-500 dark:text-off-white/80"
              delay={0.1}
            >
              <p>
                Eric Appiah has worked in IT consulting, web development, and cybersecurity since
                2016. He holds an MSc in Cybersecurity and Digital Forensics and an MSc in
                Environmental Sustainability and Management, alongside a BSc in Computer Science
                from GIMPA.
              </p>
              <p>
                He was named Tech Personality of the Year Ghana at the 2023 Ghana Youth Awards, and
                received the Global Sustainability Champion Award in both 2024 and 2025. He has
                delivered {engagementCount} training and speaking engagements across mining,
                development, healthcare, education, government, and media.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <h3 className="mt-10 font-heading text-lg font-bold">
                Organisations trained and addressed
              </h3>
              <p className="mt-2 text-small text-gray-500 dark:text-off-white/70">
                Engagements delivered through a partner organisation are marked as such. These are
                training and speaking engagements, not AITS client relationships.
              </p>
              <ul className="mt-5 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                {organisationSummaries.map((item) => (
                  <li key={item.organisation} className="text-small">
                    <span className="text-gray-500 dark:text-off-white/85">
                      {item.organisation}
                    </span>
                    {item.partners.length > 0 && (
                      <span className="block text-gray-500/80 italic dark:text-off-white/55">
                        in partnership with {item.partners.join(" and ")}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.2}>
              <h3 className="mt-10 font-heading text-lg font-bold">Roles and affiliations</h3>
              <ul className="mt-5 space-y-3">
                {affiliations.map((item) => (
                  <li key={`${item.role}-${item.organisation}`} className="flex gap-3">
                    <Check
                      className="mt-1 h-5 w-5 shrink-0 text-green-700 dark:text-teal-400"
                      aria-hidden="true"
                    />
                    <span className="text-gray-500 dark:text-off-white/80">
                      <span className="font-semibold text-charcoal dark:text-off-white">
                        {item.role}
                      </span>{" "}
                      — {item.organisation}
                      {item.since && <span className="text-small"> (since {item.since})</span>}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.25}>
              <div className="mt-10 flex flex-wrap gap-3">
                <Button asChild variant="ghost">
                  <Link href="/training">See the full engagement record</Link>
                </Button>
                <Button asChild variant="ghost">
                  <a
                    href={siteConfig.social.founderLinkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Eric Appiah on LinkedIn
                  </a>
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeader eyebrow="Credentials" title="Qualifications and recognition" />

        <div className="mt-12 grid gap-10 lg:grid-cols-3">
          <CredentialColumn title="Awards" items={awards} />
          <CredentialColumn title="Education" items={degrees} />
          <CredentialColumn title="Certifications" items={certifications} />
        </div>
      </Section>

      <CtaBand />
    </>
  );
}

function CredentialColumn({
  title,
  items,
}: {
  title: string;
  items: { title: string; issuer: string; year: number }[];
}) {
  return (
    <Reveal>
      <p className="font-heading text-small font-bold uppercase tracking-wider text-green-700 dark:text-teal-400">
        {title}
      </p>
      <ul className="mt-5 space-y-4">
        {items.map((item) => (
          <li key={`${item.title}-${item.year}`}>
            <p className="font-semibold">{item.title}</p>
            <p className="text-small text-gray-500 dark:text-off-white/70">
              {item.issuer} · {item.year}
            </p>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
