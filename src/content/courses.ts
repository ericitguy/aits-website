import type { Course } from "./schema";

/**
 * Training catalogue. Every format here corresponds to training Eric
 * Appiah has actually delivered — see engagements.ts for the record.
 */
export const courses: Course[] = [
  {
    slug: "executive-ai",
    title: "Executive AI",
    audience: "Boards, executives, and senior leadership",
    format: "hybrid",
    duration: "3 to 5 days",
    summary:
      "A briefing for leadership on where AI creates value, where it does not, and what a board should be asking before approving AI investment.",
    modules: [
      "What AI can and cannot do, without the vendor framing",
      "Identifying genuine opportunities in your own operations",
      "Governance, risk, and the questions a board should ask",
      "Building an organisational position on acceptable use",
    ],
  },
  {
    slug: "ai-for-managers",
    title: "AI Masterclass for Managers",
    audience: "Middle management and team leads",
    format: "hybrid",
    duration: "3 to 5 days",
    summary:
      "Hands-on training for managers who need to apply AI in their own function and guide their teams in using it responsibly.",
    modules: [
      "Practical AI tools for planning, analysis, and reporting",
      "Getting reliable output: prompting technique and verification",
      "Identifying automatable work in your own team",
      "Setting expectations and boundaries for your team's use",
    ],
  },
  {
    slug: "prompt-engineering",
    title: "Prompt Engineering",
    audience: "Professionals using AI tools in daily work",
    format: "hybrid",
    duration: "3 to 5 days",
    summary:
      "Practical instruction in getting reliable, repeatable results from AI tools, including where output must be checked and why.",
    modules: [
      "How these models actually behave, and what follows from that",
      "Structuring prompts for consistent, repeatable results",
      "Working with your own documents and data as context",
      "Recognising and catching plausible-sounding errors",
    ],
  },
  {
    slug: "ai-for-hr",
    title: "AI for Human Resources",
    audience: "HR teams and people managers",
    format: "hybrid",
    duration: "3 to 5 days",
    summary:
      "AI applied to recruitment, onboarding, policy, and employee communication, with attention to fairness and personal data obligations.",
    modules: [
      "Drafting, screening, and communication with AI assistance",
      "Fairness and bias risks in recruitment applications",
      "Handling employee personal data under Act 843",
      "Building HR policy on employee AI use",
    ],
  },
  {
    slug: "ai-for-finance",
    title: "AI for Finance",
    audience: "Finance teams and analysts",
    format: "hybrid",
    duration: "3 to 5 days",
    summary:
      "AI applied to analysis, reporting, reconciliation, and forecasting, with emphasis on verification and control.",
    modules: [
      "Analysis and reporting support with AI tools",
      "Document and invoice data extraction",
      "Verification discipline: why finance output must be checked",
      "Controls and audit considerations for AI-assisted work",
    ],
  },
  {
    slug: "ai-for-marketing",
    title: "AI for Marketing",
    audience: "Marketing and communications teams",
    format: "hybrid",
    duration: "3 to 5 days",
    summary:
      "AI applied to content production, campaign development, and customer engagement, without losing brand voice or accuracy.",
    modules: [
      "Content production at pace while holding brand voice",
      "Campaign development and audience analysis",
      "Marketing automation and customer engagement",
      "Disclosure, accuracy, and reputational risk",
    ],
  },
  {
    slug: "ai-governance",
    title: "AI Governance and Responsible AI",
    audience: "Risk, compliance, legal, and technology leadership",
    format: "hybrid",
    duration: "3 to 5 days",
    summary:
      "Establishing an internal position on acceptable use, data handling, disclosure, and human oversight before informal practice sets the precedent.",
    modules: [
      "Building an acceptable use policy that staff will actually follow",
      "Data handling and Ghana's Data Protection Act 2012 (Act 843)",
      "Human oversight, accountability, and disclosure",
      "Assessing and documenting AI-related risk",
    ],
  },
  {
    slug: "cybersecurity-awareness",
    title: "Cybersecurity Awareness",
    audience: "All staff",
    format: "hybrid",
    duration: "3 to 5 days",
    summary:
      "Practical security awareness focused on the attacks staff actually receive, rather than generic security theory.",
    modules: [
      "Recognising phishing and pretexting as they actually appear",
      "Password and credential hygiene that people will sustain",
      "Safe handling of company and customer data",
      "What to do — and who to tell — when something goes wrong",
    ],
  },
  {
    slug: "digital-skills-smes",
    title: "AI and Digital Skills for SMEs",
    audience: "Small business owners and their teams",
    format: "hybrid",
    duration: "3 to 5 days",
    summary:
      "Foundational digital and AI skills for small businesses, delivered in plain language for teams without technical backgrounds.",
    modules: [
      "Digital tools that earn their cost for a small business",
      "AI for content, customer communication, and admin",
      "Getting found online and handling customer enquiries",
      "Protecting your business data and accounts",
    ],
  },
];

export function getCourse(slug: string): Course | undefined {
  return courses.find((course) => course.slug === slug);
}
