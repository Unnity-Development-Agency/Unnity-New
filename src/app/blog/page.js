import { managed } from "@/lib/seo";
import PlaceholderPage, { placeholderMetadata } from "../components/PlaceholderPage";

export const metadata = managed("/blog", placeholderMetadata("Blog", "/blog"));

export default function Page() {
  return <PlaceholderPage path="/blog" title="Blog" />;
}
