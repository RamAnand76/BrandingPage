"use client";

import { HeroFrame } from "./hero/HeroFrame";
import { CustomBackground } from "./hero/CustomBackground";
import { Wordmark } from "./hero/Wordmark";
import { HeroDescription } from "./hero/HeroDescription";
import { HeroActions } from "./hero/HeroActions";
import { Signature } from "./hero/Signature";
import { BottomCategories } from "./hero/BottomCategories";
import { HeroStatusBar } from "./hero/HeroStatusBar";

// Layout follows the Mattis studio hero: compact frame, wordmark with a "Studio" tag,
// small description beside a founder badge, signature breaking the frame, categories at the bottom,
// and a status bar under the frame.
export const HeroSection = () => {
    return (
        <section className="relative w-full min-h-[100svh] md:min-h-0 md:h-[calc(100vh/var(--page-zoom,1))] flex flex-col overflow-hidden bg-[#050505] selection:bg-[#3275F8]/30 selection:text-white">
            <CustomBackground />

            {/* Phones: frame in the flow, 20px from each side. md+: frame centred in the viewport, like the reference. */}
            <div className="relative w-full flex-1 flex items-center justify-center px-5 pt-28 pb-10 md:absolute md:inset-0 md:p-0 z-20">
                <HeroFrame>
                    <div className="w-full flex-1 p-5 md:p-[calc(36px/var(--page-zoom,1))] flex flex-col relative z-20">
                        {/* Soft scrim so small copy stays readable over the bright folds */}
                        <div className="absolute inset-y-0 left-0 w-[70%] -z-10 pointer-events-none bg-gradient-to-r from-black/60 via-black/30 to-transparent" />

                        <div className="text-[11px] md:text-[12px] tracking-[0.18em] text-white/70 uppercase">
                            Est. <span className="text-[#3275F8]">2026</span>
                        </div>

                        <Wordmark />

                        <div className="mt-6 md:mt-10">
                            <HeroDescription />
                            <HeroActions />
                        </div>

                        <BottomCategories />
                    </div>
                    <Signature />
                </HeroFrame>
            </div>

            <HeroStatusBar />
        </section>
    );
};
