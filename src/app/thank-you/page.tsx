import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ThankYou } from "@/components/ThankYou";

export const metadata: Metadata = {
  title: "Thank you",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <div className="min-h-screen bg-black text-foreground flex flex-col">
      <Navigation />
      <main className="flex-1 w-full">
        <ThankYou />
      </main>
      <div className="bg-black">
        <Footer />
      </div>
    </div>
  );
}
