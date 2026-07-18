import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name").max(100),
  email: z.string().email("Please enter a valid email address"),
  organisation: z.string().max(120).optional().or(z.literal("")),
  service: z.string().min(1, "Please select a service"),
  message: z
    .string()
    .min(20, "Please tell us a little more — at least 20 characters")
    .max(4000),
  /**
   * Honeypot. Bots fill hidden fields; humans never see this one, so any
   * value at all means the submission is automated.
   */
  website: z.literal(""),
});

export type ContactInput = z.infer<typeof contactSchema>;
