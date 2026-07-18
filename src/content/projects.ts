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

/*
 * TODO(eric): add live site entries once public URLs are supplied.
 * These render as a screenshot-and-link grid on /work. Shape:
 *
 * {
 *   slug: "client-site-name",
 *   title: "Client Site Name",
 *   kind: "live-site",
 *   sector: "Education",
 *   summary: "One line on what the site does.",
 *   url: "https://example.com",
 *   clientNamed: true,
 *   challenge: null,
 *   approach: null,
 *   outcomes: [],
 *   technologies: ["WordPress"],
 * }
 */

export const liveSites: Project[] = projects.filter((p) => p.kind === "live-site");
export const caseStudies: Project[] = projects.filter((p) => p.kind === "case-study");

/** Distinct sectors present in the portfolio, for the /work filter. */
export const projectSectors: string[] = Array.from(
  new Set(projects.map((p) => p.sector)),
).sort();
