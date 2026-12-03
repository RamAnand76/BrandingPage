"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { useContactModal } from "@/context/ContactModalContext";
import type { Solution } from "@/lib/solutions";

const Eyebrow = ({ children }: { children: string }) => (
  <span className="inline-flex items-center gap-2.5 text-[11px] tracking-[0.28em] uppercase text-white/70">
    <span className="w-1.5 h-1.5 rounded-full bg-[#3b82f6] shadow-[0_0_10px_#3b82f6]" />
    {children}
  </span>
);

export const SolutionView = ({ solution: s, others }: { solution: Solution; others: Solution[] }) => {
  const { setContactModalOpen } = useContactModal();
  const quote = () => setContactModalOpen(true);

  return (
    <div className="bg-black">
      <header className="relative overflow-hidden pt-32 pb-14 lg:pt-40 lg:pb-20">
        <div className="absolute -top-40 right-[5%] w-[620px] h-[620px] rounded-full bg-[#2563eb]/[0.1] blur-[150px] pointer-events-none" />
        <div className="relative mx-auto max-w-[1240px] px-6 md:px-12">
          <Link href="/solutions" className="text-sm text-white/60 hover:text-white transition-colors">
            ← All solutions
          </Link>
          <div className="mt-8">
            <Eyebrow>Solution</Eyebrow>
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-[18ch] text-[clamp(38px,6.5vw,88px)] leading-[0.98] font-extrabold tracking-[-0.045em] text-white"
          >
            {s.title}
          </motion.h1>
          <p className="mt-6 max-w-[52ch] text-base md:text-lg leading-relaxed text-white/65">{s.summary}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              onClick={quote}
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[13px] font-semibold text-black outline-none hover:bg-neutral-200 focus-visible:ring-2 focus-visible:ring-[#3b82f6] transition-colors"
            >
              Get a quote <ArrowUpRight className="w-4 h-4" />
            </button>
            <span className="text-sm text-white/55">For: {s.forWho}</span>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-[1240px] px-6 md:px-12 pb-16 md:pb-24">
        <Eyebrow>Packages</Eyebrow>
        <h2 className="mt-5 max-w-[18ch] text-[clamp(30px,4.5vw,56px)] leading-[1.02] font-extrabold tracking-[-0.035em] text-white">
          Pick where you are today
        </h2>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
          {s.tiers.map((t) => (
            <article
              key={t.name}
              className={`relative flex flex-col rounded-[22px] border p-7 ${
                t.popular ? "border-[#3b82f6]/50 bg-gradient-to-b from-[#2563eb]/[0.12] to-transparent" : "border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent"
              }`}
            >
              {t.popular && (
                <span className="absolute right-5 top-5 rounded-full bg-[#2563eb] px-3 py-1 text-[11px] font-medium text-white">Recommended</span>
              )}
              <h3 className="text-xl font-bold tracking-tight text-white">{t.name}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-white/60">{t.summary}</p>
              <p className="mt-6 text-[26px] font-extrabold tracking-[-0.03em] text-white">
                {t.from ? (
                  <>
                    <span className="text-sm font-medium text-white/55">From </span>
                    {t.from.inr}
                    <span className="ml-2 text-base font-medium text-white/50">/ {t.from.usd}</span>
                  </>
                ) : (
                  "Get a quote"
                )}
              </p>
              <ul className="mt-6 grid gap-3 flex-1">
                {t.includes.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] text-white/80">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#3b82f6]" />
                    {item}
                  </li>
                ))}
              </ul>
              <button
                onClick={quote}
                className="mt-8 w-full rounded-full border border-white/25 px-6 py-3 text-[13px] font-medium text-white outline-none hover:border-[#22d3ee]/60 hover:bg-white/5 focus-visible:ring-2 focus-visible:ring-[#3b82f6] transition-colors"
              >
                Ask about {t.name}
              </button>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm text-white/50">
          {s.timeline ? `Typical timeline: ${s.timeline}. ` : "Timeline and final scope are agreed in a short scoping call. "}
          Built with our {s.services.join(" and ")} {s.services.length > 1 ? "services" : "service"}.
        </p>
      </section>

      <section className="mx-auto max-w-[1240px] px-6 md:px-12 pb-24">
        <h2 className="text-lg font-semibold text-white/80">Other solutions</h2>
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {others.map((o) => (
            <Link
              key={o.slug}
              href={`/solutions/${o.slug}`}
              className="rounded-2xl border border-white/10 p-5 outline-none hover:border-[#3b82f6]/40 focus-visible:ring-2 focus-visible:ring-[#3b82f6] transition-colors"
            >
              <span className="block font-semibold text-white">{o.title}</span>
              <span className="mt-1 block text-sm text-white/55">{o.tagline}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};
