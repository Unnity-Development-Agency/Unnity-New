import { managed } from "@/lib/seo";
import PlaceholderPage, { placeholderMetadata } from "../../components/PlaceholderPage";

export const metadata = managed("/work/creative", placeholderMetadata("Content & creative", "/work/creative"));

export default function Page() {
  return <PlaceholderPage path="/work/creative" title="Content & creative" />;
}
