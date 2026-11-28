import { pageMetadata } from "@/lib/seo";
import { ServicePage } from "../ServicePage";

export const metadata = pageMetadata("/services/websites");

export default function Page() {
  return <ServicePage path="/services/websites" />;
}
