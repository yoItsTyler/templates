import Link from "next/link";
import { Cta } from "@/components/Cta";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { pageJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/about");

export default function Page() {
  return (
    <>
      <JsonLd data={pageJsonLd("/about")} />
      <PageHeader
        path="/about"
        answer="Lune Vista is a software studio based in Louisville, Kentucky, founded by Tyler Samuelson and Quinn Fessler [VERIFY: is Quinn still a co-founder], who both studied Computer Information Systems at the University of Louisville. We build custom SaaS and business software for US companies."
      />
      <Section id="founders" title="Who we are">
        <ul>
          <li><strong>Tyler Samuelson</strong>, co-founder. Studied Computer Information Systems at the University of Louisville.</li>
          <li><strong>Quinn Fessler</strong> [VERIFY: is Quinn still a co-founder], co-founder. Studied Computer Information Systems at the University of Louisville.</li>
        </ul>
        <p>We work in TypeScript, React, Next.js, Node.js and Firebase / Google Cloud, and serve clients across the United States from Louisville.</p>
      </Section>
      <Section id="how" title="How we work" alt>
        <p>Every engagement begins with a paid <Link href="/services/discovery-sprint">discovery sprint</Link>, so scope, architecture and estimate are written down before a build starts. After that we build in the open and stay on through a <Link href="/services/care-plans">care plan</Link>. The <Link href="/process">process page</Link> lists the deliverables for each phase.</p>
      </Section>
      <Section id="believe" title="What we believe">
        <ul>
          <li>Published price ranges are more useful than a quote you have to ask for.</li>
          <li>A written scope protects both sides.</li>
          <li>Software needs care after launch, and that care should be planned and priced up front.</li>
          <li>We would rather tell you a project is a poor fit than take it.</li>
        </ul>
      </Section>
      <Cta />
    </>
  );
}
