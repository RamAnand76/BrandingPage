import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms for using rhevez.com and working with Rhevez LLP.",
  alternates: { canonical: "https://rhevez.com/terms-of-service" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
