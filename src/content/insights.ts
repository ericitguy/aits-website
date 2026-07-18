export interface InsightBlock {
  type: "p" | "h2" | "list";
  text?: string;
  items?: string[];
}

export interface Insight {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  tags: string[];
  readingMinutes: number;
  body: InsightBlock[];
}

/**
 * Launch articles.
 *
 * No statistic appears here that is not either publicly checkable or
 * attributed. Where a claim would need a figure to be persuasive and we
 * do not have a citable one, the claim is made qualitatively instead.
 */
export const insights: Insight[] = [
  {
    slug: "ai-adoption-african-smes",
    title: "AI adoption for African SMEs: start with the boring work",
    description:
      "Most small businesses adopting AI start in the wrong place. The returns are in the administrative work nobody enjoys, not in the demonstrations that impress.",
    date: "2026-07-10",
    author: "Eric Appiah",
    tags: ["AI", "SMEs", "Productivity"],
    readingMinutes: 6,
    body: [
      {
        type: "p",
        text: "Almost every small business owner I train has already tried an AI tool. They have asked it to write something, been impressed for about ten minutes, and then quietly stopped using it. The tool was not the problem. The problem was that it was pointed at work that was never the bottleneck.",
      },
      { type: "h2", text: "The bottleneck is rarely the interesting work" },
      {
        type: "p",
        text: "When we map where a small team's week actually goes, the same categories come up: retyping information that already exists somewhere else, chasing people for things they promised, assembling the same report from the same three places, and answering the same customer question for the fortieth time. None of it is difficult. All of it is expensive, because it consumes the attention of the people who could otherwise be selling or building.",
      },
      {
        type: "p",
        text: "This is the work AI is genuinely good at, and it is the work owners tend to overlook — precisely because it is unglamorous. A tool that drafts your marketing copy is a nice-to-have. A process that takes the fifty WhatsApp orders you received this week and turns them into a structured list you can actually fulfil is a different kind of change.",
      },
      { type: "h2", text: "Three questions before you adopt anything" },
      {
        type: "list",
        items: [
          "What task does someone on my team do more than five times a week, that follows the same shape every time?",
          "If that task were done badly, would anyone notice — and how quickly? If the answer is 'not for months', do not automate it yet. You need a feedback loop before you remove the human.",
          "What information would the tool need access to, and am I comfortable with where that information ends up?",
        ],
      },
      {
        type: "p",
        text: "That third question is the one most often skipped, and it is the one that creates real exposure. Ghana's Data Protection Act 2012 (Act 843) applies to a five-person business exactly as it applies to a bank. If your customer list, your staff records, or your clients' commercial information is being pasted into a tool, you need a considered position on that rather than an accidental one.",
      },
      { type: "h2", text: "Start with one process, not a strategy" },
      {
        type: "p",
        text: "Organisations that get value from AI in the first six months almost always did one thing: they picked a single, well-understood process and changed it properly. Organisations that write an AI strategy first tend to still be writing it a year later.",
      },
      {
        type: "p",
        text: "Pick the process that annoys your team most. Watch how it actually works today, not how it is supposed to work. Change one step. Measure whether the week got easier. Then do it again. This is unfashionable advice and it is the only version I have seen work consistently.",
      },
      { type: "h2", text: "What this looks like in practice" },
      {
        type: "p",
        text: "A retailer taking orders through Instagram and WhatsApp does not need a custom AI platform. They need those messages landing in one structured place with the customer, item, and delivery address extracted, so that fulfilment stops depending on someone scrolling back through chats. That is a narrow, achievable change, and it removes hours a week.",
      },
      {
        type: "p",
        text: "A training provider drowning in enrolment emails does not need a chatbot on the front page. They need the twenty questions they answer repeatedly to be answered before they are asked, and the enrolment data captured once rather than three times.",
      },
      {
        type: "p",
        text: "Neither of those makes an impressive demonstration. Both of them give a small team its week back, which is the only measure that matters.",
      },
    ],
  },
  {
    slug: "iso-27001-ghana",
    title: "ISO 27001 for Ghanaian organisations: what it actually requires",
    description:
      "ISO 27001 is frequently sold as a certificate to acquire. It is better understood as a management system you have to operate — and that distinction determines whether you pass.",
    date: "2026-06-24",
    author: "Eric Appiah",
    tags: ["Cybersecurity", "ISO 27001", "Compliance"],
    readingMinutes: 7,
    body: [
      {
        type: "p",
        text: "More Ghanaian organisations are being asked for ISO 27001 — by international clients, by partners running third-party risk assessments, and increasingly by regulators who want evidence rather than assurances. The question I am usually asked is how quickly it can be obtained. That framing is where most failed attempts begin.",
      },
      { type: "h2", text: "It is a management system, not a certificate" },
      {
        type: "p",
        text: "ISO 27001 specifies an Information Security Management System: a set of processes for identifying risks to your information, deciding what to do about them, implementing controls, and reviewing whether any of it is working. The certificate attests that this system exists and operates. It does not attest that you are secure.",
      },
      {
        type: "p",
        text: "This matters practically. An auditor is not primarily checking whether you have a firewall. They are checking whether you decided you needed one through a documented risk assessment, whether someone owns it, and whether you have evidence it has been reviewed since. Organisations with genuinely good security frequently fail their first audit because none of that reasoning was written down.",
      },
      { type: "h2", text: "What preparation actually involves" },
      {
        type: "list",
        items: [
          "Defining scope: which parts of the business, which systems, which locations. Scope that is too broad is the most common reason a first attempt collapses under its own weight.",
          "An asset and risk register: what information you hold, what could go wrong, how likely and how damaging, and what you have decided to do about each item.",
          "A Statement of Applicability: for every control in Annex A, whether it applies to you, and if not, why not. This document is where auditors spend their time.",
          "Policies people follow: an access control policy that describes what actually happens when someone joins or leaves is worth more than a thirty-page document nobody has read.",
          "Evidence of operation: access reviews conducted, incidents logged, training delivered, backups tested. Auditors ask for records, not intentions.",
        ],
      },
      { type: "h2", text: "The local realities that catch organisations out" },
      {
        type: "p",
        text: "Two patterns show up repeatedly in Ghanaian organisations. The first is shared credentials — a single administrator login used by several people because it was convenient when the team was four people and never revisited. This fails on accountability grounds, and remediating it late is disruptive.",
      },
      {
        type: "p",
        text: "The second is supplier management. Most organisations depend on hosting providers, software vendors, and contractors who touch sensitive data, and almost none have documented what those parties are permitted to do or what happens if they suffer a breach. Annex A is explicit about supplier relationships, and it is a frequent source of findings.",
      },
      { type: "h2", text: "An honest note on timelines and consultants" },
      {
        type: "p",
        text: "For an organisation starting from a standing start, six to twelve months to audit readiness is realistic, depending on scope and how much you already do informally. Anyone offering certification in weeks is selling documentation, not a management system, and the gap becomes visible at surveillance audit.",
      },
      {
        type: "p",
        text: "One structural point worth knowing: no consultant can both prepare you and certify you. Certification is issued by an accredited certification body, and that separation exists for good reason. If a firm offers to do both, that alone tells you something about the certificate you would receive.",
      },
    ],
  },
  {
    slug: "ai-governance-responsible-ai",
    title: "Your staff are already using AI. Do you have a position on it?",
    description:
      "AI governance is usually framed as a future problem. In most organisations it is a present one, being decided informally by whoever adopted a tool first.",
    date: "2026-06-05",
    author: "Eric Appiah",
    tags: ["AI Governance", "Responsible AI", "Policy"],
    readingMinutes: 6,
    body: [
      {
        type: "p",
        text: "In almost every corporate training session I run, I ask how many people in the room already use an AI tool for work. Most hands go up. I then ask how many know what their organisation's policy on it is. The hands go down, and there is usually some laughter, because everyone recognises the gap immediately.",
      },
      {
        type: "p",
        text: "That gap is the actual governance situation in most organisations. Not an absence of AI use, but an absence of any agreed position on it — while use continues daily.",
      },
      { type: "h2", text: "The risk is mundane, not dramatic" },
      {
        type: "p",
        text: "The scenarios that cause problems are rarely exotic. Someone pastes a client contract into a tool to summarise it. Someone drafts a performance review with AI assistance and does not check the reasoning it invented. Someone sends a customer an answer that was fluent, confident, and wrong. None of these require bad intent. All of them are ordinary consequences of capable people using a capable tool without a shared understanding of the boundaries.",
      },
      { type: "h2", text: "A workable policy fits on two pages" },
      {
        type: "p",
        text: "Long AI policies do not get read, and unread policies do not change behaviour. The version that works answers a small number of concrete questions in language your staff actually use.",
      },
      {
        type: "list",
        items: [
          "What may never be entered into an external AI tool — typically client-identifiable information, personal data of staff or customers, credentials, and unreleased commercial information.",
          "Which tools are approved, and who to ask about one that is not on the list.",
          "Where a human must review output before it goes anywhere — anything customer-facing, anything with legal or financial consequence, anything that becomes a record.",
          "When AI assistance must be disclosed, internally or to a client.",
          "Who to tell when something goes wrong, and an explicit assurance that reporting it early is not a disciplinary matter.",
        ],
      },
      {
        type: "p",
        text: "That last point does more work than the rest combined. If staff believe that admitting a mistake will be punished, you will not hear about the mistakes, and you will lose the only early warning you had.",
      },
      { type: "h2", text: "Where Act 843 fits" },
      {
        type: "p",
        text: "Ghana's Data Protection Act 2012 does not mention artificial intelligence, and it does not need to. Its obligations attach to the processing of personal data regardless of the tool. If personal data leaves your control and enters a third-party service, that is processing, and you need a lawful basis, a considered position on where it goes, and the ability to answer a data subject who asks.",
      },
      {
        type: "p",
        text: "Organisations that treat AI governance as separate from data protection tend to write a policy that satisfies neither. The two questions are the same question.",
      },
      { type: "h2", text: "Start before the incident, not after" },
      {
        type: "p",
        text: "The organisations handling this well are not the ones with the most sophisticated policies. They are the ones that had a straightforward internal conversation early, wrote down what they agreed, told everyone, and revisited it when something surprising happened. That is achievable in a fortnight, and it is considerably easier than doing it in the week after a client asks why their contract was fed into a public tool.",
      },
    ],
  },
];

export function getInsight(slug: string): Insight | undefined {
  return insights.find((insight) => insight.slug === slug);
}

export const insightsByDate: Insight[] = [...insights].sort((a, b) =>
  b.date.localeCompare(a.date),
);
