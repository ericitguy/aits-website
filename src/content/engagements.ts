import type { Engagement } from "./schema";

/**
 * Training and speaking record.
 *
 * ATTRIBUTION IS LOAD-BEARING HERE. The `partner` field records the
 * organisation the work was delivered through. Where the CV names a
 * delivering organisation, it goes in `partner` and the site renders
 * "in partnership with X". Where Eric was engaged directly, `partner`
 * is null.
 *
 * These organisations are NOT AITS clients and must never be presented
 * as such. See spec section 1. When in doubt, set the partner —
 * over-attributing is safe, under-attributing is not.
 */
export const engagements: Engagement[] = [
  {
    title: "AI Training for Obuasi Sustainability Staff",
    organisation: "AngloGold Ashanti Ghana",
    partner: null,
    role: "trainer",
    date: "2026-07",
  },
  {
    title: "AI and Digital Skills for SMEs",
    organisation: "AngloGold Ashanti Ghana",
    partner: null,
    role: "trainer",
    date: "2026-06",
  },
  {
    title: "AI and Digital Skills for Media Practitioners",
    organisation: "AngloGold Ashanti Ghana",
    partner: null,
    role: "trainer",
    date: "2026-06",
  },
  {
    title: "AI and Digital Skills for Young Innovators",
    organisation: "AngloGold Ashanti Ghana",
    partner: null,
    role: "trainer",
    date: "2026-06",
  },
  {
    title: "Global Professional Fellowship in Green Urban Innovation and Resilient Entrepreneurship",
    organisation: "Global Ambassadors of Sustainability",
    partner: null,
    role: "speaker",
    date: "2026-06",
  },
  {
    title: "Corporate AI Training for Management and Staff",
    organisation: "St. Gamel and St. Kathryn Hospital",
    partner: "Mobile Web Ghana",
    role: "trainer",
    date: "2026-06",
  },
  {
    title: "AI and Digital Marketing for SMEs",
    organisation: "AngloGold Ashanti Ghana",
    partner: null,
    role: "trainer",
    date: "2026-05",
  },
  {
    title: "AI Training Masterclass for Professionals",
    organisation: "Africa Institute of Skills, Leadership and Innovation",
    partner: null,
    role: "trainer",
    date: "2026-05",
  },
  {
    title: "AI Training Masterclass for Managers",
    organisation: "Africa Business & Innovation School",
    partner: null,
    role: "trainer",
    date: "2026-05",
  },
  {
    title: "Introduction to AI",
    organisation: "YOVAC Accra",
    partner: null,
    role: "speaker",
    date: "2026-05",
  },
  {
    title: "AI Masterclass Training",
    organisation: "Anagkazo Bible and Ministry Training College",
    partner: "Mobile Web Ghana",
    role: "trainer",
    date: "2026-03",
  },
  {
    title: "AI Training for Professionals",
    organisation: "Mobile Web Ghana",
    partner: "Mobile Web Ghana",
    role: "trainer",
    date: "2026-03",
  },
  {
    title: "Leading the Market with AI",
    organisation: "Ghana Institute of Management and Public Administration",
    partner: null,
    role: "trainer",
    date: "2026-02",
  },
  {
    title: "AI and Jobs: The Skills You Need Now",
    organisation: "US Embassy Ghana American Spaces",
    partner: "Mobile Web Ghana",
    role: "speaker",
    date: "2026-02",
  },
  {
    title: "Leading the Market with AI",
    organisation: "Oxford Africa Women Leadership Institute",
    partner: null,
    role: "trainer",
    date: "2026-01",
  },
  {
    title: "AI Masterclass for Engineers",
    organisation: "Mac Partners Mining Ltd",
    partner: null,
    role: "trainer",
    date: "2026-01",
  },
  {
    title: "AI Tools Training for Headteachers",
    organisation: "US Embassy Ghana American Spaces",
    partner: "Mobile Web Ghana",
    role: "trainer",
    date: "2025-11",
  },
  {
    title: "AI Tools to Make Learning and Teaching Easier",
    organisation: "US Embassy Ghana American Spaces",
    partner: "Mobile Web Ghana",
    role: "speaker",
    date: "2025-10",
  },
  {
    title: "Corporate AI Preparedness, IPRA Conference",
    organisation: "Institute of Public Relations",
    partner: null,
    role: "speaker",
    date: "2025-10",
  },
  {
    title: "Pan African AI Summit",
    organisation: "Alpha Vecta Technologies",
    partner: null,
    role: "speaker",
    date: "2025-09",
  },
  {
    title: "Harnessing AI for Career Growth and Business Success",
    organisation: "Zed FM",
    partner: null,
    role: "speaker",
    date: "2025-09",
  },
  {
    title: "Corporate AI Training",
    organisation: "OXFAM Ghana",
    partner: "Mobile Web Ghana",
    role: "trainer",
    date: "2026-08",
  },
  {
    title: "Entrepreneurship Series: Content Creation and Monetization Strategies",
    organisation: "US Embassy Ghana American Spaces",
    partner: "Mobile Web Ghana",
    role: "speaker",
    date: "2025-08",
  },
  {
    title: "Equipping the Next Generation: Youth and AI for the SDGs",
    organisation: "US Embassy Ghana American Spaces",
    partner: "Mobile Web Ghana",
    role: "speaker",
    date: "2025-08",
  },
  {
    title: "ESG Education at The ESG Summit 2025, Uganda",
    organisation: "Capital One Group",
    partner: null,
    role: "speaker",
    date: "2025-06",
  },
  {
    title: "Can AI Support Health and Safety at Work",
    organisation: "Zen FM",
    partner: null,
    role: "speaker",
    date: "2025-04",
  },
  {
    title: "Leveraging AI to Combat Climate Change, Ghana AI Summit and Awards",
    organisation: "Deloitte and Knowledge Innovations",
    partner: null,
    role: "speaker",
    date: "2025-03",
  },
  {
    title: "13th International Talk: Green Business, Sustainability and Climate Action",
    organisation: "Global Ambassadors of Sustainability",
    partner: null,
    role: "speaker",
    date: "2025-03",
  },
  {
    title: "Boost Your Efficiency: AI-Powered Productivity Tools for 2025",
    organisation: "US Embassy Ghana American Spaces",
    partner: null,
    role: "speaker",
    date: "2025-01",
  },
  {
    title: "How to Leverage AI to Combat Climate Change",
    organisation: "US Embassy Ghana American Spaces",
    partner: null,
    role: "speaker",
    date: "2025-01",
  },
  {
    title: "How to Find Green Business Opportunities",
    organisation: "US Embassy Ghana American Spaces",
    partner: null,
    role: "speaker",
    date: "2024-12",
  },
  {
    title: "Elections 2024: Information Literacy and the Christian Voter",
    organisation: "Advocate for Christ Ghana and Media Gate",
    partner: null,
    role: "speaker",
    date: "2024-11",
  },
  {
    title: "AI Tools for Content Creation and Monetization",
    organisation: "Mobile Web Ghana",
    partner: "Mobile Web Ghana",
    role: "speaker",
    date: "2024-10",
  },
  {
    title: "Using AI Tools for Efficient and Effective Content Creation",
    organisation: "US Embassy Ghana American Spaces",
    partner: null,
    role: "speaker",
    date: "2024-10",
  },
  {
    title: "Monetizing Social Media Platforms: Strategies for Sustainable Revenue",
    organisation: "US Embassy Ghana American Spaces",
    partner: "Mobile Web Ghana",
    role: "speaker",
    date: "2024-07",
  },
  {
    title: "Senior IT Leaders Combating Climate Change Conference",
    organisation: "CXO Portals UK",
    partner: null,
    role: "speaker",
    date: "2024-06",
  },
  {
    title: "AI for Business Growth",
    organisation: "US Embassy Ghana American Spaces",
    partner: null,
    role: "both",
    date: "2024-03",
  },
  {
    title: "AI for Productivity",
    organisation: "Mobile Web Ghana",
    partner: "Mobile Web Ghana",
    role: "both",
    date: "2024-01",
  },
  {
    title: "Leveraging AI Tools for Productivity, Africa Digital Skills Conference",
    organisation: "Africa Digital Skills Conference",
    partner: null,
    role: "both",
    date: "2023-01",
  },
  {
    title: "Entrepreneurship, Africa Digital Skills Conference",
    organisation: "Africa Digital Skills Conference",
    partner: null,
    role: "both",
    date: "2022-01",
  },
  {
    title: "Cybersecurity, Africa Digital Skills Conference",
    organisation: "Africa Digital Skills Conference",
    partner: null,
    role: "both",
    date: "2021-01",
  },
  {
    title: "Cybersecurity, Africa Digital Skills Conference",
    organisation: "Africa Digital Skills Conference",
    partner: null,
    role: "both",
    date: "2020-01",
  },
];

export const engagementCount: number = engagements.length;

/** Distinct organisations, for the "who we have trained" summary. */
export const engagementOrganisations: string[] = Array.from(
  new Set(engagements.map((e) => e.organisation)),
).sort();

export interface OrganisationSummary {
  organisation: string;
  /** Delivery partners, where the work was not engaged directly. */
  partners: string[];
  count: number;
}

/**
 * Organisations trained or spoken for, with delivery partners preserved.
 *
 * The `partners` array is what keeps this list honest: rendering these
 * names without it would present them as AITS clients, which they are
 * not. See spec section 1.
 */
export const organisationSummaries: OrganisationSummary[] = Array.from(
  engagements.reduce((map, engagement) => {
    const existing = map.get(engagement.organisation) ?? {
      organisation: engagement.organisation,
      partners: [] as string[],
      count: 0,
    };
    existing.count += 1;
    if (engagement.partner && !existing.partners.includes(engagement.partner)) {
      existing.partners.push(engagement.partner);
    }
    map.set(engagement.organisation, existing);
    return map;
  }, new Map<string, OrganisationSummary>()),
)
  .map(([, value]) => value)
  .sort((a, b) => b.count - a.count || a.organisation.localeCompare(b.organisation));
