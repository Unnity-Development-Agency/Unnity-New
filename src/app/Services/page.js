import DirectoryPage from "./DirectoryPage";
import { site } from "../site";
const description = "Explore Unnity Media’s strategy, advertising, social, website and app development services for businesses across Delhi NCR.";
export const metadata = {
  title: "Digital, Creative & Development Services in Delhi NCR", description,
  ...(site.url ? { alternates: { canonical: "/Services" } } : {}),
  openGraph: { title: "Services | Unnity Media", description, type: "website", ...(site.url ? { url: `${site.url}/Services` } : {}) },
  twitter: { card: "summary_large_image", title: "Services | Unnity Media", description },
};
export default function Page() { return <DirectoryPage />; }
