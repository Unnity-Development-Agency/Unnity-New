import Dashboard from "../../Dashboard";

export const metadata = { title:"Services | Page Editor V1", robots:{index:false,follow:false} };

export default function ServicesEditor() {
  return <Dashboard initialView="pages" />;
}
