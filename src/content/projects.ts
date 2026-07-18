import type { Project } from "./schema";

/**
 * Portfolio.
 *
 * Two constraints from spec section 1 apply here:
 *  - No client is named without permission.
 *  - No metric appears unless it was actually measured. Outcomes for
 *    unnamed clients are qualitative, and tests/content.test.ts rejects
 *    percentage claims on them.
 *
 * The live-site grid is empty pending public URLs from Eric — see the
 * TODO below for the exact shape to add.
 */
export const projects: Project[] = [
  {
    slug: "multi-site-hosting-consolidation",
    title: "Hosting and maintenance for a portfolio of business websites",
    kind: "case-study",
    sector: "Multiple sectors",
    summary:
      "Ongoing management of more than twenty active websites, covering hosting, security, updates, and uptime.",
    url: null,
    clientNamed: false,
    challenge:
      "Sites spread across inconsistent hosting arrangements, with no routine patching, no reliable backup position, and no single point of accountability when something broke. Problems typically surfaced when a client noticed their site was down.",
    approach:
      "Consolidated hosting onto managed cloud VPS infrastructure with cPanel administration. Established a regular update and backup routine, configured SSL and DNS consistently across the portfolio, and set up performance monitoring so degradation is noticed before a client reports it.",
    outcomes: [
      "Consistent patching and backup routine applied across the whole portfolio.",
      "A single accountable point of contact for hosting and site issues.",
      "SSL and DNS configured uniformly rather than site by site.",
      "Performance degradation detected through monitoring rather than through client complaints.",
    ],
    technologies: ["Managed VPS", "cPanel", "WordPress", "SSL/TLS", "DNS", "Uptime monitoring"],
  },
  {
    slug: "microsoft-365-estate-management",
    title: "Microsoft 365 estate management for a telecommunications business",
    kind: "case-study",
    sector: "Telecommunications",
    summary:
      "Configuration, security hardening, and ongoing administration of a Microsoft 365 environment supporting daily business communication.",
    url: null,
    clientNamed: false,
    challenge:
      "Email infrastructure central to daily operations, with recurring delivery failures, inconsistent spam filtering, and no backup position for mailbox data. Staff had received no guidance on the collaboration tools they were licensed for.",
    approach:
      "Took over administration of Exchange Online, SharePoint Online, and Teams. Applied security configuration against phishing, malware, and unauthorised access; deployed backup and recovery for Microsoft 365 data; rationalised licence allocation against actual usage; and ran training sessions so staff could use the collaboration tools they already had.",
    outcomes: [
      "Email delivery issues diagnosed and resolved rather than worked around.",
      "Backup and recovery in place for mailbox and collaboration data.",
      "Licence allocation matched to actual usage rather than accumulated by default.",
      "Staff trained on the collaboration tools already available to them.",
    ],
    technologies: [
      "Microsoft 365",
      "Exchange Online",
      "SharePoint Online",
      "Microsoft Teams",
      "Backup and recovery",
    ],
  },
];

/**
 * Live sites, supplied by Eric on 2026-07-18 and each verified as
 * returning HTTP 200.
 *
 * Summaries describe the work AITS did rather than characterising the
 * client's business, which keeps every statement to something we can
 * stand behind without the client having reviewed the copy.
 */
export const liveSites: Project[] = [
  {
    slug: "skyboom-ghana",
    title: "Skyboom Ghana Limited",
    kind: "live-site",
    sector: "Telecommunications",
    summary:
      "Corporate website for a Ghanaian-owned telecom infrastructure company, with ongoing hosting and maintenance.",
    url: "https://www.skyboomgh.com",
    clientNamed: true,
    challenge: null,
    approach: null,
    outcomes: [],
    technologies: ["WordPress", "Managed VPS", "SSL/TLS"],
  },
  {
    slug: "adisadel-digital-museum",
    title: "Adisco Digital Museum",
    kind: "live-site",
    sector: "Education and Heritage",
    summary:
      "A digital museum and archive platform for an alumni community, covering design, build, hosting, and maintenance.",
    url: "http://adisadelmuseum.com",
    clientNamed: true,
    technologies: ["WordPress", "Managed hosting"],
    challenge: null,
    approach: null,
    outcomes: [],
  },
  {
    slug: "grapa-company",
    title: "Grapa Company Ltd",
    kind: "live-site",
    sector: "Construction and Real Estate",
    summary:
      "Corporate website for a general supply, construction, and real estate business, with ongoing site maintenance.",
    url: "https://grapagh.com",
    clientNamed: true,
    technologies: ["WordPress", "Managed hosting", "SSL/TLS"],
    challenge: null,
    approach: null,
    outcomes: [],
  },
  {
    slug: "eriniksemit",
    title: "ErinikSemit",
    kind: "live-site",
    sector: "Retail and Equipment",
    summary:
      "Product and e-commerce website for a currency-handling equipment supplier, including hosting and maintenance.",
    url: "https://eriniksemit.com",
    clientNamed: true,
    technologies: ["WordPress", "WooCommerce", "Managed hosting"],
    challenge: null,
    approach: null,
    outcomes: [],
  },
  {
    slug: "alios-company",
    title: "Alios Company",
    kind: "live-site",
    // TODO(eric): confirm this client's sector and I will refine the copy.
    sector: "Corporate",
    summary:
      "Corporate website design, build, hosting, and ongoing maintenance for a Ghanaian business.",
    url: "https://alioscompany.com",
    clientNamed: true,
    technologies: ["WordPress", "Managed hosting"],
    challenge: null,
    approach: null,
    outcomes: [],
  },
  {
    slug: "biorythm",
    title: "Biorythm",
    kind: "live-site",
    // TODO(eric): confirm this client's sector and I will refine the copy.
    sector: "Corporate",
    summary:
      "Corporate website design, build, hosting, and ongoing maintenance for a Ghanaian business.",
    url: "https://biorythm28.com",
    clientNamed: true,
    technologies: ["WordPress", "Managed hosting"],
    challenge: null,
    approach: null,
    outcomes: [],
  },
];
export const caseStudies: Project[] = projects.filter((p) => p.kind === "case-study");

/** Everything shown on /work, live sites first. */
export const allWork: Project[] = [...liveSites, ...caseStudies];

/** Distinct sectors present in the portfolio, for the /work filter. */
export const projectSectors: string[] = Array.from(
  new Set(allWork.map((p) => p.sector)),
).sort();
