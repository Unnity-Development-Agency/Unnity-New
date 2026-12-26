import { managed } from "@/lib/seo";
import PlaceholderPage, { placeholderMetadata } from "../components/PlaceholderPage";

export const metadata = managed("/contact", placeholderMetadata("Contact us", "/contact"));

export default function Page() {
  return <PlaceholderPage path="/contact" title="Contact us" />;
}
