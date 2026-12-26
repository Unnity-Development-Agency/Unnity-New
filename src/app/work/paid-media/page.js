import { managed } from "@/lib/seo";
import PlaceholderPage, { placeholderMetadata } from "../../components/PlaceholderPage";

export const metadata = managed("/work/paid-media", placeholderMetadata("Paid media", "/work/paid-media"));

export default function Page() {
  return <PlaceholderPage path="/work/paid-media" title="Paid media" />;
}
