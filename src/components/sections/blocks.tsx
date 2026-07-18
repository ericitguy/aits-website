import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Card, CardBody, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger } from "@/components/motion/Stagger";
import { Counter } from "@/components/motion/Counter";
import { SectionHeader, Section } from "./SectionHeader";
import { services } from "@/content/services";
import { industries } from "@/content/industries";
import { awards, headlineAiCredentials } from "@/content/credentials";
import { engagementCount } from "@/content/engagements";
import { liveSites, caseStudies } from "@/content/projects";
import { bookingHref } from "@/content/site";
import type { Project } from "@/content/schema";

/**
 * Verified statistics only.
 *
 * Every figure here traces to the record: engagement count is computed
 * from the engagements list, twenty-plus sites is documented, practice
 * began in 2016, and there are three awards. Nothing is estimated.
 */
export function CredibilityStrip() {
  const yearsOfPractice = new Date().getFullYear() - 2016;

  const stats = [
    { value: engagementCount, suffix: "+", label: "Training & speaking engagements" },
    { value: 20, suffix: "+", label: "Websites maintained" },
    { value: yearsOfPractice, suffix: "+", label: "Years in IT & web practice" },
    { value: awards.length, suffix: "", label: "National & international awards" },
  ];

  return (
    <section className="border-y border-gray-500/10 bg-gray-50 py-14 dark:border-off-white/10 dark:bg-petrol-800">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label}>
            <p className="font-heading text-h2 font-extrabold text-green-700 dark:text-teal-400">
              <Counter to={stat.value} suffix={stat.suffix} />
            </p>
            <p className="mt-1 text-small text-gray-500 dark:text-off-white/70">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ServiceGrid({ heading = true }: { heading?: boolean }) {
  return (
    <Section tone="light">
      {heading && (
        <SectionHeader
          eyebrow="What we do"
          title="Eight service lines, one accountable partner"
          description="From AI strategy and corporate training through to the hosting that keeps your site online — delivered by people who will tell you when you do not need the project."
        />
      )}
      <Stagger className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {services.map((service) => (
          <Link key={service.slug} href={`/services/${service.slug}`} className="group block h-full">
            <Card className="flex h-full flex-col">
              <CardTitle className="text-h3 group-hover:text-green-700 dark:group-hover:text-teal-400">
                {service.title}
              </CardTitle>
              <CardBody className="flex-1">{service.summary}</CardBody>
              <span className="mt-5 inline-flex items-center gap-1.5 text-small font-semibold text-green-700 dark:text-teal-400">
                Learn more
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Card>
          </Link>
        ))}
      </Stagger>
    </Section>
  );
}

export function IndustryGrid() {
  return (
    <Section tone="muted">
      <SectionHeader
        eyebrow="Industries"
        title="Sector knowledge, not generic advice"
        description="Thirteen sectors, each with its own regulatory reality and its own operational problems. We write about the ones we understand."
      />
      <Stagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {industries.map((industry) => (
          <Link key={industry.slug} href={`/industries/${industry.slug}`} className="group block h-full">
            <Card className="flex h-full flex-col bg-white dark:bg-petrol-900">
              <p className="font-heading text-lg font-bold group-hover:text-green-700 dark:group-hover:text-teal-400">
                {industry.name}
              </p>
              <p className="mt-2 flex-1 text-small text-gray-500 dark:text-off-white/70">
                {industry.summary}
              </p>
            </Card>
          </Link>
        ))}
      </Stagger>
    </Section>
  );
}

export function FounderIntro() {
  return (
    <Section tone="light">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <Image
            src="/eric-appiah.png"
            alt="Eric Appiah, Director of Appiah Information Technology Systems"
            width={800}
            height={800}
            className="w-full rounded-2xl object-cover"
            sizes="(max-width: 1024px) 100vw, 40vw"
          />
        </Reveal>

        <div className="lg:col-span-7">
          <SectionHeader
            eyebrow="Led by"
            title="Eric Appiah"
            description="AITS is led by an award-winning technology and sustainability professional with close to a decade of practice in IT consulting, web development, and cybersecurity."
          />
          <Reveal delay={0.1}>
            <ul className="mt-8 space-y-3">
              {[
                ...headlineAiCredentials.map((c) => `${c.title} — ${c.issuer}`),
                "Prompt Engineering and Programming with OpenAI — Columbia University",
                "MSc Cybersecurity and Digital Forensics; MSc Environmental Sustainability",
                "Accredited Cybersecurity Professional — Ghana Cybersecurity Authority",
                "Tech Personality of the Year Ghana 2023 — Ghana Youth Awards",
                `${engagementCount} training and speaking engagements delivered`,
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-green-700 dark:text-teal-400" aria-hidden="true" />
                  <span className="text-gray-500 dark:text-off-white/80">{item}</span>
                </li>
              ))}
            </ul>
            <Button asChild variant="ghost" className="mt-8">
              <Link href="/about">More about AITS</Link>
            </Button>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

const AI_CAPABILITIES = [
  { title: "AI Agents", body: "Assistants that carry out multi-step work against your own systems and documents." },
  { title: "Chatbots", body: "Customer and internal chat with a clear handover to a human when it matters." },
  { title: "Workflow Automation", body: "Routing, approvals, and handoffs that stop depending on someone remembering." },
  { title: "Voice AI", body: "Voice interfaces and call handling for customers who phone rather than type." },
  { title: "Knowledge Assistants", body: "Answers drawn from your policies and records, not from the open internet." },
  { title: "Document Intelligence", body: "Structured data pulled out of invoices, forms, reports, and scans." },
  { title: "Predictive Analytics", body: "Forecasting where you have enough history to support it — and honesty where you do not." },
];

export function AiShowcase() {
  return (
    <Section tone="dark">
      <SectionHeader
        eyebrow="AI solutions"
        title="Applied AI, built around your process"
        description="The value is rarely in the model. It is in knowing which part of your operation is worth automating, and being told plainly when the answer is none of it."
        onDark
      />
      <Stagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {AI_CAPABILITIES.map((item) => (
          <div
            key={item.title}
            className="h-full rounded-xl border border-off-white/10 bg-petrol-800/60 p-6 transition-colors hover:border-teal-400/40"
          >
            <p className="font-heading text-lg font-bold text-white">{item.title}</p>
            <p className="mt-2 text-small text-off-white/70">{item.body}</p>
          </div>
        ))}
      </Stagger>
    </Section>
  );
}

export function WorkCard({ project }: { project: Project }) {
  const isLive = project.kind === "live-site" && project.url;

  const inner = (
    <Card className="flex h-full flex-col">
      <p className="text-small font-semibold uppercase tracking-wider text-green-700 dark:text-teal-400">
        {project.sector}
      </p>
      <CardTitle className="mt-2 text-h3">{project.title}</CardTitle>
      <CardBody className="flex-1">{project.summary}</CardBody>
      {project.technologies.length > 0 && (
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
      )}
      {isLive && (
        <span className="mt-5 inline-flex items-center gap-1.5 text-small font-semibold text-green-700 dark:text-teal-400">
          Visit site
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </span>
      )}
    </Card>
  );

  if (isLive) {
    return (
      <a href={project.url ?? "#"} target="_blank" rel="noopener noreferrer" className="group block h-full">
        {inner}
      </a>
    );
  }

  return <div className="h-full">{inner}</div>;
}

export function WorkPreview() {
  const featured = [...liveSites.slice(0, 3), ...caseStudies.slice(0, 1)];

  return (
    <Section tone="muted">
      <SectionHeader
        eyebrow="Our work"
        title="Sites we built, and still keep online"
        description="Delivery is the easy half. These are sites AITS designed, built, and continues to host and maintain."
      />
      <Stagger className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {featured.map((project) => (
          <WorkCard key={project.slug} project={project} />
        ))}
      </Stagger>
      <Reveal delay={0.15}>
        <Button asChild variant="ghost" className="mt-10">
          <Link href="/work">See all our work</Link>
        </Button>
      </Reveal>
    </Section>
  );
}

const PROCESS_STEPS = [
  { title: "Discovery", body: "Understanding the business problem before discussing any technology." },
  { title: "Consultation", body: "Options, trade-offs, and an honest view of what is worth doing." },
  { title: "Strategy", body: "A sequenced plan that does not try to change everything at once." },
  { title: "Design", body: "Interfaces and architecture shaped around how your people actually work." },
  { title: "Development", body: "Built in visible increments, so you see progress rather than a reveal." },
  { title: "Testing", body: "Functional, security, performance, and accessibility checks before launch." },
  { title: "Deployment", body: "Careful release, with rollback planned rather than improvised." },
  { title: "Support", body: "Monitoring, patching, and a contact who answers after go-live." },
];

export function Process() {
  return (
    <Section tone="light">
      <SectionHeader
        eyebrow="How we work"
        title="Eight steps, no surprises"
        description="The same sequence whether the engagement is a training programme or an enterprise build."
      />
      <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {PROCESS_STEPS.map((step, index) => (
          <div key={step.title} className="border-t-2 border-green-700/25 pt-5 dark:border-teal-400/30">
            <p className="font-heading text-small font-bold text-green-700 dark:text-teal-400">
              {String(index + 1).padStart(2, "0")}
            </p>
            <p className="mt-2 font-heading text-lg font-bold">{step.title}</p>
            <p className="mt-2 text-small text-gray-500 dark:text-off-white/70">{step.body}</p>
          </div>
        ))}
      </Stagger>
    </Section>
  );
}

const WHY_AITS = [
  { title: "Experienced professionals", body: "Close to a decade of hands-on IT consulting, development, and security practice." },
  { title: "Genuine AI expertise", body: "Not a rebrand. Formal AI credentials and a long record of delivered training." },
  { title: "Enterprise-ready", body: "ISO 27001, ISO 9001, and ISO 20000 grounding applied to how work is run." },
  { title: "End-to-end delivery", body: "Strategy, build, security, and the hosting that keeps it running afterwards." },
  { title: "Responsive turnaround", body: "A small senior team means your enquiry reaches someone who can decide." },
  { title: "Security first", body: "Led by an MSc in Cybersecurity and Digital Forensics, not an afterthought." },
  { title: "Local context", body: "Built for Ghanaian connectivity, devices, payment methods, and regulation." },
  { title: "Ongoing support", body: "Twenty-plus sites under continuous maintenance, not handed over and forgotten." },
];

export function WhyAits() {
  return (
    <Section tone="muted">
      <SectionHeader
        eyebrow="Why AITS"
        title="Why organisations choose us"
        align="center"
      />
      <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {WHY_AITS.map((item) => (
          <div key={item.title}>
            <p className="font-heading text-lg font-bold">{item.title}</p>
            <p className="mt-2 text-small text-gray-500 dark:text-off-white/70">{item.body}</p>
          </div>
        ))}
      </Stagger>
    </Section>
  );
}

export function CtaBand({
  title = "Let us talk about what you are trying to change",
  description = "A first conversation costs nothing and usually clarifies more than a proposal would. If we are not the right fit, we will say so.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-petrol-900 py-24 lg:py-32">
      {/* Signature gradient — use 2 of 4 sitewide. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(120deg,#0E8A3E40,transparent_55%,#0F4C6380)]"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-6 text-center">
        <Reveal>
          <h2 className="mx-auto max-w-[22ch] text-h2 font-extrabold text-white">{title}</h2>
          <p className="mx-auto mt-5 max-w-[58ch] text-lg text-off-white/80">{description}</p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Button asChild size="lg">
              <Link href={bookingHref}>Book a Free Consultation</Link>
            </Button>
            <Button asChild size="lg" variant="onDark">
              <Link href="/contact">Request a Proposal</Link>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
