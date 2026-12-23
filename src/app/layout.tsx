import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import QueryProvider from "@/components/QueryProvider";
import SmoothScrolling from "@/components/SmoothScrolling";
import PageTransition from "@/components/ui/PageTransition";
import RouteTransition from "@/components/RouteTransition";
import Preloader from "@/components/Preloader";
import { ContactModalProvider } from "@/context/ContactModalContext";
import { CookieConsent } from "@/components/privacy/CookieConsent";
import Analytics from "@/components/Analytics";
import { solutions } from "@/lib/solutions";

export const metadata: Metadata = {
  metadataBase: new URL('https://rhevez.com'),
  title: {
    template: "%s | Rhevez",
    default: "Rhevez — Websites, Apps and AI Assistants for Businesses",
  },
  description: "Rhevez designs and builds business websites, web and mobile apps, AI assistants and brand identities for clients in India and abroad. Websites from ₹20,000 ($500).",
  keywords: [
    "Rhevez",
    "Rhevez LLP",
    "Rhevez company",
    "Rhevez India",
    "Rhevez AI",
    "revez",
    "AI powered. Human focused.",
    "We engineer AI-powered digital products for ambitious businesses",
    "Software Engineering Services",
    "AI Engineers",
    "Web Development",
    "Mobile Applications",
    "AI Agents",
    "UI/UX Design",
    "Brand Identity"
  ],
  authors: [{ name: "Rhevez" }],
  verification: {
    google: "ia9izdQwctLX-20p5INS7Mr0rAoO-0CIQTtXvDmw70w",
    yandex: "cbe2282ceccbf6db",
  },
  icons: {
    icon: "/lovable-uploads/logo.png",
    shortcut: "/lovable-uploads/logo.png",
    apple: "/lovable-uploads/logo.png",
  },
  openGraph: {
    title: "Rhevez — Websites, Apps and AI Assistants for Businesses",
    description: "Business websites, web and mobile apps, AI assistants and brand identities, for clients in India and abroad.",
    url: "https://rhevez.com",
    siteName: "Rhevez",
    images: [
      {
        url: "/lovable-uploads/link-preview.png",
        width: 1200,
        height: 630,
        alt: "Rhevez - AI-Powered Product Engineering Studio",
      },
      {
        url: "/lovable-uploads/logo.png",
        width: 512,
        height: 512,
        alt: "Rhevez Logo",
      }
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rhevez — AI-Powered Product Engineering Studio",
    description: "We engineer AI-powered digital products for ambitious businesses.",
    images: ["/lovable-uploads/link-preview.png", "/lovable-uploads/logo.png"],
  },
};

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://rhevez.com/#organization",
  "name": "Rhevez",
  "legalName": "Rhevez LLP",
  "alternateName": ["Rhevez LLP", "Rhevez company", "Rhevez India", "Rhevez AI"],
  "url": "https://rhevez.com",
  "logo": {
    "@type": "ImageObject",
    "url": "https://rhevez.com/lovable-uploads/logo.png",
    "width": 512,
    "height": 512
  },
  "description": "Rhevez is a design and software studio in India building business websites, web and mobile apps, AI assistants and brand identities for clients in India and abroad.",
  "email": "info@rhevez.com",
  "telephone": "+91-7012445960",
  "areaServed": ["IN", "GB", "US", "AU", "NZ", "SE", "CH"],
  "foundingDate": "2025",
  "knowsAbout": ["Software Development", "Artificial Intelligence", "Product Engineering", "Brand Identity", "Mobile App Development", "AI Agents"],
  "address": {
    "@type": "PostalAddress",
    "addressCountry": "IN"
  },
  "sameAs": [
    "https://www.linkedin.com/company/rhevez/",
    "https://www.instagram.com/rhevez_llp",
    "https://x.com/Rhevez_LLP"
  ],
  "founder": [
    { "@type": "Person", "name": "Ram Anand", "jobTitle": "Co-Founder" },
    { "@type": "Person", "name": "Jithu Francis", "jobTitle": "Co-Founder" },
    { "@type": "Person", "name": "Thejas Somarajan", "jobTitle": "Co-Founder" },
    { "@type": "Person", "name": "Kesavadas", "jobTitle": "Co-Founder" },
    { "@type": "Person", "name": "Kiran Rajeev", "jobTitle": "Co-Founder" },
    { "@type": "Person", "name": "B. VishnuNarayanan", "jobTitle": "Co-Founder" },
    { "@type": "Person", "name": "Arjun Kumar VS", "jobTitle": "Co-Founder" }
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Rhevez solutions",
    "itemListElement": solutions.map((s) => ({
      "@type": "Offer",
      "itemOffered": { "@type": "Service", "name": s.title, "description": s.summary, "url": `https://rhevez.com/solutions/${s.slug}` },
    })),
  }
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://rhevez.com/#website",
  "name": "Rhevez",
  "url": "https://rhevez.com/",
  "publisher": { "@id": "https://rhevez.com/#organization" }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        {/* Ad clicks skip the intro: mark the page before first paint so the server-rendered overlay never shows. */}
        <script dangerouslySetInnerHTML={{ __html: "if(/[?&](gclid|fbclid|utm_[a-z]+)=/.test(location.search))document.documentElement.classList.add('ad-visit')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
      </head>
      <body className="antialiased overflow-x-hidden">
        <QueryProvider>
          <TooltipProvider>
            <ContactModalProvider>
              <SmoothScrolling>
                <div className="min-h-screen bg-background w-full overflow-x-clip">
                  <Toaster />
                  <Sonner />
                  <CookieConsent />
                  <Analytics />
                  <Preloader />
                  <RouteTransition />
                  <PageTransition>{children}</PageTransition>
                </div>
              </SmoothScrolling>
            </ContactModalProvider>
          </TooltipProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
