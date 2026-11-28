import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { pageJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/services/dedicated-team");

// Placeholder from P1 Foundation. Replace with real content.
export default function Page() {
  return (
    <>
      <JsonLd data={pageJsonLd("/services/dedicated-team")} />
      <PageHeader path="/services/dedicated-team" answer="Content for this page is being written." />
    </>
  );
}
