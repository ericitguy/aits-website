"use client";

import { useState } from "react";
import { Hero } from "@/components/sections/Hero";
import { Section, SectionHeader } from "@/components/sections/SectionHeader";
import { CtaBand, WorkCard } from "@/components/sections/blocks";
import { Card, CardTitle } from "@/components/ui/card";
import { Stagger } from "@/components/motion/Stagger";
import { Reveal } from "@/components/motion/Reveal";
import { liveSites, caseStudies, projectSectors } from "@/content/projects";
import { bookingHref } from "@/content/site";
import { cn } from "@/lib/utils";

export default function WorkPage() {
  const [sector, setSector] = useState<string>("All");

  const filteredLive =
    sector === "All" ? liveSites : liveSites.filter((p) => p.sector === sector);
  const filteredCases =
    sector === "All" ? caseStudies : caseStudies.filter((p) => p.sector === sector);

  return (
    <>
      <Hero
        compact
        eyebrow="Our work"
        headline="Sites we built, and still keep online"
        subhead="AITS maintains more than twenty active websites. These are the ones we can point you at directly, alongside case studies from ongoing support engagements."
        primaryCta={{ label: "Start a project", href: bookingHref }}
      />

      <Section tone="light">
        <SectionHeader eyebrow="Portfolio" title="Live client sites" />

        <Reveal>
          <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter by sector">
            {["All", ...projectSectors].map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setSector(option)}
                aria-pressed={sector === option}
                className={cn(
                  "rounded-full border px-4 py-2 text-small font-semibold transition-colors",
                  sector === option
                    ? "border-green-700 bg-green-700 text-white"
                    : "border-gray-500/25 text-gray-500 hover:border-green-700 hover:text-green-700 dark:border-off-white/20 dark:text-off-white/70",
                )}
              >
                {option}
              </button>
            ))}
          </div>
        </Reveal>

        {filteredLive.length > 0 ? (
          <Stagger className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredLive.map((project) => (
              <WorkCard key={project.slug} project={project} />
            ))}
          </Stagger>
        ) : (
          <p className="mt-12 text-gray-500 dark:text-off-white/70">
            No live sites in this sector yet.
          </p>
        )}
      </Section>

      {filteredCases.length > 0 && (
        <Section tone="muted">
          <SectionHeader
            eyebrow="Case studies"
            title="Engagements in more detail"
            description="These clients have not been named. Outcomes are described qualitatively rather than with performance figures, because we publish measurements only where we actually took them."
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {filteredCases.map((project) => (
              <Reveal key={project.slug}>
                <Card className="h-full bg-white dark:bg-petrol-900">
                  <p className="text-small font-semibold uppercase tracking-wider text-green-700 dark:text-teal-400">
                    {project.sector}
                  </p>
                  <CardTitle className="mt-2 text-h3">{project.title}</CardTitle>

                  {project.challenge && (
                    <div className="mt-5">
                      <p className="font-semibold">The challenge</p>
                      <p className="mt-1 text-gray-500 dark:text-off-white/75">{project.challenge}</p>
                    </div>
                  )}
                  {project.approach && (
                    <div className="mt-4">
                      <p className="font-semibold">What we did</p>
                      <p className="mt-1 text-gray-500 dark:text-off-white/75">{project.approach}</p>
                    </div>
                  )}
                  {project.outcomes.length > 0 && (
                    <div className="mt-4">
                      <p className="font-semibold">Outcomes</p>
                      <ul className="mt-1 space-y-1.5">
                        {project.outcomes.map((outcome) => (
                          <li
                            key={outcome}
                            className="text-gray-500 before:mr-2 before:text-green-700 before:content-['—'] dark:text-off-white/75 dark:before:text-teal-400"
                          >
                            {outcome}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-gray-500/20 px-3 py-1 text-small text-gray-500 dark:border-off-white/15 dark:text-off-white/70"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </Card>
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      <CtaBand title="Have a project in mind?" />
    </>
  );
}
