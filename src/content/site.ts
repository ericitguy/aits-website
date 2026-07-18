/**
 * Single source of truth for site-wide configuration.
 *
 * Contact details, navigation, and integration URLs live here so that
 * changing a phone number touches one file rather than fourteen.
 */
export const siteConfig = {
  name: "Appiah Information Technology Systems",
  shortName: "AITS",
  domain: "aitsapp.com",
  url: "https://aitsapp.com",
  description:
    "AI, digital transformation, IT consulting, cybersecurity and software development for organisations in Ghana and across West Africa.",
  founder: {
    name: "Eric Appiah",
    role: "Director",
    location: "Accra, Ghana",
  },
  contact: {
    // TODO(eric): replace with the aitsapp.com mailbox once it exists.
    // A Gmail address must not ship on an enterprise-facing site — see
    // docs/superpowers/specs/2026-07-18-aits-website-design.md section 6.
    email: "eric@aitsapp.com",
    phone: "+233 20 364 0453",
    phoneAlt: "+233 54 774 7833",
    address: "House 216, GA East, Accra, Ghana",
  },
  social: {
    linkedin: "https://www.linkedin.com/in/ericappiah2007/",
  },
  /**
   * Empty string disables the scheduler. When empty, every "Book a
   * Consultation" call to action routes to /contact instead — a booking
   * button that points at nothing is worse than no button.
   */
  calendlyUrl: "",
  nav: [
    { label: "Services", href: "/services" },
    { label: "Industries", href: "/industries" },
    { label: "Training", href: "/training" },
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Insights", href: "/insights" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

/** Resolves the booking destination, falling back to the contact page. */
export const bookingHref: string = siteConfig.calendlyUrl || "/contact";
