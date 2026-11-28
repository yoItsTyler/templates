import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { pageJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/locations/louisville");

// Placeholder from P1 Foundation. Replace with real content.
export default function Page() {
  return (
    <>
      <JsonLd data={pageJsonLd("/locations/louisville")} />
      <PageHeader path="/locations/louisville" answer="Content for this page is being written." />
    </>
  );
}
