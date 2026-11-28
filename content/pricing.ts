/** Owner-confirmed typical prices. Final numbers come from the discovery sprint. */
export const PRICE = {
  discovery: "$5,000 fixed fee, credited toward the build",
  discoveryDuration: "2 weeks",
  build: "Typically $25,000 to $150,000",
  mvp: "Typically $40,000 to $150,000",
  internalTool: "Typically $25,000 to $100,000",
  care: "From $1,500 per month",
  careHours: "Higher tiers add developer hours, scoped in discovery",
  dedicated: "From $12,000 per month",
  websites: "Typically $15,000 to $40,000",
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
  { name: "Care plan", href: "/services/care-plans", how: "Monthly subscription for hosting, monitoring, updates and reserved hours", price: PRICE.care, commitment: "3-month minimum, then 30 days' notice" },
  { name: "Dedicated capacity", href: "/services/dedicated-team", how: "Monthly retainer for reserved senior engineering time", price: PRICE.dedicated, commitment: "3-month minimum, then 30 days' notice" },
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
