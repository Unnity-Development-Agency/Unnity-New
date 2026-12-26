import Dashboard from "../Dashboard";

export const metadata = { title:"URLs & redirects",robots:{index:false,follow:false} };
export default function Urls() {
  return <Dashboard initialView="routes"/>;
}
