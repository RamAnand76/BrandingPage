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

export const metadata: Metadata = {
  metadataBase: new URL('https://rhevez.com'),
  title: {
    template: "%s | Rhevez",
    default: "Rhevez — AI-Powered Product Engineering Studio",
  },
  description: "We engineer AI-powered digital products for ambitious businesses. Rhevez (Rhevez LLP) delivers design-first product engineering, custom AI systems, cyber security and digital marketing.",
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
  alternates: {
    canonical: "https://rhevez.com",
  },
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
    title: "Rhevez — AI-Powered Product Engineering Studio",
    description: "We engineer AI-powered digital products for ambitious businesses. AI powered. Human focused.",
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
  "description": "Rhevez is an AI and software development company based in India, building custom digital products, AI systems, and software solutions for businesses.",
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
    "name": "Rhevez Core Services",
    "itemListElement": [
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Product Engineering", "description": "Premium software development including Next.js web apps, mobile apps, and robust API architectures." } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "AI & Autonomous Agents", "description": "Custom agentic intelligence pipelines, LLM fine-tuning, and automated operational orchestration." } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Brand Identity Design", "description": "Visionary visual direction, typography packages, and custom logo systems for scaling startups." } }
    ]
  }
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://rhevez.com/#website",
  "name": "Rhevez",
  "url": "https://rhevez.com/",
  "publisher": { "@id": "https://rhevez.com/#organization" },
  "potentialAction": {
    "@type": "SearchAction",
    "target": { "@type": "EntryPoint", "urlTemplate": "https://rhevez.com/?q={search_term_string}" },
    "query-input": "required name=search_term_string"
  }
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    { "@type": "Question", "name": "What services does Rhevez offer?", "acceptedAnswer": { "@type": "Answer", "text": "Rhevez specializes in high-fidelity Product Engineering, autonomous AI & Machine Learning workflow designs, and modern Brand Identity systems." } },
    { "@type": "Question", "name": "How does Rhevez collaborate with startups?", "acceptedAnswer": { "@type": "Answer", "text": "We operate in a 5-step collaboration timeline including Discovery, Strategy & blueprinting, Bespoke Production, Security Hardening, and Launch & Scaling." } }
  ]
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
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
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
