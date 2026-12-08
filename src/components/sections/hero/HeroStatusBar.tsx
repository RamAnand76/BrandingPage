"use client";

import { useEffect, useState } from "react";

const time = () =>
  new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date());

/** Strip under the frame: availability on the left, studio local time on the right. */
export const HeroStatusBar = () => {
  // Empty until mounted so server and client markup match.
  const [now, setNow] = useState("");
  useEffect(() => {
    setNow(time());
    const id = setInterval(() => setNow(time()), 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative z-20 mx-auto flex w-full max-w-[1336px] items-center justify-between gap-4 px-5 pb-24 text-[11px] md:text-[12px] uppercase tracking-[0.12em] text-white/70 md:absolute md:inset-x-0 md:bottom-0 md:px-12 md:pb-8">
      <span className="flex items-center gap-2">
        <span className="h-1.5 w-1.5 rounded-full bg-[#00FF66] shadow-[0_0_8px_#00FF66]" />
        Available for new projects
      </span>
      <span className="text-right">
        India{now && <span className="text-white">, {now} IST</span>}
      </span>
    </div>
  );
};
