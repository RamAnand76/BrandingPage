import Link from "next/link";
import { motion } from "framer-motion";

// Each category leads to the matching solution, so the row is a real shortcut, not decoration.
const categories = [
  { label: "AI & Automation", href: "/solutions/ai-assistant" },
  { label: "Web & Apps", href: "/solutions/mvp-web-app" },
  { label: "Brand Design", href: "/solutions/brand-identity" },
];

export const BottomCategories = () => {
  return (
    <motion.div
      className="w-full flex flex-wrap items-center justify-between gap-x-3 md:gap-x-5 gap-y-2 border-t border-white/10 pt-5 mt-10 md:mt-auto text-[13px] md:text-[15px] font-medium text-white/75 z-30"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 1.8 }}
    >
      {categories.map((cat) => (
        <Link
          key={cat.label}
          href={cat.href}
          className="underline-offset-[6px] decoration-[#3275F8] outline-none transition-colors hover:text-white hover:underline focus-visible:underline"
        >
          {cat.label}
        </Link>
      ))}
    </motion.div>
  );
};
