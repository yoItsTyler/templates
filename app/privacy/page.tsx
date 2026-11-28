import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { CALENDLY_URL } from "@/lib/site";
import { pageJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/privacy");

export default function Page() {
  return (
    <>
      <JsonLd data={pageJsonLd("/privacy")} />
      <PageHeader
        path="/privacy"
        answer="This site collects only what you type into the contact form, plus anonymous usage measurement through Google Analytics 4. Form details are stored in Google Firestore and used only to reply to your enquiry."
      />
      <Section id="form" title="What the contact form collects and why">
        <p>Name, work email, company, project type, budget range, timeline and an optional message. We use them to reply to your enquiry and decide whether we are a good fit. We also store UTM campaign parameters from the page address and the referring website&apos;s host name (not the full address) to learn which channels bring enquiries. We do not collect government IDs, payment details or account numbers.</p>
      </Section>
      <Section id="storage" title="Where it is stored" alt>
        <p>Enquiries are stored in Google Firestore (Google Cloud). The database accepts new enquiries from the website but does not allow the public to read, change or delete them.</p>
      </Section>
      <Section id="ga4" title="Google Analytics 4">
        <p>We use Google Analytics 4 to measure page visits. When an enquiry is sent, we record a &quot;generate_lead&quot; event containing only the project type and budget range you selected. Your name, email and message are never sent to Google Analytics.</p>
      </Section>
      <Section id="calendly" title="Calendly" alt>
        <p>Booking a call takes you to <a href={CALENDLY_URL}>Calendly</a>, which collects the details you enter there under its own privacy policy.</p>
      </Section>
      <Section id="retention" title="Retention and your requests">
        <p>We keep enquiries for 24 months, then delete them. To ask us to access or delete your enquiry, use the <a href="/contact">contact form</a> or book a call, and tell us the name and work email you used.</p>
      </Section>
    </>
  );
}
