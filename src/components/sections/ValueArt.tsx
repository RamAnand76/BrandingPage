"use client";

import { motion } from "framer-motion";

// One thin-line drawing per value, each showing the idea itself (a route that ships, a bezier curve,
// a direct line between two parties, a stepped climb). The strokes draw in once when the card scrolls into view.
const draw = (delay = 0) => ({
  initial: { pathLength: 0 },
  whileInView: { pathLength: 1 },
  viewport: { once: true, margin: "-10% 0px" },
  transition: { duration: 1.3, delay, ease: [0.22, 1, 0.36, 1] as const },
});
const pop = (delay: number) => ({
  initial: { opacity: 0, scale: 0.6 },
  whileInView: { opacity: 1, scale: 1 },
  viewport: { once: true, margin: "-10% 0px" },
  transition: { duration: 0.4, delay },
});

const C = "#7ab0ff";

export const ValueArt = ({ kind }: { kind: number }) => (
  <div aria-hidden className="h-[150px] w-full overflow-hidden rounded-2xl border border-white/[0.07] bg-[#06070b]">
    <svg viewBox="0 0 300 150" className="h-full w-full" fill="none" stroke={C} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="0" y1="128" x2="300" y2="128" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
      {kind === 0 && (
        <>
          {/* a route with milestones that ends in a shipped, filled node */}
          <motion.path d="M34 98 H128 C160 98 170 52 204 52 H262" {...draw()} />
          <motion.circle cx="34" cy="98" r="6" fill="#06070b" {...pop(0.1)} />
          <motion.circle cx="128" cy="98" r="6" fill="#06070b" {...pop(0.5)} />
          <motion.circle cx="262" cy="52" r="7" fill={C} {...pop(1.1)} />
          <motion.path d="M258.5 52 l2.7 2.8 l4.6 -5.4" stroke="#06070b" strokeWidth="1.6" {...draw(1.2)} />
        </>
      )}
      {kind === 1 && (
        <>
          {/* a bezier curve with its anchors and handles, as in a design tool */}
          <motion.path d="M40 104 C112 104 118 34 200 42 S262 96 268 62" {...draw()} />
          <motion.path d="M40 104 L112 104 M200 42 L146 38" stroke="rgba(122,176,255,0.45)" strokeWidth="1" strokeDasharray="3 4" {...draw(0.4)} />
          <motion.rect x="35" y="99" width="10" height="10" fill="#06070b" {...pop(0.2)} />
          <motion.rect x="195" y="37" width="10" height="10" fill="#06070b" {...pop(0.6)} />
          <motion.circle cx="112" cy="104" r="3.5" fill={C} {...pop(0.8)} />
          <motion.circle cx="146" cy="38" r="3.5" fill={C} {...pop(0.9)} />
        </>
      )}
      {kind === 2 && (
        <>
          {/* two parties, one straight line, nothing in between */}
          <motion.circle cx="64" cy="76" r="24" {...draw()} />
          <motion.circle cx="236" cy="76" r="24" {...draw(0.15)} />
          <motion.path d="M88 76 H212" {...draw(0.5)} />
          <motion.circle cx="64" cy="76" r="5" fill={C} {...pop(0.3)} />
          <motion.circle cx="236" cy="76" r="5" fill={C} {...pop(0.45)} />
        </>
      )}
      {kind === 3 && (
        <>
          {/* a stepped climb where each step is wider than the last */}
          <motion.path d="M30 118 H82 V96 H138 V72 H196 V46 H270" {...draw()} />
          <motion.circle cx="270" cy="46" r="6" fill={C} {...pop(1.2)} />
        </>
      )}
    </svg>
  </div>
);
