import { describe, expect, it } from "vitest";
import { serviceSchema } from "@/content/schema";
import { services, getService } from "@/content/services";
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
      expect(
        result.success,
        `${service.slug}: ${JSON.stringify(result.error?.issues)}`,
      ).toBe(true);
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
