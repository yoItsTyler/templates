import { z } from "zod";

export const PROJECT_TYPES = [
  "SaaS product or MVP",
  "Internal tool or dashboard",
  "Customer portal or integration",
  "Care plan for existing software",
  "Marketing website",
  "Not sure yet",
] as const;
export const BUDGETS = ["Under $25k", "$25k–$75k", "$75k–$150k", "$150k+", "Not sure"] as const;
export const TIMELINES = ["Within 1 month", "1–3 months", "3–6 months", "6+ months", "Just exploring"] as const;
export const SOURCE_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "referrer"] as const;

export const LIMITS = { name: 100, email: 254, company: 120, message: 2000, source: 100 } as const;

const text = (max: number) => z.string().trim().min(1, "This field is required.").max(max, `Use ${max} characters or fewer.`);

/** Fields as submitted from the form. `website` is the honeypot and is never stored. */
export const leadFormSchema = z.object({
  name: text(LIMITS.name),
  email: z.string().trim().max(LIMITS.email, "Email is too long.").pipe(z.email("Enter a valid work email address.")),
  company: text(LIMITS.company),
  projectType: z.enum(PROJECT_TYPES, "Choose a project type."),
  budget: z.enum(BUDGETS, "Choose a budget range."),
  timeline: z.enum(TIMELINES, "Choose a timeline."),
  message: z.string().trim().max(LIMITS.message, `Use ${LIMITS.message} characters or fewer.`),
  website: z.string().max(0).optional(),
});
export type LeadForm = z.infer<typeof leadFormSchema>;

export const sourceSchema = z.partialRecord(z.enum(SOURCE_KEYS), z.string().max(LIMITS.source));
export type LeadSource = z.infer<typeof sourceSchema>;

/** Stored document (minus createdAt, which the server sets). */
export const leadDocSchema = leadFormSchema.omit({ website: true }).extend({ source: sourceSchema });

/** UTM params and referrer host only; never full URLs or paths. */
export function buildSource(search: string, referrer: string): LeadSource {
  const out: LeadSource = {};
  const params = new URLSearchParams(search);
  for (const k of SOURCE_KEYS) {
    const v = k === "referrer" ? "" : params.get(k);
    if (v) out[k] = v.slice(0, LIMITS.source);
  }
  try {
    if (referrer) out.referrer = new URL(referrer).hostname.slice(0, LIMITS.source);
  } catch {
    /* ignore malformed referrer */
  }
  return out;
}
