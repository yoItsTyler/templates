# Lune Vista rebuild brief (overnight, 2026-11-27)

Branch `feat/next-rebuild`, worktree `/home/tyler/templates/.worktrees/next-rebuild`.
Owner decisions are marked **(owner)**. Everything else is the orchestrator's call and may be revisited.

## Why

Lune Vista's 2022 CRA site is invisible to search and AI answer engines (empty `#root`, one shared
title, no sitemap/schema, soft 404s) and sells low-ticket creative work ($50 logos). Goal **(owner)**:
more **high-ticket or recurring** clients for custom SaaS / corporate software, for the least cost,
mainly via organic search and AI answer engines.

## Decisions

- **(owner)** Rebuild in **Next.js (App Router), static export** (`output: 'export'`) on Firebase Hosting.
- **(owner)** Drop low-ticket branding/logo/marketing offers. Add discovery, care plans, SaaS/internal tools.
- **(owner)** No client proof (case studies, testimonials, logos) is available for the foreseeable future.
  Build trust with: precise process, real pricing ranges, what-you-get lists, named founders, FAQs.
- **(owner)** Skip further questions; build overnight. Design-first canvas was skipped at owner's request —
  orchestrator picked the direction below.
- Audience: funded startups and mid-size US companies; Louisville as a secondary local page.

## Truth rules (non-negotiable)

- Never invent clients, stats, testimonials, ratings, years in business, team size, awards, guarantees.
- Unknown facts (prices, email, phone, address, co-founder status) are written `[VERIFY: what]` in the
  content data files AND listed in `.agents/VERIFY.md`. `npm run check:seo` counts them.
- Allowed true facts: founders Tyler Samuelson and Quinn Fessler `[VERIFY: is Quinn still a co-founder]`,
  both Computer Information Systems at University of Louisville; based in Louisville, KY; serves the US;
  stack: TypeScript, React, Next.js, Node.js, Firebase/Google Cloud. Booking: `https://calendly.com/lunevista/consultation`.
  Domain `https://lunevista.com` `[VERIFY: domain still owned and pointed at Firebase]`.
- No "best", "#1", "guaranteed". Qualify claims.

## Information architecture (all routes registered in `lib/site.ts` — single source for nav, sitemap, checks)

| Path | Purpose |
|---|---|
| `/` | Positioning, 3 core offers, how engagements work, pricing teaser, CTA |
| `/services` | Hub linking all services |
| `/services/saas-development` | Custom SaaS & MVP development |
| `/services/custom-software` | Internal tools, dashboards, portals, integrations, AI automation section |
| `/services/discovery-sprint` | Paid fixed-fee first step → scope, architecture, estimate |
| `/services/care-plans` | Monthly retainers: hosting, monitoring, updates, dev hours (recurring) |
| `/services/dedicated-team` | Fractional CTO / dedicated dev capacity retainer |
| `/services/websites` | High-end marketing sites for software companies, incl. SEO/AEO |
| `/pricing` | "How much does custom software cost?" engagement models + ranges `[VERIFY]` |
| `/process` | How we work, step by step, deliverables per phase |
| `/locations/louisville` | Custom software development in Louisville |
| `/about` | Founders, what we believe, how we work |
| `/contact` | Qualifying lead form → Firestore, then Calendly link |
| `/privacy` | Privacy policy (form data, GA4, Calendly) |
| 404 | Real 404 page with links to hub pages |

Old URL 301s in `firebase.json`: `/web`,`/specs`→`/services/websites`; `/web-plans`,`/plan/**`→`/pricing`;
`/branding`,`/branding-plans`,`/branding-plan/**`,`/logo-design`,`/marketing`→`/services`;
`/request`,`/request/**`→`/contact`. Remove the SPA `**` rewrite.

## Page pattern (service, pricing, process, location pages)

1. H1 + 40–70 word direct answer that reads well quoted alone.
2. Facts table: what it is, best for, typical timeline, pricing model + range `[VERIFY]`, what you get.
3. "Best for / Not ideal for".
4. Process steps with deliverables.
5. 4–6 question-shaped H2/H3 FAQs, each answered in its first sentence (visible on page).
6. CTA to `/contact` + secondary link to `/pricing`. Links to hub and 2 sibling services.
Copy: plain, specific, confident, no fluff. Write for a CTO/founder/ops leader with budget.

## Design direction (orchestrator's call)

Editorial engineering-firm look: type-led, generous whitespace, strong hierarchy, thin rules, tables,
one accent. No stock imagery; old creative PNGs are not reused. System font stack (no web-font requests).
- Tokens only, in `app/tokens.css` as CSS custom properties; no hardcoded colors elsewhere.
  Accent from existing brand `#0062CC` (light); lighter accent for dark (≥4.5:1 on dark bg).
  Light + dark via `prefers-color-scheme`, plus `[data-theme]` override.
- CSS Modules per component. 390px phone layout, 16px gutters, no horizontal scroll.
- WCAG 2.2 AA: semantic landmarks, skip link, visible focus, labelled controls, 44px touch targets,
  4.5:1 text contrast, reduced-motion respected. Mobile nav works without JS (`<details>`).
- Zero client JS except the lead form and GA. Server components by default.

## Technical

- TypeScript strict. Deps allowed: next, react, react-dom, typescript, @types/*, firebase, zod, vitest,
  @firebase/rules-unit-testing, eslint + eslint-config-next. Nothing else without a reason in the report.
- Remove the CRA app with `git rm` (src/, public/, CRA package.json/lockfile/README). Do not touch
  `.history/`, `.firebase/`, `.firebaserc`. Don't delete anything untracked.
- SEO: `lib/seo.ts` builds per-page `Metadata` (title ≤60, description 140–160, absolute self canonical,
  OG + Twitter, robots index) and JSON-LD `@graph`: `Organization`/`ProfessionalService` `@id`
  `https://lunevista.com/#organization`, `WebSite` `/#website`, per-page `WebPage`, `BreadcrumbList`
  (non-home), `Service` on service pages, `FAQPage` where FAQs are visible. Escape `<` in JSON-LD. No
  `sameAs` until profiles are verified. `app/sitemap.ts` and `app/robots.ts` generated from `lib/site.ts`.
  robots: allow all crawlers including AI search and training bots (choice: max visibility; documented).
  Site-wide 1200×630 OG image.
- Firebase: `firebase.json` hosting `public: out`, `cleanUrls: true`, `trailingSlash: false`, redirects
  above, headers: immutable cache for `/_next/static/**`, `X-Content-Type-Options`, `Referrer-Policy`,
  `X-Frame-Options: DENY`, HSTS, `Permissions-Policy`. Firestore rules + emulator config.
- Lead form (`/contact`, client component): name, work email, company, project type (select), budget
  range (select: Under $25k, $25k–$75k, $75k–$150k, $150k+, Not sure), timeline (select), message
  (optional, ≤2000), hidden honeypot. zod schema in `lib/leads.ts` shared with tests. Writes to Firestore
  `leads` with `createdAt: serverTimestamp()` and `source` (UTM params + referrer host only).
  Rules: create-only, exact key set, types and lengths, `createdAt == request.time`; no read/update/delete.
  Success state: thank-you + "Book a call" Calendly link. Error state: retry + Calendly fallback.
  If `NEXT_PUBLIC_FIREBASE_*` env is missing at build, show Calendly + email fallback instead of the form.
  Never read `.env*`; ship `.env.example` with names only.
- GA4 `G-XZ52LNW60E` via `next/script` (afterInteractive). Event `generate_lead` on success with
  `project_type` and `budget` only — no PII. Disclosed on `/privacy`.

## Definition of done

- `npm run build` → static `out/` with every route above as real HTML (content visible without JS).
- `npm test` (vitest: lead schema, seo/jsonld builders) and `npm run test:rules` (Firestore emulator) pass.
- `npm run lint` and `npx tsc --noEmit` clean.
- `npm run check:seo` (`scripts/check-seo.mjs`, node built-ins only) passes over `out/`: each page has a
  unique title + description, exactly one H1, absolute self canonical, parseable JSON-LD, is in the
  sitemap, no broken internal links, no orphan pages; prints `[VERIFY` count.
- Screenshots at 1440 and 390, light and dark, of `/`, one service page, `/pricing`, `/contact`, reviewed.
- `.agents/VERIFY.md` lists every owner-verify item. Small conventional commits on this branch.
- **No `git push`, no `firebase deploy`, no writes to any real Firebase project.**

## Phases and file ownership

- **P1 Foundation (one agent):** scaffold, tokens, layout/header/footer/nav, shared components
  (`components/`: Section, FactsTable, Faq, Cta, Breadcrumbs, JsonLd), `lib/site.ts` with ALL routes,
  `lib/seo.ts`, sitemap/robots/OG image, `firebase.json` hosting, check script, vitest setup, home page,
  placeholder `page.tsx` for every other route (H1 + one line) so links resolve.
- **P2a Content (agent):** owns `app/services/**`, `app/pricing`, `app/process`, `app/locations/**`,
  `content/services.ts`, `content/pricing.ts`.
- **P2b Leads & trust (agent):** owns `app/contact`, `app/about`, `app/privacy`, `app/not-found.tsx`,
  `components/LeadForm*`, `lib/firebase.ts`, `lib/leads.ts`, `firestore.rules`, Firestore parts of
  `firebase.json`, rules tests, GA component, `.env.example`.
- P2 agents may not edit P1 files except to fix a bug they hit (say so in the report).
- **P3 Review (agent):** screenshots + fixes + final checks.
