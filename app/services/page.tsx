import Link from "next/link";
import { Cta } from "@/components/Cta";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { pages } from "@/content/services";
import { pageJsonLd, pageMetadata } from "@/lib/seo";
import { routesIn } from "@/lib/site";
import s from "./ServicePage.module.css";

export const metadata = pageMetadata("/services");

const summaries: Record<string, string> = {
  "/services/saas-development": "Multi-tenant products and MVPs, built in fixed-scope phases.",
  "/services/custom-software": "Internal tools, dashboards, portals, integrations and practical AI automation.",
  "/services/discovery-sprint": "A paid, fixed-fee first step that ends in a scope, architecture and estimate.",
  "/services/care-plans": "Monthly hosting, monitoring, updates and reserved developer hours.",
  "/services/dedicated-team": "Fractional CTO and reserved senior engineering capacity by the month.",
  "/services/websites": "Fast, accessible marketing sites with technical SEO and answer-engine optimization.",
};

export default function Page() {
  const services = routesIn("services");
  return (
    <>
      <JsonLd data={pageJsonLd("/services")} />
      <PageHeader
        path="/services"
        answer="Lune Vista builds custom SaaS products, internal tools and integrations for growing US companies, starting with a paid discovery sprint and continuing under monthly care plans or dedicated capacity. We also build websites for software companies. Each service below has its own scope, timeline and pricing model."
      />
      <Section id="list" title="Our services">
        <ul className={s.list}>
          {services.map((r) => (
            <li key={r.path}>
              <h3><Link href={r.path}>{r.label}</Link></h3>
              <p>{summaries[r.path] ?? pages[r.path]?.answer}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section id="more" title="Where to go next" alt>
        <ul>
          <li><Link href="/process">How an engagement works, step by step</Link></li>
          <li><Link href="/pricing">Pricing and engagement models</Link></li>
          <li><Link href="/locations/louisville">Custom software in Louisville, KY</Link></li>
          <li><Link href="/contact">Start a project</Link></li>
        </ul>
      </Section>
      <Cta />
    </>
  );
}
