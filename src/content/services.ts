import type { Service } from "./schema";

/**
 * The eight AITS service lines.
 *
 * Content rule: every capability claimed here must be grounded in the
 * verifiable record (see spec section 1). Where AITS would partner or
 * subcontract, say so rather than implying in-house depth.
 */
export const services: Service[] = [
  {
    slug: "artificial-intelligence",
    title: "Artificial Intelligence",
    summary:
      "AI automation, agents, and assistants built around the work your team actually does, not around the technology.",
    icon: "sparkles",
    capabilities: [
      {
        title: "AI Automation",
        description:
          "Identifying the repetitive, rules-based work consuming your team's hours and automating it — document handling, data entry, routing, and reporting.",
      },
      {
        title: "AI Agents and Assistants",
        description:
          "Assistants grounded in your own documents and processes, so answers come from your policies and records rather than from the open internet.",
      },
      {
        title: "AI Chatbots",
        description:
          "Customer-facing and internal chatbots for websites and messaging platforms, with clear handover to a human when the question needs one.",
      },
      {
        title: "Voice AI",
        description:
          "Voice interfaces and call handling for organisations whose customers phone rather than type.",
      },
      {
        title: "Document Intelligence",
        description:
          "Extracting structured information from invoices, forms, reports, and scanned records so it can be searched and analysed.",
      },
      {
        title: "AI Business Intelligence",
        description:
          "Natural-language reporting over your existing data, so managers can ask questions without waiting for an analyst.",
      },
    ],
    outcomes: [
      "Manual, repetitive work moved off your team's desks.",
      "Answers grounded in your own documents rather than generic responses.",
      "A clear view of which processes are worth automating and which are not.",
    ],
    faqs: [
      {
        question: "Do we need our own AI models?",
        answer:
          "Almost certainly not. Most organisations get what they need from established models applied carefully to their own data. Training a model from scratch is rarely the right answer and we will tell you if it is not.",
      },
      {
        question: "What about our data privacy?",
        answer:
          "This is the first question we work through with you, not the last. We look at what data the system needs, where it is processed, what is retained, and what your obligations are under Ghana's Data Protection Act 2012 (Act 843).",
      },
    ],
    ctaLabel: "Discuss an AI project",
  },
  {
    slug: "ai-training",
    title: "Corporate AI Training",
    summary:
      "Practical AI training for executives, managers, and staff, delivered by a trainer with a track record across mining, media, health, education, and development.",
    icon: "graduation-cap",
    capabilities: [
      {
        title: "Executive AI",
        description:
          "Sessions for leadership on where AI creates value, where it does not, and what governance questions a board should be asking.",
      },
      {
        title: "AI for HR, Finance, and Marketing",
        description:
          "Function-specific training using the tools and scenarios each department actually encounters, rather than generic demonstrations.",
      },
      {
        title: "Prompt Engineering",
        description:
          "Hands-on instruction in getting reliable, repeatable results from AI tools, including where outputs need checking and why.",
      },
      {
        title: "AI Governance and Responsible AI",
        description:
          "Building an internal position on acceptable use, data handling, disclosure, and human oversight before problems arise.",
      },
      {
        title: "Digital Skills for SMEs",
        description:
          "Foundational digital and AI skills for small businesses, delivered in plain language for teams without technical backgrounds.",
      },
    ],
    outcomes: [
      "Staff who use AI tools deliberately rather than experimentally.",
      "A shared internal understanding of what is acceptable use and what is not.",
      "Practical familiarity built through hands-on exercises, not slides alone.",
    ],
    faqs: [
      {
        question: "Who delivers the training?",
        answer:
          "Eric Appiah, who has delivered AI and digital skills training for organisations including AngloGold Ashanti Ghana, and — in partnership with Mobile Web Ghana — for OXFAM Ghana, the US Embassy Ghana American Spaces programme, and hospital and college management teams. He holds a certificate in Prompt Engineering and Programming with OpenAI from Columbia University and completed the West African Regional AI Training run by the US Embassy Ghana with Google Research.",
      },
      {
        question: "Can training be delivered on site?",
        answer:
          "Yes. Sessions are delivered in person across Ghana, virtually, or as a hybrid. Training has previously been delivered to site-based operational staff as well as head-office teams.",
      },
      {
        question: "How long is a typical session?",
        answer:
          "Formats run from a half-day executive briefing to multi-day hands-on workshops. The right length depends on whether you want awareness or working competence, and we will be honest about which one a given format delivers.",
      },
    ],
    ctaLabel: "Plan a training programme",
  },
  {
    slug: "it-consulting",
    title: "IT Consulting",
    summary:
      "Technology strategy and digital transformation advice grounded in what your organisation can realistically operate and afford.",
    icon: "compass",
    capabilities: [
      {
        title: "Digital Transformation",
        description:
          "Mapping where your processes are still manual, what it costs you, and a sequenced plan to change it that does not attempt everything at once.",
      },
      {
        title: "Technology Strategy",
        description:
          "Aligning technology decisions with business objectives, including build-versus-buy assessments and realistic total cost of ownership.",
      },
      {
        title: "Process Automation",
        description:
          "Automating workflows that currently depend on email chains, spreadsheets, and manual re-keying between systems.",
      },
      {
        title: "Cloud Consulting",
        description:
          "Assessing what should move to cloud, what should not, and what the migration will actually involve for your team.",
      },
    ],
    outcomes: [
      "A documented technology roadmap your leadership can act on.",
      "Clarity on which systems are worth investing in and which should be retired.",
      "Automation applied where it pays back, not where it looks impressive.",
    ],
    faqs: [
      {
        question: "Do you only recommend systems you would build?",
        answer:
          "No. Frequently the right recommendation is an existing product, a process change, or doing nothing. Advice that always concludes with a project is not advice.",
      },
    ],
    ctaLabel: "Talk through your technology strategy",
  },
  {
    slug: "it-support",
    title: "IT Support",
    summary:
      "Managed IT, server administration, and help desk support for organisations without a full in-house technical team.",
    icon: "life-buoy",
    capabilities: [
      {
        title: "Managed IT",
        description:
          "Ongoing responsibility for your systems — monitoring, patching, backups, and a single accountable point of contact when something breaks.",
      },
      {
        title: "Server and VPS Administration",
        description:
          "Setup, configuration, hardening, and performance tuning of cloud virtual private servers, including cPanel hosting environments, DNS, and SSL.",
      },
      {
        title: "Microsoft 365 Administration",
        description:
          "Exchange Online, SharePoint, and Teams administration, licence management, security configuration against phishing and unauthorised access, and backup and recovery.",
      },
      {
        title: "Network Support",
        description:
          "Diagnosis and resolution of network, hardware, and software problems, with documentation so the same issue does not recur unexplained.",
      },
      {
        title: "Help Desk",
        description:
          "Responsive support for staff, with training and written guidance so people can resolve routine problems themselves.",
      },
    ],
    outcomes: [
      "Systems that are patched and backed up on a routine rather than when someone remembers.",
      "One accountable contact instead of several vendors pointing at each other.",
      "Staff who know how to get help and what to try first.",
    ],
    faqs: [
      {
        question: "What size of organisation do you support?",
        answer:
          "Small and mid-sized organisations that need reliable IT but cannot justify a full internal department. AITS currently maintains more than twenty active websites and supports several companies' day-to-day IT.",
      },
    ],
    ctaLabel: "Discuss ongoing IT support",
  },
  {
    slug: "cybersecurity",
    title: "Cybersecurity",
    summary:
      "Security assessment, ISO 27001 readiness, and staff awareness training for organisations that hold sensitive data.",
    icon: "shield",
    capabilities: [
      {
        title: "Security Assessment",
        description:
          "A structured review of your systems, access controls, and configurations, producing a prioritised register of findings with remediation guidance.",
      },
      {
        title: "ISO 27001 Readiness",
        description:
          "Gap analysis against the standard, help building your Statement of Applicability, and support preparing the documentation an external auditor will ask for.",
      },
      {
        title: "Security Awareness Training",
        description:
          "Practical sessions for staff on phishing, credential hygiene, and safe handling of company data, delivered in person in Accra or virtually.",
      },
      {
        title: "Scoped Penetration Testing",
        description:
          "Targeted testing of a defined system under a written scope and rules of engagement, arranged per engagement.",
      },
    ],
    outcomes: [
      "A documented view of where your controls stand against ISO 27001.",
      "A remediation plan your team can act on, ordered by risk.",
      "Staff who can recognise the attacks that actually reach them.",
    ],
    faqs: [
      {
        question: "Can you certify us to ISO 27001?",
        answer:
          "No. Certification is issued by an accredited certification body, and no consultant can both prepare and certify you. We prepare you for that audit and support you through it.",
      },
      {
        question: "Who leads this work?",
        answer:
          "Eric Appiah, who holds an MSc in Cybersecurity and Digital Forensics, is an Accredited Cybersecurity Professional with the Ghana Cybersecurity Authority, and is a Certified Network Security Specialist with the International CyberSecurity Institute in the UK.",
      },
    ],
    ctaLabel: "Discuss your security posture",
  },
  {
    slug: "software-development",
    title: "Software Development",
    summary:
      "Custom web applications, enterprise systems, and integrations built to fit processes that off-the-shelf software will not accommodate.",
    icon: "code",
    capabilities: [
      {
        title: "Web Applications",
        description:
          "Internal tools and customer-facing applications built for the way your organisation works, with an emphasis on systems your team can actually maintain.",
      },
      {
        title: "Enterprise Systems",
        description:
          "Systems handling records, workflow, approvals, and reporting where existing products do not fit the process.",
      },
      {
        title: "ERP and CRM",
        description:
          "Implementation, configuration, and integration of ERP and CRM platforms, including connecting them to the systems already in place.",
      },
      {
        title: "Mobile Applications",
        description:
          "Mobile applications where a phone is genuinely the right interface, delivered with partner developers where a project needs specialist native expertise.",
      },
    ],
    outcomes: [
      "Software shaped around your process rather than a process reshaped around software.",
      "Documentation and handover so you are not dependent on a single supplier.",
      "An honest assessment when an existing product would serve you better than a build.",
    ],
    faqs: [
      {
        question: "Will we be locked in to AITS?",
        answer:
          "No. Projects are delivered with source code, documentation, and handover so another team could pick the work up. We would rather be retained because the work is good than because leaving is difficult.",
      },
    ],
    ctaLabel: "Scope a software project",
  },
  {
    slug: "web-development",
    title: "Website Development",
    summary:
      "Corporate websites, e-commerce, and portals built to be fast, secure, and maintainable, with hosting handled properly.",
    icon: "globe",
    capabilities: [
      {
        title: "Corporate Websites",
        description:
          "Websites that communicate clearly and load quickly, including on the mobile connections most of your visitors will use.",
      },
      {
        title: "E-commerce",
        description:
          "Online stores with payment integration suited to the Ghanaian market, including mobile money alongside card payments.",
      },
      {
        title: "Educational Platforms",
        description:
          "Course delivery, enrolment, and learner management platforms for training providers and institutions.",
      },
      {
        title: "Government and Institutional Portals",
        description:
          "Information and service portals built with accessibility and public-sector reporting requirements in mind.",
      },
      {
        title: "Hosting and Maintenance",
        description:
          "Managed hosting on cloud VPS infrastructure, with SSL, DNS, backups, monitoring, and routine updates handled as a service rather than left to you.",
      },
    ],
    outcomes: [
      "A site that stays fast, patched, and online rather than degrading after launch.",
      "Search visibility built in through structure and performance, not bolted on afterwards.",
      "Hosting someone is accountable for.",
    ],
    faqs: [
      {
        question: "Do you maintain sites after launch?",
        answer:
          "Yes, and it is a substantial part of what we do. AITS currently maintains more than twenty active websites, covering updates, security, performance monitoring, and hosting administration.",
      },
      {
        question: "Can you take over a site someone else built?",
        answer:
          "Usually. We will review what exists first and tell you honestly whether taking it over or rebuilding it is the better value.",
      },
    ],
    ctaLabel: "Discuss a website project",
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    summary:
      "Search, paid media, and social marketing tied to enquiries and revenue rather than to impressions and follower counts.",
    icon: "trending-up",
    capabilities: [
      {
        title: "Search Engine Optimisation",
        description:
          "Technical and content SEO aimed at the searches your customers actually make, with realistic expectations about how long results take.",
      },
      {
        title: "Paid Advertising",
        description:
          "Search and social advertising campaigns, built and measured against cost per enquiry rather than reach.",
      },
      {
        title: "Social Media Marketing",
        description:
          "Strategy and content for the platforms where your audience is, across Facebook, LinkedIn, Instagram, TikTok, X, and YouTube.",
      },
      {
        title: "Marketing Automation",
        description:
          "Email sequences, lead capture, and CRM integration so enquiries are followed up consistently rather than ad hoc.",
      },
    ],
    outcomes: [
      "Marketing measured against enquiries and revenue, not vanity metrics.",
      "Follow-up that happens automatically instead of depending on someone remembering.",
      "A clear picture of which channels earn their budget.",
    ],
    faqs: [
      {
        question: "How quickly will we see results from SEO?",
        answer:
          "Meaningful movement usually takes three to six months, sometimes longer in competitive categories. Anyone promising first-page rankings in weeks is either buying ads or misleading you.",
      },
    ],
    ctaLabel: "Discuss your marketing",
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
