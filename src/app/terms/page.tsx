import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Section } from "@/components/sections/SectionHeader";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms governing use of the Appiah Information Technology Systems website.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <Hero compact headline="Terms of Use" subhead="The terms on which this website is made available." />
      <Section tone="light">
        <div className="max-w-[68ch] space-y-6 text-gray-500 dark:text-off-white/80">
          <p className="rounded-lg border border-green-700/30 bg-green-700/5 p-4 text-small dark:border-teal-400/30 dark:bg-teal-400/5">
            <strong>Draft pending legal review.</strong> These terms were prepared as a starting
            point and should be reviewed by a qualified person before launch.
          </p>

          <h2 className="text-h3 font-bold text-charcoal dark:text-white">Acceptance</h2>
          <p>
            By using this website you accept these terms. If you do not accept them, please do not
            use the site.
          </p>

          <h2 className="text-h3 font-bold text-charcoal dark:text-white">Information on this site</h2>
          <p>
            Content here is provided for general information about our services. It does not
            constitute professional advice, and no client relationship arises from reading it or
            from submitting an enquiry. Advice is given only under an agreed engagement.
          </p>

          <h2 className="text-h3 font-bold text-charcoal dark:text-white">Intellectual property</h2>
          <p>
            The content, design, and code of this website belong to {siteConfig.name} unless stated
            otherwise. Third-party names mentioned on this site remain the property of their
            respective owners, and their appearance does not imply endorsement.
          </p>

          <h2 className="text-h3 font-bold text-charcoal dark:text-white">Links to other sites</h2>
          <p>
            Where we link to client or third-party websites, we do not control that content and
            accept no responsibility for it.
          </p>

          <h2 className="text-h3 font-bold text-charcoal dark:text-white">Availability</h2>
          <p>
            We aim to keep this site available and accurate but do not guarantee uninterrupted
            access, and we may change content at any time without notice.
          </p>

          <h2 className="text-h3 font-bold text-charcoal dark:text-white">Governing law</h2>
          <p>These terms are governed by the laws of the Republic of Ghana.</p>

          <h2 className="text-h3 font-bold text-charcoal dark:text-white">Contact</h2>
          <p>
            Questions: <a className="underline" href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>.
          </p>
        </div>
      </Section>
    </>
  );
}
