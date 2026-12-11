import { ReactNode } from 'react';
import { motion } from 'framer-motion';

// Measured from the Mattis hero once its entrance animation settles (same at 1280, 1440 and 1898 wide):
// a fixed 740x450 frame centred in the viewport, 1px border and guide lines at 18% white,
// 8px solid corner dots, and guide lines that run from the middle of each edge out to the screen edges.
// On phones the frame is the screen width minus 20px a side, with only the vertical guide lines.
// Rendered sizes are divided by --page-zoom so they stay true under the site's 75% zoom on desktop.
const Z = "var(--page-zoom, 1)";
const px = (n: number) => `calc(${n}px / ${Z})`;

const CornerAnchor = ({
  position,
}: {
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
}) => {
  const positionClasses = {
    "top-left": "top-0 left-0 -translate-x-1/2 -translate-y-1/2",
    "top-right": "top-0 right-0 translate-x-1/2 -translate-y-1/2",
    "bottom-left": "bottom-0 left-0 -translate-x-1/2 translate-y-1/2",
    "bottom-right": "bottom-0 right-0 translate-x-1/2 translate-y-1/2",
  }[position];

  return <span aria-hidden className={`absolute z-30 rounded-full bg-white ${positionClasses}`} style={{ width: px(8), height: px(8) }} />;
};

export const HeroFrame = ({ children }: { children: ReactNode }) => {
  return (
    <div className="relative z-10 w-full md:w-[calc(740px/var(--page-zoom,1))] md:h-[calc(450px/var(--page-zoom,1))]">
      <motion.div
        className="relative h-full w-full border-solid border-white/[0.18] bg-white/[0.03] flex flex-col"
        style={{ borderWidth: px(1) }}
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.45 }}
      >
        <CornerAnchor position="top-left" />
        <CornerAnchor position="top-right" />
        <CornerAnchor position="bottom-left" />
        <CornerAnchor position="bottom-right" />

        {/* Guide lines to the screen edges; the hero section clips them */}
        <span aria-hidden className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-full bg-white/[0.18] pointer-events-none hidden md:block" style={{ width: `calc(100vw / ${Z})`, height: px(1) }} />
        <span aria-hidden className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-full bg-white/[0.18] pointer-events-none hidden md:block" style={{ width: `calc(100vw / ${Z})`, height: px(1) }} />
        <span aria-hidden className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-full bg-white/[0.18] pointer-events-none" style={{ height: `calc(100vh / ${Z})`, width: px(1) }} />
        <span aria-hidden className="absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-full bg-white/[0.18] pointer-events-none" style={{ height: `calc(100vh / ${Z})`, width: px(1) }} />

        {children}
      </motion.div>
    </div>
  );
};
