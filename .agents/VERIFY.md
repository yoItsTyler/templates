# Owner-verify items

Each is also written as `[VERIFY: ...]` in the page or data file that uses it. `npm run check:seo` prints the count.

## Foundation (P1)

- Domain `https://lunevista.com` is still owned and pointed at Firebase Hosting (`lib/site.ts`).
- Is Quinn Fessler still a co-founder? (Omitted from Organization JSON-LD until confirmed.)
- Home page pricing teaser: discovery sprint fixed fee, typical build price range, care plan monthly price (`app/page.tsx`).
- No `sameAs` social profiles in JSON-LD until profile URLs are verified.
- Contact email, phone and street address: not published anywhere yet.

## Leads and trust (P2b)

- Public contact email address for the `/contact` fallback and Calendly section (`components/LeadForm.tsx`, `app/contact/page.tsx`).
- Privacy: how long enquiries are retained, and the privacy contact email (`app/privacy/page.tsx`).
- About: is Quinn Fessler still a co-founder (`app/about/page.tsx`).
- Firebase web app config (`NEXT_PUBLIC_FIREBASE_*`) for the real project, and deploying `firestore.rules` (not done; no real project touched).
