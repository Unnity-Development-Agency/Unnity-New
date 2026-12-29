import { serviceMetadata } from "../../components/services/service-seo";
import FilmPage from "./FilmPage";
export const metadata = serviceMetadata({ slug: "ai-generated-videos" });

export default function Page() { return <FilmPage description={metadata.description} />; }
