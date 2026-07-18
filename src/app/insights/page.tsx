import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/sections/Hero";
import { Section } from "@/components/sections/SectionHeader";
import { CtaBand } from "@/components/sections/blocks";
import { Card, CardBody, CardTitle } from "@/components/ui/card";
import { Stagger } from "@/components/motion/Stagger";
import { insightsByDate } from "@/content/insights";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Writing on AI adoption, cybersecurity, ISO 27001, and digital transformation for organisations in Ghana and West Africa.",
  alternates: { canonical: "/insights" },
};

export default function InsightsPage() {
  return (
    <>
      <Hero
        compact
        eyebrow="Insights"
        headline="Notes on AI, security, and digital transformation"
        subhead="Written from delivery experience in Ghana and West Africa, not rewritten from elsewhere."
      />
      <Section tone="light">
        <Stagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {insightsByDate.map((insight) => (
            <Link key={insight.slug} href={`/insights/${insight.slug}`} className="group block h-full">
              <Card className="flex h-full flex-col">
                <p className="text-small text-gray-500 dark:text-off-white/60">
                  {new Date(insight.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
                  {" · "}{insight.readingMinutes} min read
                </p>
                <CardTitle className="mt-3 text-h3 group-hover:text-green-700 dark:group-hover:text-teal-400">
                  {insight.title}
                </CardTitle>
                <CardBody className="flex-1">{insight.description}</CardBody>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {insight.tags.map((tag) => (
                    <li key={tag} className="rounded-full border border-gray-500/20 px-3 py-1 text-small text-gray-500 dark:border-off-white/15 dark:text-off-white/70">
                      {tag}
                    </li>
                  ))}
                </ul>
              </Card>
            </Link>
          ))}
        </Stagger>
      </Section>
      <CtaBand />
    </>
  );
}
