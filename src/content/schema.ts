import { z } from "zod";

const slug = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "must be a lowercase URL-safe slug");

export const serviceSchema = z.object({
  slug,
  title: z.string().min(2),
  summary: z.string().min(40).max(200),
  icon: z.string().min(1),
  capabilities: z
    .array(
      z.object({
        title: z.string().min(2),
        description: z.string().min(10),
      }),
    )
    .min(1),
  outcomes: z.array(z.string().min(10)).min(1),
  faqs: z.array(
    z.object({
      question: z.string().min(5),
      answer: z.string().min(10),
    }),
  ),
  ctaLabel: z.string().min(3),
});

export const industrySchema = z.object({
  slug,
  name: z.string().min(2),
  summary: z.string().min(40).max(220),
  icon: z.string().min(1),
  hasPage: z.boolean(),
  context: z.string().min(80),
  challenges: z.array(z.string().min(15)).min(3),
  howWeHelp: z
    .array(
      z.object({
        title: z.string().min(2),
        description: z.string().min(20),
      }),
    )
    .min(2),
  relatedServices: z.array(slug).min(1),
});

/**
 * `partner` records the organisation the work was delivered through.
 *
 * Engagements delivered via Mobile Web Ghana and similar partners must not
 * be presented as direct AITS client relationships. See spec section 1.
 */
export const engagementSchema = z.object({
  title: z.string().min(5),
  organisation: z.string().min(2),
  partner: z.string().min(2).nullable(),
  role: z.enum(["trainer", "speaker", "both"]),
  date: z.string().regex(/^\d{4}-\d{2}$/, "must be YYYY-MM"),
});

export const credentialSchema = z.object({
  kind: z.enum(["degree", "certification", "award"]),
  title: z.string().min(3),
  issuer: z.string().min(2),
  year: z.number().int().min(2000).max(2100),
});

export const projectSchema = z.object({
  slug,
  title: z.string().min(3),
  kind: z.enum(["live-site", "case-study"]),
  sector: z.string().min(2),
  summary: z.string().min(40),
  url: z.string().url().nullable(),
  clientNamed: z.boolean(),
  challenge: z.string().nullable(),
  approach: z.string().nullable(),
  outcomes: z.array(z.string().min(10)),
  technologies: z.array(z.string().min(1)),
});

export const courseSchema = z.object({
  slug,
  title: z.string().min(3),
  audience: z.string().min(5),
  format: z.enum(["in-person", "virtual", "hybrid"]),
  duration: z.string().min(3),
  summary: z.string().min(40),
  modules: z.array(z.string().min(5)).min(3),
});

export type Service = z.infer<typeof serviceSchema>;
export type Industry = z.infer<typeof industrySchema>;
export type Engagement = z.infer<typeof engagementSchema>;
export type Credential = z.infer<typeof credentialSchema>;
export type Project = z.infer<typeof projectSchema>;
export type Course = z.infer<typeof courseSchema>;
