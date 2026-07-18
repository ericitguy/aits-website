import type { Credential } from "./schema";

/**
 * Verified qualifications and awards. Transcribed from CV — every entry
 * here is documented and citable. Nothing on this list is inferred.
 */
export const credentials: Credential[] = [
  // Degrees and formal education
  {
    /**
     * Recorded as "Harvard Online" on the CV. Written as "Harvard
     * University (Harvard Online)" so the institution is named accurately
     * without implying a university degree programme.
     */
    kind: "degree",
    title: "Data Science and AI Principles",
    issuer: "Harvard University (Harvard Online)",
    year: 2026,
  },
  {
    kind: "degree",
    title: "MSc Cybersecurity and Digital Forensics",
    issuer: "University of Ghana (Wisconsin International University College)",
    year: 2025,
  },
  {
    kind: "degree",
    title: "MSc Environmental Sustainability and Management",
    issuer: "University of Ghana (Wisconsin International University College)",
    year: 2024,
  },
  {
    kind: "degree",
    title: "Executive Certificate in Business Administration",
    issuer: "Accra Business School",
    year: 2023,
  },
  {
    kind: "degree",
    title: "BSc Computer Science",
    issuer: "Ghana Institute of Management and Public Administration",
    year: 2022,
  },

  // AI and data
  {
    kind: "certification",
    title: "Prompt Engineering and Programming with OpenAI",
    issuer: "Columbia University",
    year: 2026,
  },
  {
    kind: "certification",
    title: "West African Regional AI Training",
    issuer: "US Embassy Ghana and Google Research",
    year: 2026,
  },
  {
    kind: "certification",
    title: "Certified in AI Security and Governance",
    issuer: "Securiti",
    year: 2026,
  },
  {
    kind: "certification",
    title: "Masterclass on Artificial Intelligence",
    issuer: "ITC — International Labour Organization",
    year: 2025,
  },

  // Security
  {
    kind: "certification",
    title: "Accredited Cybersecurity Professional",
    issuer: "Ghana Cybersecurity Authority",
    year: 2026,
  },
  {
    kind: "certification",
    title: "Certified Cybersecurity Educator Professional",
    issuer: "Certified Cybersecurity Educator Programme",
    year: 2026,
  },
  {
    kind: "certification",
    title: "Certified Network Security Specialist (CNSS)",
    issuer: "International CyberSecurity Institute, UK",
    year: 2020,
  },
  {
    kind: "certification",
    title: "Information Security Awareness",
    issuer: "Fortinet",
    year: 2022,
  },

  // Standards and service management
  {
    kind: "certification",
    title: "ISO/IEC 27001 Information Security Associate",
    issuer: "Skill Front",
    year: 2022,
  },
  {
    kind: "certification",
    title: "ISO 9001 Quality Management Systems Associate",
    issuer: "Skill Front",
    year: 2023,
  },
  {
    kind: "certification",
    title: "ISO/IEC 20000 IT Service Management Associate",
    issuer: "Skill Front",
    year: 2023,
  },

  // Sustainability and ESG
  {
    kind: "certification",
    title: "Professional Diploma in ESG Strategy",
    issuer: "The ESG Institute, UK",
    year: 2025,
  },
  {
    kind: "certification",
    title: "Managing Environmental and Social Performance",
    issuer: "The World Bank Group",
    year: 2024,
  },
  {
    kind: "certification",
    title: "Environmental, Social and Governance (ESG)",
    issuer: "Corporate Finance Institute",
    year: 2024,
  },

  // Business and marketing
  {
    kind: "certification",
    title: "Entrepreneurship in Emerging Economies",
    issuer: "Harvard Business School",
    year: 2020,
  },
  {
    kind: "certification",
    title: "Managing the Company of the Future",
    issuer: "University of London",
    year: 2020,
  },
  {
    kind: "certification",
    title: "The Strategy of Content Marketing",
    issuer: "University of California, Davis",
    year: 2020,
  },
  {
    kind: "certification",
    title: "The Fundamentals of Digital Marketing",
    issuer: "Google",
    year: 2020,
  },

  // Awards
  {
    kind: "award",
    title: "Global Sustainability Champion Award",
    issuer: "Global Ambassadors of Sustainability",
    year: 2025,
  },
  {
    kind: "award",
    title: "Global Sustainability Champion Award",
    issuer: "Global Ambassadors of Sustainability",
    year: 2024,
  },
  {
    kind: "award",
    title: "Tech Personality of the Year Ghana",
    issuer: "Ghana Youth Awards",
    year: 2023,
  },
];

/**
 * The AI credentials Eric leads with, in the order he wants them shown.
 * Used by the founder sections on the homepage and About page.
 */
export const headlineAiCredentials: Credential[] = [
  "Data Science and AI Principles",
  "Certified in AI Security and Governance",
  "Masterclass on Artificial Intelligence",
  "West African Regional AI Training",
]
  .map((title) => credentials.find((c) => c.title === title))
  .filter((c): c is Credential => c !== undefined);

/**
 * Roles held outside AITS. These are memberships and volunteer positions,
 * not client relationships — see spec section 1.
 */
export const affiliations = [
  {
    role: "Volunteer Trainer",
    organisation: "US Embassy Ghana American Spaces (American Corner)",
    since: "2024",
  },
  {
    role: "Member",
    organisation: "International Panel of Sustainability Experts",
    since: null,
  },
  {
    role: "Country Head, Ghana",
    organisation: "The ESG Institute, United Kingdom",
    since: "2025",
  },
  {
    role: "Lead Instructor, Digital Marketing",
    organisation: "GENERATION — Mobile Web Ghana",
    since: "2025",
  },
] as const;

export const awards: Credential[] = credentials.filter((c) => c.kind === "award");
export const degrees: Credential[] = credentials.filter((c) => c.kind === "degree");
export const certifications: Credential[] = credentials.filter(
  (c) => c.kind === "certification",
);
