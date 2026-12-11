"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useContactModal } from "@/context/ContactModalContext";
import type { Solution } from "@/lib/solutions";
import { ContactLinks } from "@/components/ContactLinks";

const Eyebrow = ({ children, accent }: { children: string; accent?: string }) => (
  <span className="inline-flex items-center text-[13px] text-white/60">
    {children}
  </span>
);

export const SolutionView = ({ solution: s, others }: { solution: Solution; others: Solution[] }) => {
  const { openContactFor } = useContactModal();
  const quote = () => openContactFor(s.title);

  // The audience sentence lights up word by word as it scrolls into view.
  const stRef = useRef<HTMLParagraphElement>(null);
  const [lit, setLit] = useState(0);
  const words = useMemo(() => s.forWho.split(" "), [s.forWho]);

  useEffect(() => {
    const onScroll = () => {
      const r = stRef.current?.getBoundingClientRect();
      if (!r) return;
      const h = window.innerHeight;
      const p = Math.min(1, Math.max(0, (h * 0.9 - r.top) / (h * 0.5)));
      setLit(Math.round(p * words.length));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [words.length]);

  return (
    <div className="bg-black" style={{ ["--a" as string]: s.accent }}>
      <header className="relative overflow-hidden pt-32 pb-16 lg:pt-40 lg:pb-24">
        <div className="relative mx-auto max-w-[1240px] px-6 md:px-12">
          <Link href="/solutions" className="text-sm text-white/55 transition-colors hover:text-white">
            ← All solutions
          </Link>
          <div className="mt-10">
            <Eyebrow accent={s.accent}>Solution</Eyebrow>
          </div>
          <h1 className="mt-6 max-w-[16ch] text-[clamp(38px,6.5vw,92px)] leading-[0.98] font-extrabold tracking-[-0.045em] text-white">
            <span className="block overflow-hidden pb-[0.1em]">
              <motion.span className="block" initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}>
                {s.title}
              </motion.span>
            </span>
          </h1>
          <p className="mt-6 max-w-[52ch] text-base leading-relaxed text-white/65 md:text-lg">{s.summary}</p>
          <button
            onClick={quote}
            className="mt-9 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[13px] font-semibold text-black outline-none transition-colors hover:bg-neutral-200 focus-visible:ring-2 focus-visible:ring-[var(--a)]"
          >
            Get a quote <ArrowUpRight className="h-4 w-4" />
          </button>
          <ContactLinks className="mt-4" />

          <dl className="mt-14 grid grid-cols-1 gap-y-6 border-t border-white/10 pt-8 text-sm sm:grid-cols-3 sm:gap-x-10">
            <div>
              <dt className="text-[13px] text-white/45">Built with</dt>
              <dd className="mt-2 text-white/80">{s.services.join(" · ")}</dd>
            </div>
            <div>
              <dt className="text-[13px] text-white/45">Timeline</dt>
              <dd className="mt-2 text-white/80">{s.timeline ?? "Agreed in a short scoping call"}</dd>
            </div>
            <div>
              <dt className="text-[13px] text-white/45">Packages</dt>
              <dd className="mt-2 text-white/80">{s.tiers.map((t) => t.name).join(" · ")}</dd>
            </div>
          </dl>
        </div>
      </header>

      <section className="mx-auto max-w-[1240px] px-6 py-16 md:px-12 md:py-24">
        <Eyebrow accent={s.accent}>Who it is for</Eyebrow>
        <p ref={stRef} className="mt-6 max-w-[22ch] text-[clamp(28px,4.4vw,60px)] font-semibold leading-[1.1] tracking-[-0.03em]" aria-label={s.forWho}>
          {words.map((w, i) => (
            <span key={i} aria-hidden className={`transition-colors duration-500 ${i < lit ? "text-white" : "text-white/25"}`}>
              {w}{" "}
            </span>
          ))}
        </p>
      </section>

      <section className="mx-auto max-w-[1240px] px-6 pb-20 md:px-12 md:pb-28">
        <Eyebrow accent={s.accent}>Packages</Eyebrow>
        <h2 className="mt-5 max-w-[20ch] text-[clamp(30px,4.5vw,58px)] font-extrabold leading-[1.02] tracking-[-0.035em] text-white">Start where you are</h2>

        <div className="relative mt-12">
          <span aria-hidden className="absolute bottom-6 left-[7px] top-6 hidden w-px bg-gradient-to-b from-[var(--a)] via-[var(--a)]/30 to-transparent md:block" />
          {s.tiers.map((t, i) => (
            <motion.article
              key={t.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8% 0px" }}
              transition={{ duration: 0.7, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="relative grid grid-cols-1 gap-6 border-t border-white/10 py-10 md:grid-cols-[minmax(0,260px)_1fr_190px] md:gap-10 md:pl-12"
            >
              <span aria-hidden className="absolute left-0 top-[46px] hidden h-[15px] w-[15px] rounded-full border-2 bg-black md:block" style={{ borderColor: s.accent, boxShadow: t.popular ? `0 0 16px ${s.accent}` : undefined, background: t.popular ? s.accent : "#000" }} />
              <div>
                <h3 className="text-2xl font-bold tracking-tight text-white">{t.name}</h3>
                {t.popular && <p className="mt-1 text-[13px]" style={{ color: s.accent }}>Recommended</p>}
                <p className="mt-3 text-[15px] leading-relaxed text-white/60">{t.summary}</p>
              </div>
              <ul className="grid gap-x-10 sm:grid-cols-2">
                {t.includes.map((item) => (
                  <li key={item} className="border-b border-white/[0.07] py-3 text-[15px] text-white/80">
                    {item}
                  </li>
                ))}
              </ul>
              <div className="md:text-right">
                <p className="text-xl font-extrabold tracking-[-0.02em] text-white">
                  {t.from ? (
                    <>
                      <span className="text-sm font-medium text-white/50">From </span>
                      {t.from.inr}
                      <span className="mt-1 block text-sm font-medium text-white/45">{t.from.usd}</span>
                    </>
                  ) : (
                    <span className="text-white/70">{t.priceNote ?? "Priced after a call"}</span>
                  )}
                </p>
                <button
                  onClick={quote}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm text-white outline-none transition-colors hover:text-[var(--a)] focus-visible:ring-2 focus-visible:ring-[var(--a)]"
                >
                  {t.cta} <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </motion.article>
          ))}
          <div className="border-t border-white/10" />
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-6 pb-24 md:px-12">
        <h2 className="text-base font-semibold text-white/70">Other solutions</h2>
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {others.map((o) => (
            <Link
              key={o.slug}
              href={`/solutions/${o.slug}`}
              className="group rounded-2xl border border-white/10 p-5 outline-none transition-colors hover:border-white/30 focus-visible:ring-2 focus-visible:ring-[#3b82f6]"
            >
              <span className="flex items-center justify-between font-semibold text-white">
                {o.title}
                <span className="h-2 w-2 rounded-full" style={{ background: o.accent }} />
              </span>
              <span className="mt-1 block text-sm text-white/55">{o.tagline}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};
