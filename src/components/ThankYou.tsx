"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LEAD_SENT_KEY } from "@/lib/track";

const GADS = process.env.NEXT_PUBLIC_GADS_ID;
const GADS_LABEL = process.env.NEXT_PUBLIC_GADS_LEAD_LABEL;

export const ThankYou = () => {
  useEffect(() => {
    // Count the lead once: the form sets this flag on a successful submit; a reload or a direct visit counts nothing.
    // The flag is read inside the timer so a cancelled first run (React strict mode) doesn't use it up.
    // Tags load after consent via next/script, so give them a moment before firing.
    const fire = () => {
      let lead: { service?: string; budget?: string } | null = null;
      try {
        lead = JSON.parse(sessionStorage.getItem(LEAD_SENT_KEY) || "null");
        sessionStorage.removeItem(LEAD_SENT_KEY);
      } catch {
        return;
      }
      if (!lead) return;
      window.gtag?.("event", "generate_lead", { service: lead?.service, budget: lead?.budget });
      if (GADS && GADS_LABEL) window.gtag?.("event", "conversion", { send_to: `${GADS}/${GADS_LABEL}` });
      window.fbq?.("track", "Lead", { content_name: lead?.service });
    };
    const t = setTimeout(fire, 1200);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="mx-auto max-w-[1240px] px-6 pt-36 pb-24 md:px-12 lg:pt-44 lg:pb-32">
      <span className="text-[13px] text-white/60">Message received</span>
      <h1 className="mt-5 max-w-[16ch] text-[clamp(40px,7vw,96px)] font-extrabold leading-[0.98] tracking-[-0.045em] text-white">
        Thanks. <span className="accent-text">We&apos;ll be in touch.</span>
      </h1>
      <p className="mt-7 max-w-[52ch] text-base leading-relaxed text-white/65 md:text-lg">
        We read every message and reply by email. If it&apos;s a fit, the next step is a short call, after which we send a scope and a cost estimate.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/case-studies"
          className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[13px] font-semibold text-black outline-none transition-colors hover:bg-neutral-200 focus-visible:ring-2 focus-visible:ring-[#3b82f6]"
        >
          See case studies <ArrowUpRight className="h-4 w-4" />
        </Link>
        <Link
          href="/"
          className="inline-flex items-center rounded-full border border-white/25 px-6 py-3 text-[13px] font-medium text-white outline-none transition-colors hover:bg-white/5 focus-visible:ring-2 focus-visible:ring-[#3b82f6]"
        >
          Back to home
        </Link>
      </div>
    </section>
  );
};
