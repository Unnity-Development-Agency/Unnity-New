import DirectoryPage from "./DirectoryPage";
import { directoryMetadata } from "../components/services/service-seo";

export const metadata = directoryMetadata();

export default function Page() {
  return <DirectoryPage city="Delhi" />;
}
