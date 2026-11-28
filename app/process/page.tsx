import { pageMetadata } from "@/lib/seo";
import { ServicePage } from "../services/ServicePage";

export const metadata = pageMetadata("/process");

export default function Page() {
  return <ServicePage path="/process" />;
}
