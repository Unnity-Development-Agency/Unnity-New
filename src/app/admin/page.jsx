import Dashboard from "./Dashboard";

export const metadata = {
  title: "Site manager",
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
};

export default function AdminPage() {
  return <Dashboard />;
}
