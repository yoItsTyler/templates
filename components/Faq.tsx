import type { FaqItem } from "@/lib/seo";
import { Section } from "./Section";

/** Visible FAQ. Pass the same items to pageJsonLd(path, { faqs }). Answer the question in the first sentence. */
export function Faq({ items, title = "Frequently asked questions" }: { items: FaqItem[]; title?: string }) {
  return (
    <Section id="faq" title={title}>
      {items.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}
    </Section>
  );
}
