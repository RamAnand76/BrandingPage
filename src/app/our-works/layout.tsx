import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Work: Websites, Apps and Brands",
  description: "Websites, web apps, AI tools and brand identities Rhevez has designed and built for businesses. See the projects and what each one does.",
  alternates: { canonical: "https://rhevez.com/our-works" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
