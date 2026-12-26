import Dashboard from "../Dashboard";
export const metadata = {
  title: "Page Editor V1",
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
};

export default function Pages() {
  return <Dashboard initialView="pages" />;
}
