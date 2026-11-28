import { pageMetadata } from "@/lib/seo";
import { ServicePage } from "@/app/services/ServicePage";

export const metadata = pageMetadata("/locations/louisville");

export default function Page() {
  return <ServicePage path="/locations/louisville" />;
}
