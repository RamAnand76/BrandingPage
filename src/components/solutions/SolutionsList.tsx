"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { solutions } from "@/lib/solutions";

const Eyebrow = ({ children }: { children: string }) => (
  <span className="inline-flex items-center gap-2.5 text-[11px] tracking-[0.28em] uppercase text-white/70">
    <span className="w-1.5 h-1.5 rounded-full bg-[#3b82f6] shadow-[0_0_10px_#3b82f6]" />
    {children}
  </span>
);

const TINTS = [
  { glow: "bg-[#2563eb]/45", chip: "text-[#93c5fd] border-[#3b82f6]/30 bg-[#2563eb]/10" },
  { glow: "bg-[#22d3ee]/35", chip: "text-[#67e8f9] border-[#22d3ee]/30 bg-[#22d3ee]/10" },
  { glow: "bg-[#6366f1]/45", chip: "text-[#a5b4fc] border-[#6366f1]/30 bg-[#6366f1]/10" },
  { glow: "bg-[#38bdf8]/35", chip: "text-[#7dd3fc] border-[#38bdf8]/30 bg-[#38bdf8]/10" },
];

export const SolutionsList = () => (
  <section className="relative bg-black pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
    <div className="absolute -top-40 right-[5%] w-[620px] h-[620px] rounded-full bg-[#2563eb]/[0.1] blur-[150px] pointer-events-none" />
    <div className="relative mx-auto max-w-[1240px] px-6 md:px-12">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
        <Eyebrow>Solutions</Eyebrow>
        <h1 className="mt-5 max-w-[16ch] text-[clamp(40px,7vw,96px)] leading-[0.98] font-extrabold tracking-[-0.045em] text-white">
          Packaged outcomes, scoped up front
        </h1>
        <p className="mt-6 max-w-[56ch] text-base md:text-lg leading-relaxed text-white/65">
          Services are what we do. Solutions are what you get: a defined result, with a package for where you are today. Each one lists exactly what is included, and the price is agreed after a short scoping call.
        </p>
      </motion.div>

      <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-4">
        {solutions.map((s, i) => (
          <motion.div
            key={s.slug}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: (i % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link
              href={`/solutions/${s.slug}`}
              className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[22px] border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent p-7 md:p-9 min-h-[300px] outline-none hover:border-[#3b82f6]/40 focus-visible:ring-2 focus-visible:ring-[#3b82f6] transition-colors duration-500"
            >
              <div aria-hidden className={`pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full blur-3xl opacity-100 transition-opacity duration-500 group-hover:opacity-100 ${TINTS[i % 4].glow}`} />
              <div className="relative">
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white">{s.title}</h2>
                <p className="mt-2 text-white/80">{s.tagline}</p>
                <p className="mt-4 max-w-[44ch] text-[15px] leading-relaxed text-white/55">{s.summary}</p>
              </div>
              <div className="relative mt-8">
                <div className="flex flex-wrap gap-2">
                  {s.tiers.map((t) => (
                    <span key={t.name} className={`rounded-full border px-3 py-1 text-[12px] ${TINTS[i % 4].chip}`}>
                      {t.name}
                    </span>
                  ))}
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm text-white/80 group-hover:text-white transition-colors">
                  See packages <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
