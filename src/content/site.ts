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
    // TODO(eric): confirm this mailbox exists and receives before launch.
    email: "info@aitsapp.com",
    phone: "+233 20 364 0453",
    phoneAlt: "+233 54 774 7833",
    address: "Presidential Floor (9th Floor), Mövenpick Ambassador Hotel, Accra, Ghana",
    addressLines: [
      "Presidential Floor (9th Floor)",
      "Mövenpick Ambassador Hotel",
      "Accra, Ghana",
    ],
  },
  social: {
    /** Company page. */
    linkedin: "https://www.linkedin.com/company/appiah-information-technology-systems/",
    facebook: "https://www.facebook.com/appiahinfotech",
    /** Eric Appiah's personal profile, used on the About page. */
    founderLinkedin: "https://www.linkedin.com/in/ericappiah2007/",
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
    { label: "Gallery", href: "/gallery" },
    { label: "About", href: "/about" },
    { label: "Insights", href: "/insights" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

/** Resolves the booking destination, falling back to the contact page. */
export const bookingHref: string = siteConfig.calendlyUrl || "/contact";
