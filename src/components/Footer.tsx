"use client";

import { Instagram, Linkedin } from "lucide-react";
import { useEffect, useState } from "react";
import { ContactLinks } from "@/components/ContactLinks";
import Link from "next/link";
import Image from "next/image";
import { useContactModal } from "@/context/ContactModalContext";
import { motion } from "framer-motion";
import { FooterParticles } from "@/components/FooterParticles";

const STATEMENT = [
  { t: "Build" }, { t: "what" }, { t: "your" }, { t: "customers", lit: true }, { t: "will" }, { t: "love" }, { t: "to", }, { t: "use", lit: true },
] as { t: string; lit?: boolean }[];

const LINK = "relative text-[15px] text-white/80 hover:text-white transition-colors after:absolute after:left-0 after:-bottom-1 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-gradient-to-r after:from-[#3b82f6] after:via-[#22d3ee] after:to-[#8b5cf6] after:transition-transform after:duration-300 hover:after:scale-x-100";

const COLUMNS = [
  { title: "Company", links: [{ label: "Works", href: "/our-works" }, { label: "Solutions", href: "/solutions" }, { label: "Case studies", href: "/case-studies" }, { label: "About", href: "/about" }, { label: "Contact us", href: "#contact" }] },
  { title: "Services", links: [{ label: "Web & Apps", href: "/solutions/mvp-web-app" }, { label: "Business websites", href: "/solutions/business-website" }, { label: "AI & Automation", href: "/solutions/ai-assistant" }, { label: "Brand design", href: "/solutions/brand-identity" }] },
  { title: "Resources", links: [{ label: "FAQs", href: "/#faq" }, { label: "Terms of use", href: "/terms-of-service" }, { label: "Privacy policy", href: "/privacy-policy" }, { label: "Sitemap", href: "/sitemap.xml" }] },
];

const SOCIALS = [
  { label: "Rhevez on X", href: "https://x.com/Rhevez_LLP", icon: <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg> },
  { label: "Rhevez on Instagram", href: "https://www.instagram.com/rhevez_llp", icon: <Instagram className="w-3.5 h-3.5" /> },
  { label: "Rhevez on LinkedIn", href: "https://www.linkedin.com/company/rhevez/", icon: <Linkedin className="w-3.5 h-3.5" /> },
];

const Footer = () => {
  const [year, setYear] = useState(new Date().getFullYear());
  const { setContactModalOpen } = useContactModal();

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="w-full pt-4 pb-12 bg-black relative border-t border-white/[0.03] overflow-hidden">
      <FooterParticles />

      <div className="max-w-[1380px] mx-auto px-6 md:px-12 lg:px-16 relative z-10">
        {/* Statement row */}
        <div className="-mt-6 md:-mt-14 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <p className="font-extrabold tracking-[-0.035em] leading-[1.02] text-[clamp(34px,6vw,76px)] max-w-[16ch]">
            {STATEMENT.map((w, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                className={`inline-block mr-[0.24em] ${w.lit ? "accent-text" : "text-white/40"}`}
              >
                {w.t}
              </motion.span>
            ))}
          </p>
          <button
            onClick={() => setContactModalOpen(true)}
            className="self-start md:self-auto shrink-0 rounded-full bg-white text-black px-6 py-3 text-[13px] font-semibold hover:bg-neutral-200 transition-colors"
          >
            Start a project
          </button>
        </div>

        {/* Link columns */}
        <div className="mt-20 md:mt-28 grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="text-[13px] text-white/60 mb-5">{col.title}</h3>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    {l.href === "#contact" ? (
                      <button onClick={() => setContactModalOpen(true)} className={LINK}>{l.label}</button>
                    ) : (
                      <Link href={l.href} className={LINK}>{l.label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h3 className="text-[13px] text-white/60 mb-5">Contact</h3>
            <ul className="space-y-3">
              <li><a href="tel:+917012445960" className={LINK}>+91 70124 45960</a></li>
              <li><a href="mailto:info@rhevez.com" className={LINK}>info@rhevez.com</a></li>
            </ul>
            <ContactLinks className="mt-5" />
            <div className="flex items-center gap-2.5 mt-5">
              {SOCIALS.map((s) => (
                <a key={s.label} href={s.href} aria-label={s.label} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/70 hover:text-white hover:border-[#22d3ee]/60 transition-colors">
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-20 pt-6 border-t border-white/15 flex items-center justify-between gap-4">
          <span className="text-[13px] text-white/50">&copy; {year} Rhevez LLP. All rights reserved.</span>
          <div className="relative h-[20px] w-[84px] opacity-70">
            <Image src="/text-white.png" alt="Rhevez" fill className="object-contain object-right" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
