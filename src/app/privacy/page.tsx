import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Section } from "@/components/sections/SectionHeader";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Appiah Information Technology Systems collects, uses, and protects personal data.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <Hero compact headline="Privacy Policy" subhead="How we handle personal data collected through this website." />
      <Section tone="light">
        <div className="max-w-[68ch] space-y-6 text-gray-500 dark:text-off-white/80">
          <p className="rounded-lg border border-green-700/30 bg-green-700/5 p-4 text-small dark:border-teal-400/30 dark:bg-teal-400/5">
            <strong>Draft pending legal review.</strong> This policy was prepared as a starting
            point and should be reviewed by a qualified person before launch.
          </p>

          <h2 className="text-h3 font-bold text-charcoal dark:text-white">Who we are</h2>
          <p>
            {siteConfig.name} (&ldquo;AITS&rdquo;) is a technology consulting business registered in
            Ghana, operating from {siteConfig.contact.address}. We are the data controller for
            personal data collected through this website.
          </p>

          <h2 className="text-h3 font-bold text-charcoal dark:text-white">What we collect</h2>
          <p>
            When you submit our contact form we collect your name, email address, organisation
            (where given), the service you selected, and the content of your message. We do not
            collect payment details, government identifiers, or special category data through this
            site.
          </p>

          <h2 className="text-h3 font-bold text-charcoal dark:text-white">Why we collect it</h2>
          <p>
            Solely to respond to your enquiry and, where a working relationship follows, to
            correspond with you about it. We do not sell personal data, and we do not add enquirers
            to marketing lists without a separate, explicit signup.
          </p>

          <h2 className="text-h3 font-bold text-charcoal dark:text-white">How long we keep it</h2>
          <p>
            Enquiry correspondence is retained for up to twenty-four months, after which it is
            deleted unless it forms part of an ongoing client relationship or we are required to
            retain it for legal or accounting purposes.
          </p>

          <h2 className="text-h3 font-bold text-charcoal dark:text-white">Your rights</h2>
          <p>
            Under Ghana&rsquo;s Data Protection Act 2012 (Act 843) you may request access to the
            personal data we hold about you, ask us to correct it, or ask us to delete it. Write to{" "}
            <a className="underline" href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>{" "}
            and we will respond within the statutory period. You may also complain to the Data
            Protection Commission of Ghana.
          </p>

          <h2 className="text-h3 font-bold text-charcoal dark:text-white">Cookies and analytics</h2>
          <p>
            This website sets no advertising or tracking cookies. Your colour theme preference is
            stored locally in your browser and is never transmitted to us.
          </p>

          <h2 className="text-h3 font-bold text-charcoal dark:text-white">Processors</h2>
          <p>
            Contact form messages are delivered through an email service provider acting on our
            instructions. Website hosting is provided by our infrastructure partner. Both process
            data only to provide those services.
          </p>

          <h2 className="text-h3 font-bold text-charcoal dark:text-white">Contact</h2>
          <p>
            Questions about this policy: <a className="underline" href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>{" "}
            or {siteConfig.contact.phone}.
          </p>
        </div>
      </Section>
    </>
  );
}
