import { describe, expect, it } from "vitest";
import {
  serviceSchema,
  industrySchema,
  engagementSchema,
  credentialSchema,
  projectSchema,
  courseSchema,
} from "@/content/schema";
import { services, getService } from "@/content/services";
import { industries, getIndustry, industriesWithPages } from "@/content/industries";
import { credentials, awards } from "@/content/credentials";
import { engagements } from "@/content/engagements";
import { projects, liveSites, caseStudies, allWork } from "@/content/projects";
import { courses } from "@/content/courses";
import { siteConfig } from "@/content/site";

describe("site config", () => {
  it("exposes the site domain", () => {
    expect(siteConfig.domain).toBe("aitsapp.com");
  });
});

describe("serviceSchema", () => {
  const valid = {
    slug: "cybersecurity",
    title: "Cybersecurity",
    summary: "Security assessment, ISO 27001 readiness, and awareness training for organisations.",
    icon: "shield",
    capabilities: [{ title: "Security Assessment", description: "Review of systems and controls." }],
    outcomes: ["Documented control gaps against ISO 27001."],
    faqs: [{ question: "Do you certify us?", answer: "We prepare you for audit." }],
    ctaLabel: "Discuss your security posture",
  };

  it("accepts a well-formed service", () => {
    expect(serviceSchema.safeParse(valid).success).toBe(true);
  });

  it("rejects a service with an empty capabilities list", () => {
    expect(serviceSchema.safeParse({ ...valid, capabilities: [] }).success).toBe(false);
  });

  it("rejects a slug that is not URL-safe", () => {
    expect(serviceSchema.safeParse({ ...valid, slug: "Cyber Security" }).success).toBe(false);
  });
});

describe("services content", () => {
  it("has exactly 8 services", () => {
    expect(services).toHaveLength(8);
  });

  it("every service passes the schema", () => {
    for (const service of services) {
      const result = serviceSchema.safeParse(service);
      expect(result.success, `${service.slug}: ${JSON.stringify(result.error?.issues)}`).toBe(true);
    }
  });

  it("has unique slugs", () => {
    const slugs = services.map((s) => s.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("looks up by slug", () => {
    expect(getService("cybersecurity")?.title).toBe("Cybersecurity");
    expect(getService("nonexistent")).toBeUndefined();
  });
});

describe("industries content", () => {
  it("has 13 industries", () => {
    expect(industries).toHaveLength(13);
  });

  it("every industry passes the schema", () => {
    for (const industry of industries) {
      const result = industrySchema.safeParse(industry);
      expect(result.success, `${industry.slug}: ${JSON.stringify(result.error?.issues)}`).toBe(true);
    }
  });

  it("every relatedServices slug refers to a real service", () => {
    const known = new Set(services.map((s) => s.slug));
    for (const industry of industries) {
      for (const ref of industry.relatedServices) {
        expect(known.has(ref), `${industry.slug} references unknown service ${ref}`).toBe(true);
      }
    }
  });

  /**
   * Spec section 3 mitigation against thin duplicate sector pages. This
   * catches copy-paste, not shallowness — a human still has to read them.
   */
  it("industry context text is distinct across sectors", () => {
    const contexts = industries.map((i) => i.context);
    expect(new Set(contexts).size).toBe(contexts.length);
  });

  it("industry challenges are distinct across sectors", () => {
    const allChallenges = industries.flatMap((i) => i.challenges);
    expect(new Set(allChallenges).size).toBe(allChallenges.length);
  });

  it("exposes only pages flagged hasPage", () => {
    expect(industriesWithPages.every((i) => i.hasPage)).toBe(true);
  });

  it("looks up by slug", () => {
    expect(getIndustry("mining")?.name).toBe("Mining");
  });
});

describe("credentials content", () => {
  it("every credential passes the schema", () => {
    for (const c of credentials) {
      expect(credentialSchema.safeParse(c).success, c.title).toBe(true);
    }
  });

  it("includes the three awards", () => {
    expect(awards).toHaveLength(3);
    expect(awards.every((a) => a.kind === "award")).toBe(true);
  });
});

describe("engagements content", () => {
  it("every engagement passes the schema", () => {
    for (const e of engagements) {
      const result = engagementSchema.safeParse(e);
      expect(result.success, `${e.title}: ${JSON.stringify(result.error?.issues)}`).toBe(true);
    }
  });

  it("records at least 40 engagements", () => {
    expect(engagements.length).toBeGreaterThanOrEqual(40);
  });

  /**
   * SPEC SECTION 1, BINDING. These organisations were engaged through a
   * delivery partner and must never be presented as direct AITS clients.
   * If this test fails, the site is making a false claim — fix the data,
   * not the test.
   */
  it("attributes partner-delivered engagements correctly", () => {
    const mustHavePartner = [
      "OXFAM Ghana",
      "St. Gamel and St. Kathryn Hospital",
      "Anagkazo Bible and Ministry Training College",
    ];
    for (const org of mustHavePartner) {
      const matches = engagements.filter((e) => e.organisation === org);
      expect(matches.length, `no engagement found for ${org}`).toBeGreaterThan(0);
      for (const match of matches) {
        expect(match.partner, `${org} must record a delivery partner`).not.toBeNull();
      }
    }
  });
});

describe("projects content", () => {
  it("every project passes the schema", () => {
    for (const p of allWork) {
      const result = projectSchema.safeParse(p);
      expect(result.success, `${p.slug}: ${JSON.stringify(result.error?.issues)}`).toBe(true);
    }
  });

  it("has unique slugs across live sites and case studies", () => {
    const slugs = allWork.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("every live site URL is absolute and uses http(s)", () => {
    for (const p of liveSites) {
      expect(p.url, p.slug).toMatch(/^https?:\/\//);
    }
  });

  it("live sites carry a URL; case studies carry a challenge", () => {
    for (const p of liveSites) expect(p.url, `${p.slug} needs a URL`).not.toBeNull();
    for (const p of caseStudies) expect(p.challenge, `${p.slug} needs a challenge`).not.toBeNull();
  });

  it("anonymised case studies do not name a client", () => {
    for (const p of allWork.filter((c) => !c.clientNamed)) {
      expect(p.title.toLowerCase()).not.toMatch(/ltd|limited|plc|inc\b/);
    }
  });

  /**
   * SPEC SECTION 1, BINDING: no invented metrics. A percentage claim
   * attached to an unnamed, unverifiable client is the exact failure mode
   * that gets a consultancy caught out by a technical buyer.
   */
  it("outcomes contain no numeric claims unless the client is named and verified", () => {
    for (const p of allWork.filter((x) => !x.clientNamed)) {
      for (const outcome of p.outcomes) {
        expect(outcome, `unverifiable metric in ${p.slug}: "${outcome}"`).not.toMatch(/\d+\s?%/);
      }
    }
  });
});

describe("courses content", () => {
  it("every course passes the schema", () => {
    for (const c of courses) {
      const result = courseSchema.safeParse(c);
      expect(result.success, `${c.slug}: ${JSON.stringify(result.error?.issues)}`).toBe(true);
    }
  });

  it("has unique slugs", () => {
    const slugs = courses.map((c) => c.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});
