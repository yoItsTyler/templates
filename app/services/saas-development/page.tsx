import { pageMetadata } from "@/lib/seo";
import { ServicePage } from "../ServicePage";

export const metadata = pageMetadata("/services/saas-development");

export default function Page() {
  return <ServicePage path="/services/saas-development" />;
}
