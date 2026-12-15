"use client";

// Catches errors in the root layout itself, so it must render its own <html>.
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, minHeight: "100vh", display: "grid", placeItems: "center", background: "#000", color: "#fff", fontFamily: "Inter, system-ui, sans-serif", textAlign: "center" }}>
        <div role="alert">
          <h1 style={{ fontSize: 32, fontWeight: 800 }}>Something went wrong</h1>
          <p style={{ opacity: 0.6 }}>The site failed to load. Please try again.</p>
          <button onClick={reset} style={{ marginTop: 16, padding: "12px 24px", borderRadius: 999, border: 0, background: "#fff", color: "#000", fontWeight: 600, cursor: "pointer" }}>
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
