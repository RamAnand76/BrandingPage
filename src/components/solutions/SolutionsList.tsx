"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { solutions } from "@/lib/solutions";

const Eyebrow = ({ children }: { children: string }) => (
  <span className="inline-flex items-center text-[13px] text-white/60">
    
    {children}
  </span>
);

const LINES = ["What you can", "hire Rhevez for"];

export const SolutionsList = () => {
  return (
    <section className="relative bg-black pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
      <div className="relative mx-auto max-w-[1240px] px-6 md:px-12">
        <Eyebrow>Solutions</Eyebrow>
        <h1 className="mt-6 text-[clamp(40px,7vw,104px)] leading-[0.98] font-extrabold tracking-[-0.045em] text-white">
          {LINES.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.1em]">
              <motion.span
                className={`block ${i ? "accent-text" : ""}`}
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>
        <p className="mt-7 max-w-[52ch] text-base md:text-lg leading-relaxed text-white/65">
          Services describe what we do. A solution is the finished result, with a package for each stage you might be at. Starting prices are shown; the final price is set after a short call.
        </p>

        <div className="mt-16 border-t border-white/10">
          {solutions.map((s, i) => (
            <motion.div
              key={s.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.7, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              style={{ ["--a" as string]: s.accent }}
            >
              <Link
                href={`/solutions/${s.slug}`}
                className="group relative grid grid-cols-1 gap-5 overflow-hidden border-b border-white/10 py-9 outline-none md:grid-cols-[1.25fr_1fr_56px] md:items-center md:gap-10 md:py-12 focus-visible:ring-2 focus-visible:ring-[var(--a)]"
              >
                {/* colour sweeps up from the bottom on hover */}
                <span aria-hidden className="absolute inset-0 -z-0 translate-y-full bg-gradient-to-t from-[var(--a)]/[0.16] to-transparent transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0" />
                <div className="relative md:pl-2">
                  <h2 className="text-[clamp(28px,4vw,56px)] font-extrabold leading-[1.02] tracking-[-0.035em] text-white">{s.title}</h2>
                  <p className="mt-3 text-[15px] text-white/60 md:text-base">{s.tagline}</p>
                </div>
                <div className="relative">
                  <p className="max-w-[42ch] text-[15px] leading-relaxed text-white/60">{s.summary}</p>
                  <p className="mt-4 text-[13px] text-white/45">
                    {s.tiers.map((t, k) => (
                      <span key={t.name}>
                        {k > 0 && <span className="mx-2 text-[var(--a)]">/</span>}
                        {t.name}
                      </span>
                    ))}
                  </p>
                </div>
                <span className="relative hidden h-12 w-12 place-items-center rounded-full border border-white/20 text-white transition-colors duration-500 group-hover:border-[var(--a)] group-hover:bg-[var(--a)] group-hover:text-black md:grid">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
