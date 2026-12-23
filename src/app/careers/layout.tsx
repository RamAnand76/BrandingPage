import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Careers",
  description: "Open roles at Rhevez, a small team that designs and builds websites, apps and AI tools for businesses.",
  alternates: { canonical: "https://rhevez.com/careers" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
