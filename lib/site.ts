export const SITE_URL = "https://lunevista.com"; // [VERIFY: domain still owned and pointed at Firebase]
export const SITE_NAME = "Lune Vista";
export const CALENDLY_URL = "https://calendly.com/lunevista/consultation";

export type NavGroup = "primary" | "services";

export interface Route {
  path: string;
  /** <title>, max 60 chars, includes brand */
  title: string;
  /** visible H1 */
  h1: string;
  /** short label for nav and breadcrumbs */
  label: string;
  /** meta description, 140-160 chars */
  description: string;
  nav?: NavGroup;
  /** breadcrumb parent path; omitted only for "/" */
  parent?: string;
  /** adds Service JSON-LD */
  service?: boolean;
}

export const routes: readonly Route[] = [
  {
    path: "/",
    title: "Lune Vista | Custom Software & SaaS Development",
    h1: "Custom software and SaaS development for growing companies",
    label: "Home",
    description:
      "Lune Vista is a Louisville, KY studio building custom SaaS products and internal software for US startups and mid-size companies, from discovery to care plan.",
  },
  {
    path: "/services",
    title: "Custom Software & SaaS Services | Lune Vista",
    h1: "Software development services",
    label: "Services",
    description:
      "Custom SaaS development, internal tools and integrations, discovery sprints, care plans, dedicated developer capacity and websites for software companies.",
    nav: "primary",
    parent: "/",
  },
  {
    path: "/services/saas-development",
    title: "Custom SaaS & MVP Development | Lune Vista",
    h1: "Custom SaaS and MVP development",
    label: "SaaS development",
    description:
      "Build a multi-tenant SaaS product or MVP with Lune Vista: scoped through a discovery sprint, built in TypeScript, React, Next.js and Firebase, then maintained.",
    nav: "services",
    parent: "/services",
    service: true,
  },
  {
    path: "/services/custom-software",
    title: "Custom Internal Tools & Business Software | Lune Vista",
    h1: "Custom software, internal tools and integrations",
    label: "Custom software",
    description:
      "Internal tools, dashboards, customer portals, system integrations and AI automation built around how your team already works, by Lune Vista in Louisville, KY.",
    nav: "services",
    parent: "/services",
    service: true,
  },
  {
    path: "/services/discovery-sprint",
    title: "Software Discovery Sprint | Lune Vista",
    h1: "Discovery sprint: scope, architecture and estimate",
    label: "Discovery sprint",
    description:
      "A paid, fixed-fee first step that turns a software idea into a scoped plan, an architecture and an estimate you can use to decide, budget or hand to any team.",
    nav: "services",
    parent: "/services",
    service: true,
  },
  {
    path: "/services/care-plans",
    title: "Software Care Plans & Maintenance | Lune Vista",
    h1: "Care plans: monthly software support",
    label: "Care plans",
    description:
      "Monthly care plans cover hosting, monitoring, updates and reserved developer hours so the software Lune Vista builds for you keeps running and improving.",
    nav: "services",
    parent: "/services",
    service: true,
  },
  {
    path: "/services/dedicated-team",
    title: "Fractional CTO & Dedicated Developers | Lune Vista",
    h1: "Fractional CTO and dedicated developer capacity",
    label: "Dedicated team",
    description:
      "Retain senior engineering capacity by the month: technical leadership, architecture review and hands-on development without the cost of a full in-house team.",
    nav: "services",
    parent: "/services",
    service: true,
  },
  {
    path: "/services/websites",
    title: "Websites for Software Companies | Lune Vista",
    h1: "High-end websites for software companies",
    label: "Websites",
    description:
      "Fast, accessible marketing sites for software companies, built with technical SEO and answer-engine optimization so search and AI tools can find and cite you.",
    nav: "services",
    parent: "/services",
    service: true,
  },
  {
    path: "/pricing",
    title: "How Much Does Custom Software Cost? | Lune Vista",
    h1: "How much does custom software cost?",
    label: "Pricing",
    description:
      "Engagement models and price ranges for custom software: paid discovery sprint, build, monthly care plan and dedicated capacity, and what drives cost.",
    nav: "primary",
    parent: "/",
  },
  {
    path: "/process",
    title: "Our Software Development Process | Lune Vista",
    h1: "How we build software, step by step",
    label: "Process",
    description:
      "How a Lune Vista engagement works: discovery sprint, build, launch and care plan, with the deliverables you receive at each phase and the decisions you own.",
    nav: "primary",
    parent: "/",
  },
  {
    path: "/locations/louisville",
    title: "Custom Software Development in Louisville, KY | Lune Vista",
    h1: "Custom software development in Louisville, Kentucky",
    label: "Louisville",
    description:
      "Lune Vista is a Louisville, Kentucky software studio building custom SaaS and business software for local and US companies, with remote-first delivery.",
    parent: "/",
    service: true,
  },
  {
    path: "/about",
    title: "About Lune Vista | Louisville Software Studio",
    h1: "About Lune Vista",
    label: "About",
    description:
      "Meet the founders of Lune Vista, a Louisville, KY software studio, and read how we think about scoping, building and maintaining software for our clients.",
    nav: "primary",
    parent: "/",
  },
  {
    path: "/contact",
    title: "Contact Lune Vista | Start a Software Project",
    h1: "Start a software project",
    label: "Contact",
    description:
      "Tell Lune Vista about your project, budget range and timeline, then book a consultation. We reply to qualified enquiries from US startups and companies.",
    nav: "primary",
    parent: "/",
  },
  {
    path: "/privacy",
    title: "Privacy Policy | Lune Vista",
    h1: "Privacy policy",
    label: "Privacy",
    description:
      "How Lune Vista handles the data you send through the contact form, Google Analytics 4 measurement and Calendly bookings, and how to ask us to delete it.",
    parent: "/",
  },
];

export const getRoute = (path: string): Route => {
  const r = routes.find((x) => x.path === path);
  if (!r) throw new Error(`Route not registered in lib/site.ts: ${path}`);
  return r;
};

export const routesIn = (group: NavGroup): Route[] => routes.filter((r) => r.nav === group);

/** Ancestors from root to the route itself. */
export const trail = (path: string): Route[] => {
  const out: Route[] = [];
  for (let r: Route | undefined = getRoute(path); r; r = r.parent ? getRoute(r.parent) : undefined) out.unshift(r);
  return out;
};
