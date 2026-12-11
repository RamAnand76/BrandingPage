// Solutions are packaged outcomes (what the client gets); services are capabilities (what Rhevez does).
// Everything here is DRAFT copy for the team to approve. Prices are left out on purpose:
// add `from: { inr: "...", usd: "..." }` to a tier and its "from" price appears on the pages.
// Pages stay noindex and out of the sitemap until `SOLUTIONS_APPROVED` is true.
export const SOLUTIONS_APPROVED = false;

export interface Tier {
  name: string;
  summary: string;
  includes: string[];
  /** Leave unset until the team approves a price; the page then shows "Get a quote". */
  from?: { inr: string; usd: string };
  /** Shown instead of a price when there is no "from" price, e.g. "Custom quote". */
  priceNote?: string;
  popular?: boolean;
  /** What the button says: a specific next step, not a generic "ask" */
  cta: string;
}

export interface Solution {
  slug: string;
  title: string;
  /** Accent colour for this solution (a brand blue, cyan, indigo or sky) */
  accent: string;
  tagline: string;
  /** One sentence for cards and search results */
  summary: string;
  forWho: string;
  /** Existing services this solution draws on */
  services: string[];
  /** Fill in once the team confirms a real timeline for the package */
  timeline?: string;
  tiers: Tier[];
}

export const solutions: Solution[] = [
  {
    slug: "mvp-web-app",
    accent: "#3b82f6",
    title: "MVP & Web App Build",
    tagline: "A first version you can put in front of real users.",
    summary: "Turn a product idea into a working web or mobile app you can put in front of real users.",
    forWho: "Founders and teams with a product idea and no engineering team.",
    services: ["Web & Mobile", "Product Engineering"],
    tiers: [
      {
        name: "Prototype",
        priceNote: "Talk with our team",
        cta: "Scope a prototype",
        summary: "A clear plan and something you can click through.",
        includes: ["Scoping workshop and feature list", "User flows and screen designs", "Clickable prototype", "Technical plan and estimate"],
      },
      {
        name: "MVP",
        priceNote: "Talk with our team",
        cta: "Plan the MVP",
        summary: "A working first release in production.",
        popular: true,
        includes: ["Everything in Prototype", "Web or mobile app with the core features", "Sign-in and database", "Deployment to production", "Handover documentation"],
      },
      {
        name: "Full product",
        priceNote: "Talk with our team",
        cta: "Discuss a roadmap",
        summary: "Build past the first release with a dedicated team.",
        includes: ["A roadmap beyond the MVP", "Integrations and AI features", "Dedicated engineers and designer", "Ongoing support"],
      },
    ],
  },
  {
    slug: "business-website",
    accent: "#22d3ee",
    title: "Business Website Launch",
    tagline: "A website built for phones, with a form that reaches you.",
    summary: "A modern website for your business, designed for mobile and built to turn visitors into enquiries.",
    forWho: "Businesses that need a credible website, new or replacing an old one.",
    services: ["Web & Mobile", "Graphic Design"],
    tiers: [
      {
        name: "Landing page",
        from: { inr: "₹20,000", usd: "$500" },
        cta: "Brief a landing page",
        summary: "One focused page for one offer.",
        includes: ["Custom design for mobile and desktop", "Contact form with email alerts", "Analytics set up", "Hosting and launch"],
      },
      {
        name: "Business website",
        from: { inr: "₹45,000", usd: "$1,200" },
        cta: "Plan the site",
        summary: "A complete multi-page site.",
        popular: true,
        includes: ["Everything in Landing page", "Several pages: home, services, about, contact", "Brand-aligned design", "On-page search basics", "Speed and accessibility checks"],
      },
      {
        name: "Web platform",
        from: { inr: "₹1,20,000", usd: "$3,000" },
        cta: "Discuss the platform",
        summary: "A site with custom features.",
        includes: ["Online store, booking or customer portal", "Custom integrations", "Admin tools for your team", "Ongoing support"],
      },
    ],
  },
  {
    slug: "ai-assistant",
    accent: "#818cf8",
    title: "AI Assistant & Automation",
    tagline: "An assistant or automation for one repetitive task.",
    summary: "An AI assistant or automated workflow that takes a repetitive task off your team.",
    forWho: "Teams buried in repetitive questions, data entry or manual follow-ups.",
    services: ["AI & Automation"],
    tiers: [
      {
        name: "Assistant pilot",
        from: { inr: "₹20,000", usd: "$500" },
        cta: "Pick a use case",
        summary: "A simple assistant on a ready AI model, for one task.",
        includes: ["Use-case workshop", "Assistant built on your own content", "Added to your website or app", "Testing and handover"],
      },
      {
        name: "Workflow automation",
        priceNote: "Custom quote",
        cta: "Map the workflow",
        summary: "Connect the tools you already use.",
        popular: true,
        includes: ["Everything in Assistant pilot", "Automation across your existing tools", "Approval steps where a person should decide", "Monitoring and error alerts"],
      },
      {
        name: "AI system",
        priceNote: "Custom quote",
        cta: "Discuss the system",
        summary: "A custom AI product or deeper integration.",
        includes: ["Custom models or pipelines", "Integration with internal systems", "Security and access review", "Ongoing support"],
      },
    ],
  },
  {
    slug: "brand-identity",
    accent: "#38bdf8",
    title: "Brand Identity Pack",
    tagline: "A logo and brand kit you can use everywhere.",
    summary: "A logo and brand system, ready to use across your website, social media and launch materials.",
    forWho: "New and growing businesses that need a consistent, professional look.",
    services: ["Graphic Design", "Motion Graphics"],
    tiers: [
      {
        name: "Logo & basics",
        from: { inr: "₹12,000", usd: "$300" },
        cta: "Start the logo",
        summary: "The core marks and a simple palette.",
        includes: ["Logo concepts and one refined direction", "Colours and typography", "Logo files for web and print"],
      },
      {
        name: "Brand kit",
        from: { inr: "₹30,000", usd: "$800" },
        cta: "Build the kit",
        summary: "Everything to stay consistent.",
        popular: true,
        includes: ["Everything in Logo & basics", "Brand guidelines", "Social media templates", "Business stationery"],
      },
      {
        name: "Launch campaign",
        from: { inr: "₹60,000", usd: "$1,500" },
        cta: "Plan the launch",
        summary: "A brand plus the visuals to announce it.",
        includes: ["Everything in Brand kit", "Launch graphics and short motion pieces", "Website visuals", "Ongoing design support"],
      },
    ],
  },
];

export const getSolution = (slug: string) => solutions.find((s) => s.slug === slug);
