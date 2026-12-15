"use client";

import { useEffect } from "react";

// Any render/runtime error in a page lands here instead of a blank screen.
export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main role="alert" className="min-h-[70vh] flex flex-col items-center justify-center gap-6 px-6 text-center bg-black text-white">
      <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">Something went wrong</h1>
      <p className="text-white/60 max-w-md">This part of the page failed to load. Please try again.</p>
      <div className="flex gap-3">
        <button onClick={reset} className="rounded-full bg-white text-black px-6 py-3 text-sm font-semibold hover:bg-white/90">
          Try again
        </button>
        <a href="/" className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold hover:bg-white/10">
          Go home
        </a>
      </div>
    </main>
  );
}
