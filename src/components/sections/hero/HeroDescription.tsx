import { motion } from "framer-motion";

export const HeroDescription = () => {
  return (
    <motion.p
      className="max-w-[340px] text-[12px] md:text-[13px] leading-[1.55] font-medium uppercase tracking-[0.02em] text-white"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 1.2 }}
    >
      We engineer <span className="text-white/60">AI-powered</span> digital products for{" "}
      <span className="text-white/60">ambitious businesses</span>, from the first sketch to launch.
    </motion.p>
  );
};
