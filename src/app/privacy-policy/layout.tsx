import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Rhevez LLP collects, uses and protects the information you share through rhevez.com.",
  alternates: { canonical: "https://rhevez.com/privacy-policy" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
