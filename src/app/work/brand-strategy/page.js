import { managed } from "@/lib/seo";
import PlaceholderPage, { placeholderMetadata } from "../../components/PlaceholderPage";

export const metadata = managed("/work/brand-strategy", placeholderMetadata("Brand strategy", "/work/brand-strategy"));

export default function Page() {
  return <PlaceholderPage path="/work/brand-strategy" title="Brand strategy" />;
}
