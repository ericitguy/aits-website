import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Section, SectionHeader } from "@/components/sections/SectionHeader";
import { CtaBand } from "@/components/sections/blocks";
import { Card, CardBody, CardTitle } from "@/components/ui/card";
import { Stagger } from "@/components/motion/Stagger";
import { Engagements } from "@/components/sections/Engagements";
import { courses } from "@/content/courses";
import { engagements, engagementCount } from "@/content/engagements";
import { bookingHref } from "@/content/site";

export const metadata: Metadata = {
  title: "Corporate AI Training",
  description:
    "Corporate AI training in Ghana for executives, managers, HR, finance, and marketing teams — delivered across mining, development, healthcare, education, and government.",
  alternates: { canonical: "/training" },
};

export default function TrainingPage() {
  return (
    <>
      <Hero
        compact
        eyebrow="Corporate training"
        headline="AI training your teams will actually use"
        subhead={`${engagementCount} training and speaking engagements delivered for mining operations, development organisations, hospitals, colleges, regulators, and diplomatic programmes.`}
        primaryCta={{ label: "Plan a training programme", href: bookingHref }}
        secondaryCta={{ label: "Talk to us", href: "/contact" }}
      />

      <Section tone="light">
        <SectionHeader
          eyebrow="Catalogue"
          title="Programmes we deliver"
          description="Every format below corresponds to training that has been delivered in the field, not a curriculum written for a brochure. Sessions run in person across Ghana, virtually, or as a hybrid."
        />
        <Stagger className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <Card key={course.slug} className="flex h-full flex-col">
              <p className="text-small font-semibold uppercase tracking-wider text-green-700 dark:text-teal-400">
                {course.duration} · {course.format.replace("-", " ")}
              </p>
              <CardTitle className="mt-2 text-h3">{course.title}</CardTitle>
              <CardBody className="flex-1">{course.summary}</CardBody>
              <div className="mt-5">
                <p className="text-small font-semibold">For: {course.audience}</p>
                <ul className="mt-3 space-y-1.5">
                  {course.modules.map((module) => (
                    <li
                      key={module}
                      className="text-small text-gray-500 before:mr-2 before:text-green-700 before:content-['—'] dark:text-off-white/70 dark:before:text-teal-400"
                    >
                      {module}
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          ))}
        </Stagger>
      </Section>

      <Section tone="muted">
        <SectionHeader
          eyebrow="Track record"
          title="Every engagement delivered"
          description="The complete record. Where training was delivered through a partner organisation, that partner is named — these organisations engaged the trainer, and several did so through Mobile Web Ghana rather than AITS directly."
        />
        <Engagements items={engagements} />
      </Section>

      <CtaBand
        title="Bring AI capability into your organisation"
        description="Tell us who needs training and what they do. We will propose a format, and say plainly if a shorter session would serve you better than a longer one."
      />
    </>
  );
}
