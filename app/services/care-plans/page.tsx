import { pageMetadata } from "@/lib/seo";
import { ServicePage } from "../ServicePage";

export const metadata = pageMetadata("/services/care-plans");

export default function Page() {
  return <ServicePage path="/services/care-plans" />;
}
