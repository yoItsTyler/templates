/** Price placeholders. Replace each [VERIFY] with the owner-confirmed figure; never invent numbers. */
export const PRICE = {
  discovery: "[VERIFY: discovery sprint fixed fee]",
  discoveryDuration: "[VERIFY: discovery sprint length in weeks]",
  build: "[VERIFY: typical build price range]",
  mvp: "[VERIFY: typical MVP build price range]",
  internalTool: "[VERIFY: typical internal tool build price range]",
  care: "[VERIFY: care plan monthly price]",
  careHours: "[VERIFY: developer hours included per care plan tier]",
  dedicated: "[VERIFY: dedicated capacity monthly price]",
  websites: "[VERIFY: marketing website price range]",
} as const;

export interface Model {
  name: string;
  href: string;
  how: string;
  price: string;
  commitment: string;
}

export const models: Model[] = [
  { name: "Discovery sprint", href: "/services/discovery-sprint", how: "Fixed fee, paid up front or in two parts", price: PRICE.discovery, commitment: "One-off, no obligation to build with us" },
  { name: "Build phases", href: "/services/saas-development", how: "Fixed scope and fixed price per phase, set by the discovery estimate", price: PRICE.build, commitment: "Phase by phase; you can stop between phases" },
  { name: "Care plan", href: "/services/care-plans", how: "Monthly subscription for hosting, monitoring, updates and reserved hours", price: PRICE.care, commitment: "Monthly [VERIFY: minimum term and notice period]" },
  { name: "Dedicated capacity", href: "/services/dedicated-team", how: "Monthly retainer for reserved senior engineering time", price: PRICE.dedicated, commitment: "Monthly [VERIFY: minimum term and notice period]" },
  { name: "Websites", href: "/services/websites", how: "Fixed price per site", price: PRICE.websites, commitment: "One-off, optional care plan" },
];

export const costDrivers: string[] = [
  "Number of user roles and the permissions each one needs.",
  "Integrations: each outside system (payments, accounting, CRM, email) adds design, build and test work.",
  "Data migration from spreadsheets or an existing system, and how clean that data is.",
  "Compliance needs such as audit trails, data retention rules or financial records.",
  "Billing and money logic: subscriptions, invoices, payouts and tax each add real complexity.",
  "Design depth: a polished customer-facing product costs more than a plain internal tool.",
  "Timeline: compressing a schedule usually means more people working at once.",
];
