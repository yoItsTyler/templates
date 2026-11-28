import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/LeadForm";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { CALENDLY_URL } from "@/lib/site";
import { pageJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/contact");

export default function Page() {
  return (
    <>
      <JsonLd data={pageJsonLd("/contact")} />
      <PageHeader
        path="/contact"
        answer="Tell us what you are building, your budget range and your timeline. We read every enquiry and will say honestly whether and how we can help. If you prefer to talk first, you can book a consultation directly."
      />
      <Section id="enquiry" title="Project enquiry">
        <LeadForm />
      </Section>
      <Section id="book" title="Prefer to talk first?" alt>
        <p>Pick a time on our calendar: <a href={CALENDLY_URL}>book a consultation</a>. Calendly handles the booking, and its privacy terms apply on its pages.</p>
        <p>Email: [VERIFY: public contact email address]</p>
      </Section>
    </>
  );
}
