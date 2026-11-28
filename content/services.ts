import type { FaqItem } from "@/lib/seo";
import { PRICE, costDrivers, models } from "./pricing";

export interface Extra {
  id: string;
  title: string;
  paras?: string[];
  bullets?: string[];
}
export interface Step {
  name: string;
  text: string;
  deliverable: string;
}
export interface PageContent {
  answer: string;
  factsCaption: string;
  facts: { label: string; value: string }[];
  bestFor: string[];
  notFor: string[];
  stepsTitle: string;
  steps: Step[];
  extras?: Extra[];
  faqs: FaqItem[];
  /** sibling paths to link; hub, /pricing and /contact are added automatically */
  siblings: string[];
}

const STACK = "TypeScript, React, Next.js, Node.js and Firebase / Google Cloud";

export const pages: Record<string, PageContent> = {
  "/services/saas-development": {
    answer: `Lune Vista builds custom SaaS products and MVPs for funded startups and growing companies. We scope the product in a paid discovery sprint, then build it in fixed-scope phases using ${STACK}, with multi-tenant data, billing and permissions designed in from the start.`,
    factsCaption: "SaaS development at a glance",
    facts: [
      { label: "What it is", value: "Design and build of a multi-tenant web product, from MVP to follow-on feature phases" },
      { label: "Best for", value: "Funded startups and companies launching a new software product" },
      { label: "Typical timeline", value: "6 to 10 weeks to first release, after discovery" },
      { label: "Pricing model", value: `Fixed scope and price per phase. MVP range: ${PRICE.mvp}` },
      { label: "What you get", value: "Working software in production, source code in your repository, documentation and a handover session" },
    ],
    bestFor: [
      "You have a defined product idea and budget and want it built by senior engineers.",
      "You need subscriptions, roles, an admin area or financial logic done carefully.",
      "You want to own the code and hosting accounts from day one.",
    ],
    notFor: [
      "You want the lowest possible hourly rate or a quick throwaway prototype.",
      "You have no budget set aside yet. A discovery sprint is the smaller first step.",
      "You need a native mobile app only. We build web products first.",
    ],
    stepsTitle: "How a SaaS build runs",
    steps: [
      { name: "Discovery sprint", text: "We turn the idea into a scope, architecture and estimate.", deliverable: "Scope document, architecture, phased estimate" },
      { name: "Foundation phase", text: "Authentication, tenancy, roles, deployment pipeline and the first vertical slice of the product.", deliverable: "Deployed staging environment with the core flow working" },
      { name: "Feature phases", text: "Each phase has an agreed scope and price. You review working software at the end of every phase.", deliverable: "Tested release and a written changelog" },
      { name: "Launch and handover", text: "Production setup, monitoring, backups and documentation, then a care plan if you want one.", deliverable: "Live product, repository access, runbook" },
    ],
    extras: [
      { id: "built-in", title: "What we build in from the start", bullets: [
        "Tenant isolation and role-based permissions checked on the server for every request.",
        "Money stored in integer minor units, with an audit trail where records matter.",
        "Schema validation at every API boundary and automated tests for each route.",
        "Structured logs, error tracking and basic metrics so problems are visible.",
        "Accessible, responsive interfaces in light and dark themes.",
      ] },
    ],
    faqs: [
      { q: "How much does a custom SaaS product cost?", a: `It depends on scope, and we set the number after a discovery sprint. Our indicative MVP range is ${PRICE.mvp}. The main drivers are roles, integrations, billing logic and data migration, covered on our pricing page.` },
      { q: "How long does it take to build a SaaS MVP?", a: "Timelines depend on scope and are fixed in the discovery estimate. Our typical range is 6 to 10 weeks to a first release after the 2-week discovery sprint. Smaller first releases ship sooner, and later phases add features." },
      { q: "Do I own the code?", a: "Yes. The source code lives in a repository under your account and the hosting runs in cloud accounts you own. Code and IP transfer to you as each phase is paid." },
      { q: "What technology do you use?", a: `We build with ${STACK}. We choose boring, well-supported tools so another team can maintain the product later.` },
      { q: "Can you take over an existing SaaS codebase?", a: "Sometimes. We start with a short code review to judge its condition, and we will tell you if a rebuild or targeted fixes would cost less." },
    ],
    siblings: ["/services/discovery-sprint", "/services/care-plans"],
  },

  "/services/custom-software": {
    answer: `Lune Vista builds internal tools, dashboards, customer portals and system integrations around the way your team already works. We also add practical AI automation, such as document processing and support triage, where it saves measurable time. Work starts with a discovery sprint and is delivered in fixed-scope phases.`,
    factsCaption: "Custom software at a glance",
    facts: [
      { label: "What it is", value: "Internal tools, dashboards, portals, integrations and workflow automation" },
      { label: "Best for", value: "Operations, finance and product teams outgrowing spreadsheets or off-the-shelf tools" },
      { label: "Typical timeline", value: "4 to 8 weeks to first release, after discovery" },
      { label: "Pricing model", value: `Fixed scope and price per phase. Internal tool range: ${PRICE.internalTool}` },
      { label: "What you get", value: "Deployed software, source code, documentation and training for your team" },
    ],
    bestFor: [
      "A process runs on spreadsheets, email and copy-paste, and mistakes are costly.",
      "Your systems do not talk to each other and people re-key data.",
      "Off-the-shelf software fits 70 percent of the job and fails on the rest.",
    ],
    notFor: [
      "A standard product already does the job at a fair price. We will say so.",
      "You want AI features without a defined task or data to work from.",
      "You need a one-day script. Small fixes are better suited to a care plan.",
    ],
    stepsTitle: "How a custom software project runs",
    steps: [
      { name: "Map the workflow", text: "We sit with the people who do the work and document what happens today, including the exceptions.", deliverable: "Workflow map and requirements" },
      { name: "Discovery sprint", text: "We design the system, choose the integrations and estimate the work.", deliverable: "Scope, architecture, phased estimate" },
      { name: "Build in phases", text: "The highest-value part ships first so your team can use it while the rest is built.", deliverable: "Tested releases, reviewed with your team" },
      { name: "Train and hand over", text: "We train users, write documentation and set up monitoring.", deliverable: "Training session, runbook, repository access" },
    ],
    extras: [
      { id: "integrations", title: "System integrations", paras: ["We connect the tools you already pay for so data enters once and flows everywhere it is needed."], bullets: [
        "Payments, accounting, CRM, email and calendar systems through their official APIs.",
        "Webhooks verified by signature, with retries and a log of what was received.",
        "Imports from spreadsheets and exports to the formats your accountant or partners expect.",
      ] },
      { id: "ai", title: "AI automation, kept practical", paras: [
        "We use language models for narrow, checkable tasks, with a person reviewing anything consequential. We do not promise results in advance; we measure against a sample of your real work during discovery.",
      ], bullets: [
        "Document processing: extract fields from invoices, forms or PDFs into structured records for review.",
        "Support triage: categorise and route incoming requests, and draft replies for a person to approve.",
        "Internal search: ask questions across your company documents, with answers that link to the source file.",
      ] },
    ],
    faqs: [
      { q: "What kinds of internal tools do you build?", a: "We build dashboards, admin panels, approval workflows, customer portals and reporting tools. Each is designed around the roles and decisions in your process rather than a generic template." },
      { q: "Can you integrate with the software we already use?", a: "Usually yes, if the system offers an API or a data export. We check this during the discovery sprint and flag any system that cannot be connected reliably." },
      { q: "How do you use AI in business software?", a: "We apply language models to specific tasks like extracting data from documents, triaging requests and searching internal files. A person reviews consequential outputs, and we test the approach on a sample of your data first." },
      { q: "Is my company data sent to AI providers?", a: "Only if the design requires it. You approve the provider before any data is sent. We use business or API tiers whose terms exclude training on your data, and for sensitive data we can run open-weight models in your own cloud." },
      { q: "How much does a custom internal tool cost?", a: `It is priced after discovery, and our indicative range is ${PRICE.internalTool}. Cost rises with roles, integrations and data migration.` },
    ],
    siblings: ["/services/saas-development", "/services/discovery-sprint"],
  },

  "/services/discovery-sprint": {
    answer: `A discovery sprint is a paid, fixed-fee first engagement that turns a software idea into a scope, an architecture and a phased estimate. You own the result and can use it to decide, budget, raise funds or hand it to any other team. Building with Lune Vista afterwards is optional.`,
    factsCaption: "Discovery sprint at a glance",
    facts: [
      { label: "What it is", value: "A time-boxed planning engagement run by senior engineers" },
      { label: "Best for", value: "Founders and teams with an idea or a problem but no agreed scope or budget" },
      { label: "Typical timeline", value: PRICE.discoveryDuration },
      { label: "Pricing model", value: `Fixed fee: ${PRICE.discovery}` },
      { label: "What you get", value: "Scope document, architecture, risk list, phased estimate and a clickable or written walkthrough of the core flows" },
    ],
    bestFor: [
      "You need a number you can trust before committing a build budget.",
      "You are preparing for investors or a board and need a credible plan.",
      "Several stakeholders disagree on what the software should do.",
    ],
    notFor: [
      "You already have a signed-off spec and only need developers.",
      "You want an estimate in a single call with no analysis.",
    ],
    stepsTitle: "What happens in a sprint",
    steps: [
      { name: "Kickoff and interviews", text: "We meet the people who will use and pay for the software and review any existing material.", deliverable: "Goals, users and constraints summary" },
      { name: "Scope and design", text: "We define the first release, the user flows and the data and integrations behind them.", deliverable: "Scope document and core-flow walkthrough" },
      { name: "Architecture and risk", text: "We choose the technology, identify technical and compliance risks and plan how to handle them.", deliverable: "Architecture outline and risk list" },
      { name: "Estimate and readout", text: "We present a phased plan with a price per phase and answer questions.", deliverable: "Phased estimate and recommendation" },
    ],
    extras: [
      { id: "credit", title: "Does the fee count toward the build?", paras: ["Yes. The discovery sprint is a $5,000 fixed fee, and 100% is credited toward the build if you proceed with Lune Vista."] },
    ],
    faqs: [
      { q: "What is a software discovery sprint?", a: "It is a short, paid planning engagement that ends with a scope, an architecture and a priced plan. It replaces guesswork with a document you can act on." },
      { q: "Why do you charge for discovery?", a: "Because it is real senior work that you keep. A fixed fee also keeps us honest: the plan can recommend a smaller build, a different tool or not building at all." },
      { q: "How much does a discovery sprint cost?", a: `The fee is fixed: ${PRICE.discovery}, for a sprint of ${PRICE.discoveryDuration}.` },
      { q: "Can I take the results to another developer?", a: "Yes. The scope, architecture and estimate belong to you and are written so another competent team can use them." },
      { q: "What do you need from me?", a: "A named decision maker, access to the people who use the current process and any existing documents, data samples or systems. Time commitment is set at kickoff." },
    ],
    siblings: ["/services/saas-development", "/services/custom-software"],
  },

  "/services/care-plans": {
    answer: `A Lune Vista care plan is a monthly subscription that keeps the software we build hosted, monitored, patched and improving. It covers uptime monitoring, security and dependency updates, backups and a block of reserved developer hours for fixes and small features.`,
    factsCaption: "Care plans at a glance",
    facts: [
      { label: "What it is", value: "Ongoing hosting, monitoring, maintenance and reserved developer time" },
      { label: "Best for", value: "Teams running software we built that need it kept healthy without hiring" },
      { label: "Typical timeline", value: "Starts at launch and renews monthly" },
      { label: "Pricing model", value: `Monthly subscription: ${PRICE.care}` },
      { label: "What you get", value: `Monitoring, updates, backups, incident response and ${PRICE.careHours}` },
    ],
    bestFor: [
      "You launched software and want one team accountable for it.",
      "You want small changes handled without negotiating a new project each time.",
      "You want predictable monthly spend instead of surprise repair bills.",
    ],
    notFor: [
      "You need 24/7 on-call coverage. Care plans offer business-hours support only.",
      "The software was built by another team and we have not reviewed it. A code review comes first.",
    ],
    stepsTitle: "How a care plan works",
    steps: [
      { name: "Onboarding", text: "We document the system, set up monitoring and confirm backups work.", deliverable: "Runbook and monitoring dashboard" },
      { name: "Monthly maintenance", text: "We apply security and dependency updates and check logs, errors and costs.", deliverable: "Monthly summary of changes and issues" },
      { name: "Reserved hours", text: "You send requests; we prioritise and ship fixes and small improvements within the plan hours.", deliverable: "Released changes with notes" },
      { name: "Quarterly review", text: "We review usage, risks and the roadmap and recommend what to do next.", deliverable: "Short written review" },
    ],
    faqs: [
      { q: "What does a software care plan include?", a: "It includes hosting management, uptime and error monitoring, dependency and security updates, backups and a monthly block of developer hours. Care plans start from $1,500 per month. Higher tiers add developer hours, scoped in discovery." },
      { q: "How much does a care plan cost?", a: `Care plans are billed monthly at ${PRICE.care}, depending on tier.` },
      { q: "What happens if the site goes down?", a: "Monitoring alerts us, and we investigate during business-hours support (US Eastern) and respond by the next business day." },
      { q: "Can I cancel?", a: "Yes. Care plans have a 3-month minimum, then 30 days' notice. Your code and cloud accounts stay yours either way." },
      { q: "Do unused hours roll over?", a: "No. Unused hours do not roll over." },
    ],
    siblings: ["/services/dedicated-team", "/services/saas-development"],
  },

  "/services/dedicated-team": {
    answer: `Lune Vista offers fractional CTO services and dedicated developer capacity as a monthly retainer. You reserve senior engineering time for technical leadership, architecture review, hiring support and hands-on development, without the cost and delay of building a full in-house team.`,
    factsCaption: "Dedicated capacity at a glance",
    facts: [
      { label: "What it is", value: "Reserved senior engineering time each month, from advice to hands-on delivery" },
      { label: "Best for", value: "Startups without a technical leader and teams with more roadmap than engineers" },
      { label: "Typical timeline", value: "Ongoing, monthly" },
      { label: "Pricing model", value: `Monthly retainer: ${PRICE.dedicated}` },
      { label: "What you get", value: "A named senior engineer, a shared roadmap, weekly planning and written progress updates" },
    ],
    bestFor: [
      "You need technical decisions made by someone accountable, part time.",
      "You have a roadmap and a backlog but not enough developers.",
      "You want to evaluate a build, a vendor or a hire with an independent expert.",
    ],
    notFor: [
      "You need a full-time employee embedded in your office.",
      "You want to buy hours with no shared goals or review rhythm.",
    ],
    stepsTitle: "How the retainer runs",
    steps: [
      { name: "Alignment", text: "We review your product, team, codebase and goals and agree what the retainer is for.", deliverable: "One-page engagement plan" },
      { name: "Weekly rhythm", text: "A weekly planning call sets priorities for the capacity you have reserved.", deliverable: "Agreed weekly priorities" },
      { name: "Delivery and advice", text: "We write code, review pull requests, make architecture decisions and support hiring.", deliverable: "Shipped work and decision records" },
      { name: "Monthly report", text: "You receive a summary of work, risks and recommendations.", deliverable: "Written monthly update" },
    ],
    faqs: [
      { q: "What is a fractional CTO?", a: "A fractional CTO is a senior technical leader who works for your company part time. They set technology direction, review architecture, guide hiring and answer to your leadership team." },
      { q: "How much does dedicated capacity cost?", a: `It is a monthly retainer of ${PRICE.dedicated}, set by the amount of capacity you reserve.` },
      { q: "How is this different from a care plan?", a: "A care plan maintains software we built, with a fixed set of services. Dedicated capacity is flexible senior time applied to whatever your roadmap needs, including systems we did not build." },
      { q: "Can you work with our existing developers?", a: "Yes. We join your tools, review pull requests and agree conventions with your team." },
      { q: "How quickly can you start?", a: "From $12,000 per month. The start date is agreed during discovery, subject to availability." },
    ],
    siblings: ["/services/care-plans", "/services/saas-development"],
  },

  "/services/websites": {
    answer: `Lune Vista builds fast, accessible marketing websites for software companies, with technical SEO and answer-engine optimization built in. Pages are server-rendered HTML with matching structured data, so search engines and AI tools can read, understand and cite what your company does accurately.`,
    factsCaption: "Websites at a glance",
    facts: [
      { label: "What it is", value: "A marketing site engineered for speed, accessibility and discoverability" },
      { label: "Best for", value: "Software and SaaS companies that need their site to earn qualified leads" },
      { label: "Typical timeline", value: "4 to 6 weeks to first release, after discovery" },
      { label: "Pricing model", value: `Fixed price per site: ${PRICE.websites}` },
      { label: "What you get", value: "Designed and built site, structured data, sitemap, analytics setup and a content guide" },
    ],
    bestFor: [
      "Your current site is slow, hard to update or invisible to search.",
      "You sell a technical product and need precise, citable pages.",
      "You want pages that AI answer engines can quote correctly.",
    ],
    notFor: [
      "You want a logo, branding package or social media management. We no longer offer these.",
      "You need a store with a large product catalog.",
    ],
    stepsTitle: "How a website project runs",
    steps: [
      { name: "Content and structure", text: "We plan pages around the questions your buyers ask and the facts you can prove.", deliverable: "Sitemap and page outlines" },
      { name: "Design and build", text: "We build a type-led, accessible design with light and dark themes and good Core Web Vitals.", deliverable: "Staging site for review" },
      { name: "SEO and AEO setup", text: "Metadata, canonical URLs, structured data, sitemap and robots policy, checked automatically.", deliverable: "Launch checklist passed" },
      { name: "Launch", text: "We deploy, connect analytics and hand over editing instructions.", deliverable: "Live site and handover notes" },
    ],
    extras: [
      { id: "aeo", title: "What answer-engine optimization means here", paras: [
        "AI answer engines favour pages that state facts precisely and say where they come from. We write each page to answer one question in its first lines, mark it up with structured data that matches the visible text, and keep crawling open. No tool can promise to be cited, so we measure and report rather than guarantee.",
      ] },
    ],
    faqs: [
      { q: "How much does a website for a software company cost?", a: `Websites are fixed price, with an indicative range of ${PRICE.websites}. Page count and custom design drive the price.` },
      { q: "What is answer-engine optimization?", a: "It is writing and structuring pages so AI answer engines can understand and cite them. It relies on clear answers, accurate structured data, crawlable HTML and facts you can support." },
      { q: "Will this guarantee ranking or citations?", a: "No. Nobody can guarantee rankings or AI citations. We remove technical barriers and build pages worth citing, then show you what the data says." },
      { q: "Can my team edit the site?", a: "Content lives in the code repository, and edits go through us under a care plan. A headless CMS can be added if needed, quoted in discovery." },
      { q: "Do you still do logos or branding?", a: "No. We focus on software and the websites that sell it." },
    ],
    siblings: ["/services/saas-development", "/services/care-plans"],
  },

  "/pricing": {
    answer: `Custom software at Lune Vista is priced in four ways: a fixed-fee discovery sprint, fixed-scope build phases, monthly care plans and monthly dedicated capacity. The discovery sprint sets the scope and price of the build, so you see a number before you commit to one.`,
    factsCaption: "Engagement models and indicative pricing",
    facts: models.map((m) => ({ label: m.name, value: `${m.price}. ${m.how}.` })),
    bestFor: [
      "You want to see the pricing structure before talking to anyone.",
      "You prefer fixed scope and fixed price over open-ended hourly billing.",
      "You want a recurring, predictable cost after launch.",
    ],
    notFor: [
      "You need a quote from a single sentence of description. Scope drives price.",
      "You are looking for the cheapest bid. We compete on experience and clarity.",
    ],
    stepsTitle: "How price gets set",
    steps: [
      { name: "Discovery sprint", text: "A fixed fee for the planning work.", deliverable: "Scope, architecture, estimate" },
      { name: "Phased build quotes", text: "Each build phase gets its own fixed scope and price, based on the estimate.", deliverable: "Written statement of work per phase" },
      { name: "Recurring plans", text: "A care plan or dedicated retainer starts when you want it, usually at launch.", deliverable: "Monthly plan agreement" },
    ],
    extras: [
      { id: "drivers", title: "What drives the cost of custom software", paras: ["Two projects that sound alike can differ several times in price. These factors move the number most."], bullets: costDrivers },
      { id: "models", title: "The services behind each model", bullets: models.map((m) => `${m.name}: ${m.commitment}.`) },
    ],
    faqs: [
      { q: "How much does custom software cost?", a: `It depends on scope, and our indicative build range is ${PRICE.build}. A discovery sprint (${PRICE.discovery}) fixes the real number before you commit to a build.` },
      { q: "Do you bill hourly?", a: "No for builds, which are fixed scope and price per phase. Dedicated capacity is a monthly retainer for reserved time." },
      { q: "What if the scope changes mid-build?", a: "We agree changes in writing before work starts, with the price and schedule effect stated. You can also park changes for the next phase." },
      { q: "How do payments work?", a: "Build phases are invoiced by milestone at the start of each phase. Code and IP transfer to you as each phase is paid." },
      { q: "Is the discovery fee refundable or credited?", a: "Credited. The $5,000 discovery fee is credited 100% toward the build if you proceed with Lune Vista." },
    ],
    siblings: ["/services/discovery-sprint", "/services/care-plans"],
  },

  "/process": {
    answer: `A Lune Vista engagement has four phases: a paid discovery sprint, a phased build, launch and handover, and a monthly care plan. Each phase ends with named deliverables you own, and you decide at each gate whether to continue, adjust or stop.`,
    factsCaption: "The engagement at a glance",
    facts: [
      { label: "Phases", value: "Discovery, build, launch, care" },
      { label: "Best for", value: "Teams that want clear scope, visible progress and decisions they control" },
      { label: "Typical timeline", value: "2-week discovery plus the build: MVP 6 to 10 weeks, internal tool 4 to 8 weeks, website 4 to 6 weeks" },
      { label: "Pricing model", value: "Fixed fee for discovery, fixed scope and price per build phase, monthly for care" },
      { label: "What you get", value: "Written deliverables at every phase, working software you can review and full ownership of code and accounts" },
    ],
    bestFor: [
      "You want to know what happens next and what it will cost.",
      "You have stakeholders who need regular, concrete progress to review.",
    ],
    notFor: [
      "You want to hand off a vague idea and not be involved. Good software needs your decisions.",
    ],
    stepsTitle: "The four phases",
    steps: [
      { name: "1. Discovery sprint", text: "We learn your goals, users and constraints and design the first release.", deliverable: "Scope, architecture, risk list, phased estimate" },
      { name: "2. Build", text: "We build in phases with a working, deployed version at each end. Automated tests, code review and a staging environment are standard.", deliverable: "Tested releases and changelog per phase" },
      { name: "3. Launch and handover", text: "We set up production, monitoring and backups, move data and train your team.", deliverable: "Live software, runbook, repository and account access" },
      { name: "4. Care", text: "A monthly plan keeps the software maintained and improving.", deliverable: "Monthly summary and quarterly review" },
    ],
    extras: [
      { id: "you-decide", title: "Decisions you own", bullets: [
        "What goes into each phase and what waits.",
        "Whether to continue after discovery. The plan is yours either way.",
        "Which cloud accounts and repositories host your software.",
        "When to launch.",
      ] },
      { id: "working", title: "How we work with you", bullets: [
        "A named lead engineer you can reach directly.",
        "A shared project board showing what is in progress, plus a written weekly update.",
        "A review of working software at the end of each phase.",
      ] },
    ],
    faqs: [
      { q: "What is the first step of working with Lune Vista?", a: "The first step is a short consultation, then a paid discovery sprint. The consultation checks fit, and the sprint produces your scope and estimate." },
      { q: "How long does a software project take?", a: "Timeline depends on scope and is fixed in the discovery estimate. Typically a 2-week discovery, then 6 to 10 weeks for an MVP, 4 to 8 for an internal tool or 4 to 6 for a website." },
      { q: "How often will I see progress?", a: "At the end of every build phase, and in between through a written weekly update and a shared project board." },
      { q: "Who owns the code?", a: "You do. Code is delivered in your repository and runs in your cloud accounts. Code and IP transfer to you as each phase is paid." },
      { q: "What happens after launch?", a: "You can choose a monthly care plan for hosting, monitoring and updates, or maintain the software yourself with our handover documentation." },
    ],
    siblings: ["/services/discovery-sprint", "/services/care-plans"],
  },

  "/locations/louisville": {
    answer: `Lune Vista is a custom software studio based in Louisville, Kentucky. We design and build SaaS products, internal tools and integrations for Louisville businesses and for clients across the United States, working remotely by default with in-person meetings available for Louisville-area clients.`,
    factsCaption: "Louisville at a glance",
    facts: [
      { label: "Based in", value: "Louisville, Kentucky" },
      { label: "Best for", value: "Louisville and Kentucky companies that want a local team, and US companies comfortable working remotely" },
      { label: "Typical timeline", value: "After a 2-week discovery: MVP 6 to 10 weeks, internal tool 4 to 8 weeks, website 4 to 6 weeks" },
      { label: "Pricing model", value: "Same as everywhere: fixed-fee discovery, fixed-scope build phases, monthly care. See pricing" },
      { label: "What you get", value: "Senior engineers, in-person workshops in Louisville on request and remote delivery elsewhere" },
    ],
    bestFor: [
      "You want to meet the people building your software face to face.",
      "You are a Louisville company replacing spreadsheets or disconnected tools.",
      "You prefer a regional partner who understands the local market.",
    ],
    notFor: [
      "You need a large team on site every day.",
      "You are looking for a studio with a long list of local client references. We do not publish any, and we will not invent them.",
    ],
    stepsTitle: "How we work with Louisville clients",
    steps: [
      { name: "Local consultation", text: "We meet in Louisville or by video to understand the problem.", deliverable: "Fit assessment and next steps" },
      { name: "On-site workshop", text: "During the discovery sprint we can run workshops at your office with the people who do the work.", deliverable: "Workflow map and scope" },
      { name: "Remote-first build", text: "Building happens remotely with regular reviews, and in person when it helps.", deliverable: "Tested releases per phase" },
      { name: "Ongoing care", text: "A monthly plan keeps the software maintained.", deliverable: "Monthly summary" },
    ],
    extras: [
      { id: "team", title: "Who is behind Lune Vista", paras: [
        "Lune Vista was founded by Tyler Samuelson and Quinn Fessler, who studied Computer Information Systems at the University of Louisville.",
      ] },
    ],
    faqs: [
      { q: "Do you build custom software in Louisville, KY?", a: "Yes. Lune Vista is based in Louisville and builds custom SaaS, internal tools and integrations for local and US clients." },
      { q: "Do I need to be in Louisville to work with you?", a: "No. We work with clients across the US, mostly remotely, using video calls and shared project tools." },
      { q: "Can we meet in person?", a: "Yes. For Louisville-area clients we meet in person at your office, and by video otherwise." },
      { q: "Which industries do you serve?", a: "We work across industries, with particular care around financial and document-heavy workflows. We do not claim sector credentials we cannot document." },
      { q: "How much does it cost?", a: `Pricing is the same wherever you are. Discovery is a fixed fee (${PRICE.discovery}), and builds are priced per phase.` },
    ],
    siblings: ["/services/saas-development", "/services/custom-software"],
  },
};
