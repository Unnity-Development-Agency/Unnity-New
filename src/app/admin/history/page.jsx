import Dashboard from "../Dashboard";

export const metadata = { title:"Change history", robots:{index:false, follow:false} };

export default function HistoryPage() {
  return <Dashboard initialView="history" />;
}
