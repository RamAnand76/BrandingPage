"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export const HeroActions = () => {
  return (
    <motion.div
      className="mt-6 z-30"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 1.5 }}
    >
      <Link
        href="/our-works"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black text-[13px] font-semibold outline-none hover:bg-neutral-200 focus-visible:ring-2 focus-visible:ring-[#3b82f6] transition-colors"
      >
        See our work
        <ArrowUpRight className="w-4 h-4" />
      </Link>
    </motion.div>
  );
};
