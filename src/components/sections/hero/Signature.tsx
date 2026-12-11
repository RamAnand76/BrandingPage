import { motion } from "framer-motion";
import Image from "next/image";

export const Signature = () => {
  return (
    <motion.div
      className="absolute right-[-8%] bottom-[16%] md:right-[-10%] md:bottom-[-4%] z-40 pointer-events-none w-[52%] md:w-[46%]"
      initial={{ clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)", opacity: 0 }}
      animate={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)", opacity: 1 }}
      transition={{ duration: 2.5, ease: "easeInOut", delay: 1.0 }}
    >
      <Image
        src="/signature.svg"
        alt="Signature"
        width={800}
        height={300}
        className="w-full h-auto drop-shadow-2xl object-contain"
        priority
      />
    </motion.div>
  );
};
