import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { pageJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/services");

// Placeholder from P1 Foundation. Replace with real content.
export default function Page() {
  return (
    <>
      <JsonLd data={pageJsonLd("/services")} />
      <PageHeader path="/services" answer="Content for this page is being written." />
    </>
  );
}
