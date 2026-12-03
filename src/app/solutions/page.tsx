import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { SolutionsList } from "@/components/solutions/SolutionsList";
import { SOLUTIONS_APPROVED } from "@/lib/solutions";

export const metadata: Metadata = {
  title: "Solutions",
  description: "Packaged outcomes from Rhevez: MVP and web app builds, business websites, AI assistants and brand identity, each with clear packages.",
  alternates: { canonical: "https://rhevez.com/solutions" },
  robots: SOLUTIONS_APPROVED ? undefined : { index: false, follow: false },
};

export default function SolutionsPage() {
  return (
    <div className="min-h-screen bg-black text-foreground flex flex-col">
      <Navigation />
      <main className="flex-1 w-full">
        <SolutionsList />
      </main>
      <div className="bg-black">
        <Footer />
      </div>
    </div>
  );
}
