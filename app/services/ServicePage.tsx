import Link from "next/link";
import { Cta } from "@/components/Cta";
import { FactsTable } from "@/components/FactsTable";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { pages } from "@/content/services";
import { getRoute, trail } from "@/lib/site";
import { pageJsonLd } from "@/lib/seo";
import s from "./ServicePage.module.css";

/** Renders the brief's page pattern from content/services.ts. */
export function ServicePage({ path }: { path: string }) {
  const c = pages[path];
  const hub = trail(path).at(-2)!;
  const links = [hub.path, ...c.siblings, "/pricing", "/contact"].filter((p) => p !== path);
  return (
    <>
      <JsonLd data={pageJsonLd(path, { faqs: c.faqs })} />
      <PageHeader path={path} answer={c.answer} />
      <Section id="facts" title="At a glance">
        <FactsTable caption={c.factsCaption} rows={c.facts} />
      </Section>
      <Section id="fit" title="Is this right for you?" alt>
        <div className={s.two}>
          <div>
            <h3>Best for</h3>
            <ul>{c.bestFor.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          <div>
            <h3>Not ideal for</h3>
            <ul>{c.notFor.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        </div>
      </Section>
      <Section id="steps" title={c.stepsTitle}>
        <ol className={s.steps}>
          {c.steps.map((x) => (
            <li key={x.name}>
              <h3>{x.name}</h3>
              <p>{x.text}</p>
              <p className={s.deliv}><strong>You receive:</strong> {x.deliverable}</p>
            </li>
          ))}
        </ol>
      </Section>
      {c.extras?.map((e, i) => (
        <Section key={e.id} id={e.id} title={e.title} alt={i % 2 === 0}>
          {e.paras?.map((p) => <p key={p}>{p}</p>)}
          {e.bullets && <ul>{e.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
        </Section>
      ))}
      <Faq items={c.faqs} />
      <Section id="related" title="Related" alt>
        <ul className={s.links}>
          {links.map((p) => (
            <li key={p}><Link href={p}>{getRoute(p).label}</Link></li>
          ))}
        </ul>
      </Section>
      <Cta />
    </>
  );
}
