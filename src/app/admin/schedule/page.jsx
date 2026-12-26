import Dashboard from "../Dashboard";

export const metadata = { title: "Publish schedule", robots: { index: false, follow: false } };

export default function SchedulePage() {
  return <Dashboard initialView="schedule" />;
}
