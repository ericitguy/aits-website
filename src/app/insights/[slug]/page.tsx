import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Hero } from "@/components/sections/Hero";
import { Section } from "@/components/sections/SectionHeader";
import { CtaBand } from "@/components/sections/blocks";
import { insights, getInsight } from "@/content/insights";

export function generateStaticParams() {
  return insights.map((insight) => ({ slug: insight.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const insight = getInsight(slug);
  if (!insight) return {};
  return {
    title: insight.title,
    description: insight.description,
    alternates: { canonical: `/insights/${insight.slug}` },
    openGraph: { type: "article", title: insight.title, description: insight.description, publishedTime: insight.date },
  };
}

export default async function InsightPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const insight = getInsight(slug);
  if (!insight) notFound();

  const published = new Date(insight.date).toLocaleDateString("en-GB", {
    day: "numeric", month: "long", year: "numeric",
  });

  return (
    <>
      <Hero compact eyebrow="Insights" headline={insight.title} subhead={insight.description} />
      <Section tone="light">
        <article className="mx-auto max-w-[68ch]">
          <p className="text-small text-gray-500 dark:text-off-white/60">
            {insight.author} · {published} · {insight.readingMinutes} min read
          </p>

          <div className="mt-10 space-y-6">
            {insight.body.map((block, index) => {
              if (block.type === "h2") {
                return (
                  <h2 key={index} className="pt-4 text-h3 font-bold">
                    {block.text}
                  </h2>
                );
              }
              if (block.type === "list") {
                return (
                  <ul key={index} className="space-y-3">
                    {(block.items ?? []).map((item) => (
                      <li
                        key={item}
                        className="text-lg text-gray-500 before:mr-3 before:text-green-700 before:content-['—'] dark:text-off-white/80 dark:before:text-teal-400"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                );
              }
              return (
                <p key={index} className="text-lg leading-relaxed text-gray-500 dark:text-off-white/80">
                  {block.text}
                </p>
              );
            })}
          </div>
        </article>
      </Section>
      <CtaBand title="Want to talk this through for your organisation?" />
    </>
  );
}
