import { pageMetadata } from "@/lib/seo";
import { ServicePage } from "../ServicePage";

export const metadata = pageMetadata("/services/discovery-sprint");

export default function Page() {
  return <ServicePage path="/services/discovery-sprint" />;
}
