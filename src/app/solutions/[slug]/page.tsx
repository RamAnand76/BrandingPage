import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { SolutionView } from "@/components/solutions/SolutionView";
import { SOLUTIONS_APPROVED, getSolution, solutions } from "@/lib/solutions";

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

interface PageProps {
  params: { slug: string };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const s = getSolution(params.slug);
  if (!s) return { title: "Solution not found" };
  return {
    title: s.title,
    description: s.summary,
    alternates: { canonical: `https://rhevez.com/solutions/${s.slug}` },
    robots: SOLUTIONS_APPROVED ? undefined : { index: false, follow: false },
  };
}

export default function SolutionPage({ params }: PageProps) {
  const solution = getSolution(params.slug);
  if (!solution) notFound();
  return (
    <div className="min-h-screen bg-black text-foreground flex flex-col">
      <Navigation />
      <main className="flex-1 w-full">
        <SolutionView solution={solution} others={solutions.filter((s) => s.slug !== solution.slug)} />
      </main>
      <div className="bg-black">
        <Footer />
      </div>
    </div>
  );
}
