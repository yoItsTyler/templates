# Owner decisions (2026-11-28)

Applied to the site source. `npm run check:seo` reports `[VERIFY count: 0`.

- Co-founders: Tyler Samuelson and Quinn Fessler (both are `founder` Person nodes in Organization JSON-LD, name only).
- No public email anywhere. Contact paths are the `/contact` form and Calendly (`CALENDLY_URL`). Privacy contact is the `/contact` form or booking a call.
- Domain `https://lunevista.com` is owned and connected.
- Enquiry retention: 24 months, then deleted.
- Discovery sprint: $5,000 fixed fee, 2 weeks, 100% credited toward the build if the client proceeds.
- Typical build prices: SaaS / MVP $40,000-$150,000; internal tools / custom business software $25,000-$100,000; websites for software companies $15,000-$40,000 (includes SEO/AEO setup). Final numbers come from discovery.
- Care plans: from $1,500/month; higher tiers add developer hours, scoped in discovery (no hour counts stated). Unused hours do not roll over. Business-hours support (US Eastern), next-business-day response, no 24/7 on-call.
- Dedicated team / fractional CTO: from $12,000/month; start date agreed during discovery, subject to availability.
- Care plans and dedicated team: 3-month minimum, then 30 days' notice.
- Payment: build phases invoiced by milestone at the start of each phase; code and IP transfer as each phase is paid.
- Timelines (first release, after discovery): MVP 6-10 weeks; internal tool 4-8 weeks; website 4-6 weeks. Discovery to launch = 2-week discovery plus the build timeline.
- AI data handling: client approves the provider before any data is sent; business/API tiers whose terms exclude training on client data; open-weight models in the client's own cloud for sensitive data.
- Website content: lives in the code repository; edits go through us under a care plan; a headless CMS can be added, quoted in discovery.
- Project tracking: shared project board plus a written weekly update.
- Louisville: in person at the client's office in the Louisville area, video otherwise. No industries or clients named.
- No `sameAs` social profiles.

# Still open before production

- Real Firebase web config at build time (`NEXT_PUBLIC_FIREBASE_*`).
- Deploy `firestore.rules`.
- Confirm Firestore is enabled on `lune-vista`.
- Connect GA4 property access.
