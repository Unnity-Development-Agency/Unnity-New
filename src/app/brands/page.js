import { managed } from "@/lib/seo";
import PlaceholderPage, { placeholderMetadata } from "../components/PlaceholderPage";

export const metadata = managed("/brands", placeholderMetadata("Brands", "/brands"));

export default function Page() {
  return <PlaceholderPage path="/brands" title="Brands" />;
}
