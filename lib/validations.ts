import { z } from "zod";

export const waitlistSchema = z.object({
  email: z.string().email("Invalid email address"),
  source: z.string().optional().default("landing"),
  utm_source: z.string().optional(),
  utm_medium: z.string().optional(),
  utm_campaign: z.string().optional(),
});

export type WaitlistInput = z.infer<typeof waitlistSchema>;
