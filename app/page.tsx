import Link from "next/link";
import { Cta } from "@/components/Cta";
import { FactsTable } from "@/components/FactsTable";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { pageJsonLd, pageMetadata } from "@/lib/seo";
import s from "./page.module.css";

export const metadata = pageMetadata("/");

const offers = [
  { href: "/services/saas-development", name: "SaaS development", text: "Multi-tenant products and MVPs, from first release to the features that follow." },
  { href: "/services/custom-software", name: "Custom software", text: "Internal tools, dashboards, customer portals and integrations built around your workflow." },
  { href: "/services/care-plans", name: "Care plans", text: "Monthly hosting, monitoring, updates and developer hours for software we have built." },
];

const steps = [
  { name: "Discovery sprint", text: "A paid, fixed-fee first step. You receive a scope, an architecture and an estimate you can use whether or not we build it.", href: "/services/discovery-sprint" },
  { name: "Build", text: "We build against the agreed scope in TypeScript, React, Next.js, Node.js and Firebase / Google Cloud, with you seeing working software along the way.", href: "/process" },
  { name: "Care plan", text: "After launch, a monthly plan keeps the software hosted, monitored, updated and improving.", href: "/services/care-plans" },
];

export default function Home() {
  return (
    <>
      <JsonLd data={pageJsonLd("/")} />
      <PageHeader
        path="/"
        answer="Lune Vista is a Louisville, Kentucky software studio that builds custom SaaS products and business software for funded startups and mid-size US companies. Every engagement starts with a paid discovery sprint, moves into a build, and continues under a monthly care plan."
      />
      <Section id="offers" title="What we build">
        <ul className={s.cards}>
          {offers.map((o) => (
            <li key={o.href} className={s.card}>
              <h3><Link href={o.href}>{o.name}</Link></h3>
              <p>{o.text}</p>
            </li>
          ))}
        </ul>
        <p><Link href="/services">All services, including discovery, dedicated capacity and websites</Link></p>
      </Section>
      <Section id="how" title="How an engagement works" alt>
        <ol className={s.steps}>
          {steps.map((x) => (
            <li key={x.name}>
              <h3><Link href={x.href}>{x.name}</Link></h3>
              <p>{x.text}</p>
            </li>
          ))}
        </ol>
        <p><Link href="/process">See the full process and deliverables</Link></p>
      </Section>
      <Section id="pricing" title="What it costs">
        <p>We publish ranges rather than hide them. Final numbers come from the discovery sprint.</p>
        <FactsTable
          caption="Engagement models and indicative pricing"
          rows={[
            { label: "Discovery sprint", value: "Fixed fee [VERIFY: discovery sprint price]" },
            { label: "Build", value: "Project range [VERIFY: typical build price range]" },
            { label: "Care plan", value: "Monthly [VERIFY: care plan monthly price]" },
          ]}
        />
        <p><Link href="/pricing">How much does custom software cost?</Link></p>
      </Section>
      <Cta />
    </>
  );
}
