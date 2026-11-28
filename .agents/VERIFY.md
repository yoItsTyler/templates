# Owner-verify items

Each is also written as `[VERIFY: ...]` in the page or data file that uses it. `npm run check:seo` prints the count.

## Foundation (P1)

- Domain `https://lunevista.com` is still owned and pointed at Firebase Hosting (`lib/site.ts`).
- Is Quinn Fessler still a co-founder? (Omitted from Organization JSON-LD until confirmed.)
- Home page pricing teaser: discovery sprint fixed fee, typical build price range, care plan monthly price (`app/page.tsx`).
- No `sameAs` social profiles in JSON-LD until profile URLs are verified.
- Contact email, phone and street address: not published anywhere yet.

## Content (P2a) — `content/pricing.ts`, `content/services.ts`

- Prices: discovery sprint fee and length, typical build, MVP, internal tool, care plan monthly (and hours per tier), dedicated capacity monthly, website price range.
- Typical timelines: MVP, internal tool, website, discovery-to-launch total, per-project-type (Louisville).
- Terms: IP assignment in contract template; minimum term/notice for care plans and dedicated capacity; payment schedule and deposit; whether discovery fee is credited toward a build; whether unused care hours roll over.
- Care plan tiers and inclusions; support hours, response times, any on-call commitment.
- Approved AI providers and data handling terms for AI automation work.
- Website content editing approach (repo vs CMS).
- Dedicated capacity availability and start lead time.
- Project tracking tool; standard update cadence.
- Louisville: in-person meeting location; industries to name publicly; whether Quinn Fessler is still co-founder.

## Leads and trust (P2b)

- Public contact email address for the `/contact` fallback and Calendly section (`components/LeadForm.tsx`, `app/contact/page.tsx`).
- Privacy: how long enquiries are retained, and the privacy contact email (`app/privacy/page.tsx`).
- About: is Quinn Fessler still a co-founder (`app/about/page.tsx`).
- Firebase web app config (`NEXT_PUBLIC_FIREBASE_*`) for the real project, and deploying `firestore.rules` (not done; no real project touched).
