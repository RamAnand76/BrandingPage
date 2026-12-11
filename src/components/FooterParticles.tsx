"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { ParticleImage } from "@/components/ParticleImage";

// WebGL only runs in the browser; loading it lazily keeps it out of the page's first bundle.
const Particles = dynamic(() => import("@/components/ui/Particles"), { ssr: false });

const COLORS = ["#3b82f6", "#22d3ee", "#8b5cf6", "#60a5fa", "#ffffff"];
const HAND_COLORS = ["#3b82f6", "#60a5fa", "#22d3ee", "#a78bfa", "#8b5cf6"];

export const FooterParticles = () => {
  const [mobile, setMobile] = useState(false);
  useEffect(() => setMobile(window.matchMedia("(max-width: 767px)").matches), []);

  return (
    <div
      aria-hidden
      className="relative h-[320px] md:h-[480px] w-full overflow-hidden"
      style={{
        maskImage: "linear-gradient(to bottom, transparent, black 12%, black 82%, transparent)",
        WebkitMaskImage: "linear-gradient(to bottom, transparent, black 12%, black 82%, transparent)",
      }}
    >
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[radial-gradient(ellipse_60%_70%_at_50%_100%,rgba(59,130,246,0.35),rgba(139,92,246,0.18)_45%,transparent_75%)]" />
      <Particles
        className="absolute inset-0"
        particleColors={COLORS}
        particleCount={mobile ? 400 : 1200}
        particleSpread={15}
        speed={0.18}
        particleBaseSize={mobile ? 70 : 85}
        sizeRandomness={1.2}
        alphaParticles
        glow={1.4}
        twinkle={0.5}
        cameraDistance={22}
        pixelRatio={1.5}
        moveParticlesOnHover
        clickBurst={false}
        opacity={0.6}
      />
      {/* Handshake: Font Awesome Free icon (CC BY 4.0) via Streamline. */}
      <ParticleImage src="/footer/handshake.svg" colors={HAND_COLORS} className="absolute inset-0 h-full w-full" />
    </div>
  );
};
