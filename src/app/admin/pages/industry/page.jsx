import Dashboard from "../../Dashboard";

export const metadata = { title:"Industry | Page Editor V1", robots:{index:false,follow:false} };

export default function IndustryEditor() {
  return <Dashboard initialView="industry" />;
}
