import { pageMetadata } from "@/lib/seo";
import { ServicePage } from "../services/ServicePage";

export const metadata = pageMetadata("/pricing");

export default function Page() {
  return <ServicePage path="/pricing" />;
}
