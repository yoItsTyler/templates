import { pageMetadata } from "@/lib/seo";
import { ServicePage } from "../ServicePage";

export const metadata = pageMetadata("/services/custom-software");

export default function Page() {
  return <ServicePage path="/services/custom-software" />;
}
