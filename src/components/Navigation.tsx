"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useContactModal } from "@/context/ContactModalContext";
import { useEffect, useState } from "react";
import { MobileMenuModal } from "@/components/MobileMenuModal";

const Navigation = () => {
  const { setContactModalOpen } = useContactModal();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Hide the island while scrolling down so it never sits over full-screen scenes; bring it back on scroll up.
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 80);
      if (Math.abs(y - lastY) > 6) {
        setHidden(y > lastY && y > 200);
        lastY = y;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* ── Mobile menu: one hamburger on every page, same links as desktop ── */}
      <MobileMenuModal isOpen={menuOpen} setIsOpen={setMenuOpen} />
      <button
        onClick={() => setMenuOpen(true)}
        aria-label="Open menu"
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[150] w-12 h-12 rounded-md bg-[#111]/80 backdrop-blur-md border border-white/10 flex items-center justify-center hover:bg-[#222]/90 transition-colors lg:hidden"
      >
        <Menu className="w-5 h-5 text-white/80" />
      </button>

      {/* ── Full-width navbar (at top) ── */}
      <AnimatePresence>
        {!scrolled && (
          <motion.nav
            key="full-nav"
            className="fixed inset-x-0 mx-auto w-full max-w-[1336px] flex items-center justify-between px-6 md:px-12 py-8 top-[1%] z-[100]"
            initial={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between w-full lg:w-auto lg:gap-6">
              <div className="flex items-center gap-6">
                <Link href="/" className="flex items-center gap-3 lg:gap-5 cursor-pointer">
                  <h1 className="sr-only">Rhevez LLP - We engineer AI-powered digital products for ambitious businesses.</h1>
                  <div className="w-8 h-8 lg:w-11 lg:h-11 relative flex-shrink-0">
                    <Image src="/lovable-uploads/logo.png" alt="Rhevez Logo" fill className="object-contain" />
                  </div>
                  <div className="relative h-[22px] w-[90px] lg:h-[44px] lg:w-[196px]">
                    <Image src="/text-white.png" alt="Rhevez" fill className="object-contain object-left" />
                  </div>
                </Link>
                <div className="h-4 w-[1px] bg-white/20 hidden 2xl:block" />
                <span className="text-[16px] font-medium text-white/70 hidden 2xl:block whitespace-nowrap tracking-wide">
                  AI <span className="text-[#3275F8]">powered.</span> Human <span className="text-[#00FF66]">focused.</span>
                </span>
              </div>

              <button
                onClick={() => setContactModalOpen(true)}
                className="flex lg:hidden items-center gap-2 px-3 py-1.5 rounded-sm bg-[#2563eb] text-white text-[10px] md:text-[12px] font-semibold tracking-widest uppercase hover:bg-[#2563eb]/85 transition-colors"
              >
                START A PROJECT
              </button>
            </div>

            <div className="hidden lg:flex items-center gap-5 whitespace-nowrap text-[13px] tracking-[0.05em] font-semibold uppercase text-white/90">
              <Link href="/our-works" className="hover:text-white transition-colors">WORKS</Link>
              <span className="text-white/20">/</span>
              <Link href="/solutions" className="hover:text-white transition-colors">SOLUTIONS</Link>
              <span className="text-white/20">/</span>
              <Link href="/case-studies" className="hover:text-white transition-colors">CASE STUDIES</Link>
              <span className="text-white/20">/</span>
              <Link href="/#features" className="hover:text-white transition-colors">SERVICES</Link>
              <span className="text-white/20">/</span>
              <Link href="/about" className="hover:text-white transition-colors">ABOUT</Link>
              <button
                onClick={() => setContactModalOpen(true)}
                className="flex shrink-0 items-center gap-2 ml-4 whitespace-nowrap px-5 py-2 rounded-md border border-[#2563eb] bg-[#2563eb] text-white text-[13px] tracking-[0.05em] font-semibold hover:bg-[#2563eb]/80 hover:shadow-[0_0_15px_rgba(50,117,248,0.3)] transition-all"
              >
                Start a project
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* ── Dynamic Island (after scroll) ── */}
      <AnimatePresence>
        {scrolled && !hidden && (
          <motion.div
            key="dynamic-island"
            className="fixed top-4 left-1/2 z-[100] hidden md:flex items-center"
            style={{ x: "-50%" }}
            initial={{ opacity: 0, y: -30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-6 px-5 py-3 rounded-full bg-[#0a0a0a]/90 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
              {/* Logo + Wordmark */}
              <Link href="/" className="flex items-center gap-2.5 cursor-pointer">
                <div className="w-6 h-6 relative flex-shrink-0">
                  <Image src="/lovable-uploads/logo.png" alt="Rhevez Logo" fill className="object-contain" />
                </div>
                <div className="relative hidden sm:block" style={{ height: "22px", width: "90px" }}>
                  <Image src="/text-white.png" alt="Rhevez" fill className="object-contain object-left" />
                </div>
              </Link>

              {/* Divider */}
              <div className="w-[1px] h-4 bg-white/15" />

              {/* Nav Links */}
              <div className="hidden sm:flex items-center gap-5 text-[10px] tracking-[0.12em] font-semibold uppercase text-white/70">
                <Link href="/our-works" className="hover:text-white transition-colors">WORKS</Link>
                <Link href="/solutions" className="hover:text-white transition-colors">SOLUTIONS</Link>
                <Link href="/case-studies" className="hover:text-white transition-colors">CASE STUDIES</Link>
                <Link href="/#features" className="hover:text-white transition-colors">SERVICES</Link>
                <Link href="/about" className="hover:text-white transition-colors">ABOUT</Link>
              </div>

              {/* Divider */}
              <div className="w-[1px] h-4 bg-white/15 hidden sm:block" />

              {/* Contact Button */}
              <button
                onClick={() => setContactModalOpen(true)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#3275F8] text-white text-[10px] font-bold tracking-widest uppercase hover:bg-[#3275F8]/85 transition-colors"
              >
                CONTACT
                <ArrowUpRight className="w-3 h-3" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;
