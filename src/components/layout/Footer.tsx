import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/content/site";
import { services } from "@/content/services";
import { industries } from "@/content/industries";
import { NewsletterForm } from "@/components/forms/NewsletterForm";

/**
 * Site footer.
 *
 * Deliberately carries no third-party logos — see spec section 1. Client
 * logos require written permission and none has been given.
 */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto bg-petrol-900 text-off-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-heading text-h3 font-extrabold text-white">
              {siteConfig.shortName}
            </p>
            <p className="mt-4 max-w-[46ch] text-small text-off-white/70">
              {siteConfig.description}
            </p>

            <address className="mt-6 space-y-3 text-small not-italic text-off-white/70">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-center gap-3 transition-colors hover:text-teal-400"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                {siteConfig.contact.email}
              </a>
              <a
                href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-3 transition-colors hover:text-teal-400"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                {siteConfig.contact.phone}
              </a>
              <span className="flex items-start gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {siteConfig.contact.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </span>
            </address>

            <div className="mt-6 flex gap-3">
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-off-white/20 transition-colors hover:border-teal-400 hover:text-teal-400"
                aria-label="AITS on LinkedIn"
              >
                <LinkedInIcon />
              </a>
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-off-white/20 transition-colors hover:border-teal-400 hover:text-teal-400"
                aria-label="AITS on Facebook"
              >
                <FacebookIcon />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <FooterHeading>Services</FooterHeading>
            <ul className="mt-4 space-y-2.5">
              {services.map((service) => (
                <li key={service.slug}>
                  <FooterLink href={`/services/${service.slug}`}>{service.title}</FooterLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <FooterHeading>Industries</FooterHeading>
            <ul className="mt-4 space-y-2.5">
              {industries.slice(0, 8).map((industry) => (
                <li key={industry.slug}>
                  <FooterLink href={`/industries/${industry.slug}`}>{industry.name}</FooterLink>
                </li>
              ))}
              <li>
                <FooterLink href="/industries">All industries</FooterLink>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <FooterHeading>Resources</FooterHeading>
            <ul className="mt-4 space-y-2.5">
              <li>
                <FooterLink href="/training">Corporate Training</FooterLink>
              </li>
              <li>
                <FooterLink href="/work">Our Work</FooterLink>
              </li>
              <li>
                <FooterLink href="/insights">Insights</FooterLink>
              </li>
              <li>
                <FooterLink href="/about">About AITS</FooterLink>
              </li>
              <li>
                <FooterLink href="/contact">Contact</FooterLink>
              </li>
            </ul>

            <div className="mt-8">
              <FooterHeading>Newsletter</FooterHeading>
              <p className="mt-3 max-w-[42ch] text-small text-off-white/70">
                Occasional notes on AI, cybersecurity, and digital transformation in West Africa.
              </p>
              <NewsletterForm />
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-off-white/10 pt-8 text-small text-off-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <FooterLink href="/privacy">Privacy Policy</FooterLink>
            <FooterLink href="/terms">Terms of Use</FooterLink>
          </div>
        </div>
      </div>
    </footer>
  );
}

/** Inlined rather than pulling in a package: lucide dropped brand icons. */
function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4 w-4"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13Zm1.78 13.02H3.55V9h3.57v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4 w-4"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.09 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.7 4.53-4.7 1.31 0 2.68.24 2.68.24v2.96h-1.51c-1.49 0-1.96.93-1.96 1.89v2.27h3.33l-.53 3.49h-2.8V24C19.61 23.09 24 18.1 24 12.07Z" />
    </svg>
  );
}

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-heading text-small font-bold uppercase tracking-wider text-white">
      {children}
    </p>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="text-small text-off-white/70 transition-colors hover:text-teal-400"
    >
      {children}
    </Link>
  );
}
