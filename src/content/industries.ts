import type { Industry } from "./schema";

/**
 * Thirteen sectors, each with a full page.
 *
 * CONTENT RULE (binding, spec section 3): each entry must carry genuinely
 * sector-specific substance — the regulatory context, the named systems and
 * workflows of that sector, and the specific problems AITS addresses within
 * it. No entry may be a find-and-replace of another. If a sector cannot
 * support distinct content, set hasPage: false rather than shipping filler.
 *
 * tests/content.test.ts asserts that context strings are distinct, which
 * catches copy-paste but not shallowness. A human still has to read these.
 */
export const industries: Industry[] = [
  {
    slug: "government",
    name: "Government",
    summary:
      "Digital services, data protection compliance, and AI capability for ministries, agencies, and local authorities.",
    icon: "landmark",
    hasPage: true,
    context:
      "Public sector bodies in Ghana operate under the Data Protection Act 2012 (Act 843) and the Public Procurement Act, with accessibility and record-keeping obligations that private firms do not carry. Procurement cycles are long, budgets are scrutinised, and systems must remain operable by staff who may rotate between postings. Public-facing digital services also have to work for citizens on basic devices and constrained data plans, which rules out much of what passes for modern web development.",
    challenges: [
      "Citizen-facing services that assume fast connections and modern devices, excluding much of the population they serve.",
      "Personal data held across departments without a clear lawful basis or retention position under Act 843.",
      "Accessibility obligations that surface late, usually after a system is already built.",
      "Staff rotation that leaves systems undocumented and unsupported when the person who understood them moves on.",
    ],
    howWeHelp: [
      {
        title: "Accessible public service portals",
        description:
          "Portals built to WCAG 2.2 AA from the start rather than retrofitted, and engineered to load quickly on low-end Android devices and intermittent connections.",
      },
      {
        title: "Data protection readiness",
        description:
          "Reviewing what personal data you hold, where it lives, and what Act 843 requires of you, then producing a remediation plan your team can actually execute.",
      },
      {
        title: "AI capability for public servants",
        description:
          "Practical AI training for government staff, covering acceptable use, data handling, and disclosure before tools are adopted informally and without oversight.",
      },
    ],
    relatedServices: ["web-development", "cybersecurity", "ai-training", "it-consulting"],
  },
  {
    slug: "mining",
    name: "Mining",
    summary:
      "Digital and AI capability for mining operations and the service companies that supply them.",
    icon: "pickaxe",
    hasPage: true,
    context:
      "Ghana's mining sector operates under the Minerals Commission and reports increasingly against ESG and sustainability frameworks that did not exist a decade ago. Operations run distributed sites with intermittent connectivity, a contractor workforce that turns over quickly, and reporting obligations that pull data from systems never designed to talk to each other. Host community and local content commitments add a further reporting layer that is frequently assembled by hand.",
    challenges: [
      "Sustainability and ESG reporting assembled manually from spreadsheets across multiple sites.",
      "Site teams and contractors with uneven digital skills, where training must reach people who are not office-based.",
      "Operational data spread across systems that do not integrate, making analysis slow and dependent on individuals.",
      "Security exposure across remote sites and a large contractor device population.",
    ],
    howWeHelp: [
      {
        title: "AI training for operational and sustainability teams",
        description:
          "Practical AI training designed for staff who are not technologists. Eric Appiah has delivered this format for AngloGold Ashanti Ghana sustainability staff, and for engineers at Mac Partners Mining.",
      },
      {
        title: "Reporting automation",
        description:
          "Automating the collection and consolidation that currently happens by hand, so ESG and production reporting stops consuming analyst weeks each cycle.",
      },
      {
        title: "Security assessment for distributed sites",
        description:
          "Reviewing access control and device security across sites and contractor populations against ISO 27001 controls.",
      },
    ],
    relatedServices: ["ai-training", "artificial-intelligence", "cybersecurity", "it-consulting"],
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    summary:
      "Systems, security, and AI capability for hospitals, clinics, and health programmes handling patient data.",
    icon: "stethoscope",
    hasPage: true,
    context:
      "Health providers hold some of the most sensitive personal data there is, under Act 843 and professional confidentiality obligations, frequently on systems chosen for clinical function rather than security. Many facilities run a mix of paper records and partial digital systems, with National Health Insurance Scheme claims processing adding an administrative burden that falls on clinical staff. Downtime is not an inconvenience in this sector — it interrupts care.",
    challenges: [
      "Patient records split between paper and partial digital systems, with no single reliable view.",
      "Administrative load from NHIS claims and reporting pulling clinical staff away from patients.",
      "Sensitive data held on systems that have never had a security review.",
      "Clinical staff adopting AI tools informally, without guidance on what may be entered about a patient.",
    ],
    howWeHelp: [
      {
        title: "AI training for clinical and administrative teams",
        description:
          "Training on safe, appropriate AI use in a health setting, including the boundary around patient-identifiable information. Delivered for hospital management and staff in partnership with Mobile Web Ghana.",
      },
      {
        title: "Administrative automation",
        description:
          "Automating claims preparation, appointment handling, and routine correspondence so administrative time returns to clinical work.",
      },
      {
        title: "Security assessment for patient data",
        description:
          "Reviewing how patient data is stored, accessed, and backed up, and what your obligations are under Act 843 and professional confidentiality rules.",
      },
    ],
    relatedServices: ["cybersecurity", "ai-training", "software-development", "it-support"],
  },
  {
    slug: "banking",
    name: "Banking and Financial Services",
    summary:
      "Security, compliance, and automation for banks, savings and loans companies, and fintechs.",
    icon: "landmark",
    hasPage: true,
    context:
      "Financial institutions in Ghana operate under Bank of Ghana directives covering cyber and information security, with specific expectations on incident reporting, third-party risk, and board-level accountability for technology. The sector faces sustained fraud pressure, particularly through social engineering aimed at customers and staff, and is simultaneously under commercial pressure to digitise customer journeys that were designed for a branch.",
    challenges: [
      "Bank of Ghana cyber and information security directives requiring evidence, not just intent.",
      "Sustained social engineering and fraud attempts targeting both customers and staff.",
      "Manual compliance and reporting processes that do not scale with transaction volume.",
      "Customer journeys designed around branch visits, now expected to work on a phone.",
    ],
    howWeHelp: [
      {
        title: "ISO 27001 readiness and security assessment",
        description:
          "Gap analysis against ISO 27001 and alignment with Bank of Ghana expectations, producing the documented evidence a regulator or auditor will ask to see.",
      },
      {
        title: "Staff security awareness training",
        description:
          "Training that focuses on the attacks staff actually receive — phishing, pretexting, and payment redirection — rather than generic security theory.",
      },
      {
        title: "Compliance and reporting automation",
        description:
          "Automating the assembly of recurring regulatory reporting so it stops depending on manual consolidation under deadline.",
      },
    ],
    relatedServices: ["cybersecurity", "artificial-intelligence", "it-consulting", "software-development"],
  },
  {
    slug: "insurance",
    name: "Insurance",
    summary:
      "Claims automation, document intelligence, and customer systems for insurers and brokers.",
    icon: "umbrella",
    hasPage: true,
    context:
      "Insurance in Ghana runs on documents — proposal forms, claims paperwork, medical reports, police reports, valuations — most of which arrive as scans, photographs, or paper. Under National Insurance Commission oversight, insurers must handle claims within defined service expectations while low penetration rates keep commercial pressure on acquisition cost. The result is a sector where the bottleneck is frequently not underwriting judgement but the manual handling of paper.",
    challenges: [
      "Claims documentation arriving as scans and photographs that must be read and re-keyed by hand.",
      "Claims turnaround expectations that manual processing struggles to meet at volume.",
      "Customer data spread across broker, underwriting, and claims systems with no single view.",
      "Acquisition costs that make digital self-service attractive but hard to justify building from scratch.",
    ],
    howWeHelp: [
      {
        title: "Document intelligence for claims",
        description:
          "Extracting structured data from claims documents, medical reports, and forms so assessors spend their time on judgement rather than transcription.",
      },
      {
        title: "Claims workflow automation",
        description:
          "Automating routing, acknowledgement, status updates, and chasing so claims progress without someone manually tracking each one.",
      },
      {
        title: "Customer-facing portals",
        description:
          "Self-service quote, policy, and claims-status portals built to work on the mobile devices your customers actually use.",
      },
    ],
    relatedServices: ["artificial-intelligence", "software-development", "web-development", "it-consulting"],
  },
  {
    slug: "education",
    name: "Education",
    summary:
      "Learning platforms, AI policy, and staff capability for schools, colleges, and training providers.",
    icon: "graduation-cap",
    hasPage: true,
    context:
      "Educational institutions face a problem no other sector shares in the same form: their students adopted generative AI faster than the institution formed a position on it. Alongside that, schools and colleges run enrolment, fees, records, and results across systems that rarely integrate, and training providers compete on the quality of their delivery platform as much as their curriculum. Teaching staff are frequently expected to adapt with no structured support.",
    challenges: [
      "Students using AI tools well ahead of any institutional policy on assessment and academic integrity.",
      "Teaching staff expected to adapt to AI with no structured training or guidance.",
      "Enrolment, fees, records, and results held in systems that do not talk to each other.",
      "Learning platforms that fail on the devices and connections students actually have.",
    ],
    howWeHelp: [
      {
        title: "AI capability for teaching staff",
        description:
          "Practical AI training for educators and school leaders. Eric Appiah has delivered this for headteachers through the US Embassy Ghana American Spaces programme in partnership with Mobile Web Ghana, and for college faculty.",
      },
      {
        title: "Institutional AI policy",
        description:
          "Helping you form a defensible position on acceptable AI use in teaching and assessment, before informal practice sets the precedent for you.",
      },
      {
        title: "Learning and enrolment platforms",
        description:
          "Course delivery, enrolment, and learner management platforms built to perform on constrained connections and low-end devices.",
      },
    ],
    relatedServices: ["ai-training", "web-development", "software-development", "it-support"],
  },
  {
    slug: "manufacturing",
    name: "Manufacturing",
    summary:
      "Production visibility, quality data, and automation for manufacturers and processors.",
    icon: "factory",
    hasPage: true,
    context:
      "Manufacturers in Ghana typically run production, quality, inventory, and maintenance records on a mixture of paper logs, spreadsheets, and a partially-implemented ERP. Ghana Standards Authority requirements and export certification demand traceable quality records, yet the data supporting them is often reconstructed after the fact. Machine downtime is expensive and usually reactive, because the information that would make it predictable is never captured in a usable form.",
    challenges: [
      "Production and quality data captured on paper, making traceability a reconstruction exercise.",
      "ERP systems partially implemented, then worked around rather than fixed.",
      "Maintenance that is reactive because failure data is not captured in a usable form.",
      "Inventory positions that are accurate only immediately after a manual count.",
    ],
    howWeHelp: [
      {
        title: "Production and quality data capture",
        description:
          "Replacing paper logs with capture that works on the factory floor, so traceability records exist as a by-product of the work rather than an afterthought.",
      },
      {
        title: "ERP implementation and repair",
        description:
          "Finishing, reconfiguring, or integrating an ERP that was never fully adopted, including honest assessment of whether the current system is worth continuing with.",
      },
      {
        title: "Predictive maintenance analytics",
        description:
          "Using captured operational data to anticipate failures, where enough history exists to support it. We will tell you if it does not.",
      },
    ],
    relatedServices: ["software-development", "artificial-intelligence", "it-consulting", "it-support"],
  },
  {
    slug: "logistics",
    name: "Logistics and Transport",
    summary:
      "Tracking, documentation, and route intelligence for freight, haulage, and distribution businesses.",
    icon: "truck",
    hasPage: true,
    context:
      "Logistics operators around Tema and Takoradi work against customs documentation, port clearance timelines, and the Ghana Revenue Authority's electronic systems, where a single missing document can hold a container for days. Fleet operations depend on driver-reported information that arrives by phone call and is recorded later. Fuel and maintenance costs are significant and frequently untracked at the vehicle level, which makes it impossible to identify which routes and vehicles are actually profitable.",
    challenges: [
      "Customs and clearance documentation errors that hold consignments and compound cost.",
      "Fleet status known only through driver phone calls, recorded after the fact if at all.",
      "Fuel and maintenance costs untracked per vehicle, obscuring which routes earn their keep.",
      "Customers asking for consignment visibility that the business cannot currently provide.",
    ],
    howWeHelp: [
      {
        title: "Documentation automation",
        description:
          "Extracting and validating data from shipping and customs documents so errors are caught before they reach clearance rather than after.",
      },
      {
        title: "Fleet and consignment tracking",
        description:
          "Systems that capture vehicle and consignment status as it happens, giving both your operations team and your customers a current view.",
      },
      {
        title: "Route and cost analysis",
        description:
          "Bringing fuel, maintenance, and journey data together so profitability can be assessed per route and per vehicle.",
      },
    ],
    relatedServices: ["software-development", "artificial-intelligence", "it-consulting", "web-development"],
  },
  {
    slug: "ngos",
    name: "NGOs and Development",
    summary:
      "Donor reporting, field data collection, and digital capability for non-profits and development programmes.",
    icon: "heart-handshake",
    hasPage: true,
    context:
      "Development organisations answer to donors whose reporting formats, indicator frameworks, and audit expectations differ from one another, while collecting data in field conditions with unreliable connectivity and shared devices. Programme staff are hired for development expertise, not technical skill, and turnover between funding cycles means institutional knowledge leaves regularly. Overheads are scrutinised, so technology spending has to be justified against programme impact.",
    challenges: [
      "Multiple donors requiring different reporting formats from the same underlying programme data.",
      "Field data collected offline on shared devices, then reconciled manually.",
      "Programme staff without technical backgrounds expected to operate the systems.",
      "Technology spending scrutinised as overhead, requiring clear justification against impact.",
    ],
    howWeHelp: [
      {
        title: "Donor reporting automation",
        description:
          "Building reporting from a single dataset so multiple donor formats are generated rather than separately assembled each cycle.",
      },
      {
        title: "Offline-capable field data collection",
        description:
          "Data capture that works without connectivity and syncs when a connection is available, designed for shared devices and rotating staff.",
      },
      {
        title: "Digital and AI capability building",
        description:
          "Training for programme teams. Eric Appiah has delivered corporate AI training for OXFAM Ghana in partnership with Mobile Web Ghana.",
      },
    ],
    relatedServices: ["ai-training", "software-development", "it-consulting", "artificial-intelligence"],
  },
  {
    slug: "retail",
    name: "Retail and E-commerce",
    summary:
      "Online stores, mobile money integration, and customer systems for retailers and distributors.",
    icon: "shopping-bag",
    hasPage: true,
    context:
      "Retail in Ghana runs substantially on mobile money, and any online store that treats card payment as the default will lose most of its customers at checkout. Many retailers sell through WhatsApp and Instagram where orders arrive as messages and are tracked in notebooks, and stock positions differ between the shop floor and whatever system exists. Delivery is typically handled by third parties whose status information never reaches the customer.",
    challenges: [
      "Checkout flows built around cards when customers pay by mobile money.",
      "Orders arriving through WhatsApp and social messages, tracked manually.",
      "Stock positions that differ between the shop, the store room, and the system.",
      "Delivery handled by third parties, leaving customers without status information.",
    ],
    howWeHelp: [
      {
        title: "E-commerce with mobile money",
        description:
          "Online stores with mobile money integrated as a first-class payment method alongside cards, because that is how your customers actually pay.",
      },
      {
        title: "Order and inventory systems",
        description:
          "Bringing social and messaging orders into one place with stock, so the position is current rather than reconstructed.",
      },
      {
        title: "Customer engagement automation",
        description:
          "Automated order confirmation, delivery updates, and follow-up so customers are informed without someone messaging each one.",
      },
    ],
    relatedServices: ["web-development", "digital-marketing", "software-development", "artificial-intelligence"],
  },
  {
    slug: "construction",
    name: "Construction and Real Estate",
    summary:
      "Project documentation, site reporting, and property systems for contractors and developers.",
    icon: "building-2",
    hasPage: true,
    context:
      "Construction businesses carry risk in their documentation: variations agreed verbally on site, progress recorded in photographs on individual phones, and certification evidence assembled when a payment application is due. Contractors work to programme and certification milestones where delay carries direct financial consequence, and disputes are settled on the strength of records that were never systematically kept. Property developers face a separate problem — sales and client communication run on spreadsheets and personal relationships.",
    challenges: [
      "Site progress recorded on individual phones, never consolidated into project records.",
      "Variations and instructions agreed verbally, disputed later without documentation.",
      "Payment applications delayed while supporting evidence is assembled retrospectively.",
      "Property sales pipelines tracked in spreadsheets, with client follow-up depending on memory.",
    ],
    howWeHelp: [
      {
        title: "Site reporting and documentation",
        description:
          "Structured capture of site progress, instructions, and variations, so the record exists when a payment application or dispute needs it.",
      },
      {
        title: "Project documentation systems",
        description:
          "A single place for drawings, correspondence, and certification evidence, accessible from site rather than only from the office.",
      },
      {
        title: "Property sales and client systems",
        description:
          "CRM implementation for developers and agents, so follow-up happens by process rather than by recollection.",
      },
    ],
    relatedServices: ["software-development", "it-consulting", "web-development", "it-support"],
  },
  {
    slug: "agriculture",
    name: "Agriculture and Agribusiness",
    summary:
      "Farmer data, traceability, and market systems for agribusinesses, cooperatives, and exporters.",
    icon: "sprout",
    hasPage: true,
    context:
      "Agribusiness in Ghana operates across dispersed smallholder networks where connectivity is poor, literacy varies, and the primary device is a basic phone. Export markets — cocoa above all, and increasingly horticulture — impose traceability and due diligence requirements, with the EU Deforestation Regulation demanding farm-level origin data that many supply chains cannot currently produce. Aggregators hold farmer relationships in field officers' heads and paper records, which makes both traceability and finance difficult.",
    challenges: [
      "Farm-level traceability data required by export markets but not captured at source.",
      "Farmer records held by individual field officers on paper, lost when staff leave.",
      "Poor connectivity and basic handsets ruling out most conventional data collection.",
      "Input distribution and payment tracked manually across large, dispersed farmer networks.",
    ],
    howWeHelp: [
      {
        title: "Farmer and traceability data systems",
        description:
          "Farm-level data capture built for offline field conditions and basic devices, producing the origin records export compliance requires.",
      },
      {
        title: "Aggregation and payment tracking",
        description:
          "Systems that track input distribution, deliveries, and payments across dispersed farmer networks without depending on individual field officers.",
      },
      {
        title: "Digital capability for field teams",
        description:
          "Training designed for field officers and cooperative staff, pitched at the actual skill level of the people who will use the system.",
      },
    ],
    relatedServices: ["software-development", "ai-training", "it-consulting", "artificial-intelligence"],
  },
  {
    slug: "hospitality",
    name: "Hospitality and Tourism",
    summary:
      "Booking systems, online presence, and guest experience for hotels, lodges, and tour operators.",
    icon: "bed-double",
    hasPage: true,
    context:
      "Hotels and tour operators in Ghana compete for international bookings largely through third-party channels that take a substantial commission on every reservation, while direct booking depends on a website that loads quickly for someone browsing from abroad. Guest reviews carry disproportionate weight in this sector, and the operational reality — front desk, housekeeping, and reservations — is frequently coordinated by phone and WhatsApp. Seasonality makes staffing and forecasting genuinely difficult.",
    challenges: [
      "Bookings concentrated on third-party channels that take commission on every reservation.",
      "Websites too slow or unconvincing to convert direct international bookings.",
      "Front desk, housekeeping, and reservations coordinated informally by phone and messaging.",
      "Review reputation driving revenue, with no systematic process for requesting or responding.",
    ],
    howWeHelp: [
      {
        title: "Direct booking websites",
        description:
          "Fast, credible websites with direct booking, built to convert international visitors and reduce dependence on commission-taking channels.",
      },
      {
        title: "Reservation and operations systems",
        description:
          "Bringing reservations, availability, and housekeeping coordination into one system rather than several messaging threads.",
      },
      {
        title: "Reputation and guest engagement",
        description:
          "Automated review requests, response workflows, and guest follow-up, so reputation is managed as a process rather than reactively.",
      },
    ],
    relatedServices: ["web-development", "digital-marketing", "software-development", "it-support"],
  },
];

export function getIndustry(slug: string): Industry | undefined {
  return industries.find((industry) => industry.slug === slug);
}

export const industriesWithPages: Industry[] = industries.filter((i) => i.hasPage);
