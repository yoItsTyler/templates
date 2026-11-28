import { pageMetadata } from "@/lib/seo";
import { ServicePage } from "../ServicePage";

export const metadata = pageMetadata("/services/dedicated-team");

export default function Page() {
  return <ServicePage path="/services/dedicated-team" />;
}
