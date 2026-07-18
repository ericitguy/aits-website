import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { Hero } from "@/components/sections/Hero";
import { Section } from "@/components/sections/SectionHeader";
import { ContactForm } from "@/components/forms/ContactForm";
import { Reveal } from "@/components/motion/Reveal";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Talk to Appiah Information Technology Systems about AI, IT consulting, cybersecurity, or software development. Based in Accra, Ghana.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <Hero
        compact
        eyebrow="Contact"
        headline="Tell us what you are trying to change"
        subhead="A first conversation costs nothing and usually clarifies more than a proposal would. If we are not the right fit for the work, we will tell you."
      />

      <Section tone="light">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <Reveal className="lg:col-span-5" delay={0.1}>
            <h2 className="font-heading text-h3 font-bold">Other ways to reach us</h2>

            <address className="mt-6 space-y-5 not-italic">
              <ContactRow icon={<Mail className="h-5 w-5" aria-hidden="true" />} label="Email">
                <a className="hover:text-green-700 dark:hover:text-teal-400" href={`mailto:${siteConfig.contact.email}`}>
                  {siteConfig.contact.email}
                </a>
              </ContactRow>

              <ContactRow icon={<Phone className="h-5 w-5" aria-hidden="true" />} label="Phone">
                <a
                  className="block hover:text-green-700 dark:hover:text-teal-400"
                  href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
                >
                  {siteConfig.contact.phone}
                </a>
                <a
                  className="block hover:text-green-700 dark:hover:text-teal-400"
                  href={`tel:${siteConfig.contact.phoneAlt.replace(/\s/g, "")}`}
                >
                  {siteConfig.contact.phoneAlt}
                </a>
              </ContactRow>

              <ContactRow icon={<MapPin className="h-5 w-5" aria-hidden="true" />} label="Office">
                {siteConfig.contact.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </ContactRow>
            </address>

            <div className="mt-10 rounded-xl border border-gray-500/15 bg-gray-50 p-6 dark:border-off-white/10 dark:bg-petrol-800">
              <p className="font-semibold">Response times</p>
              <p className="mt-2 text-small text-gray-500 dark:text-off-white/75">
                Enquiries are answered within one working day. For urgent support issues on an
                existing engagement, phone rather than email.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}

function ContactRow({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-4">
      <span className="mt-0.5 text-green-700 dark:text-teal-400">{icon}</span>
      <div>
        <p className="text-small font-semibold uppercase tracking-wider text-gray-500 dark:text-off-white/60">
          {label}
        </p>
        <div className="mt-1 text-gray-500 dark:text-off-white/85">{children}</div>
      </div>
    </div>
  );
}
