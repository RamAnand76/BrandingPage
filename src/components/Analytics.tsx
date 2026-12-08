"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { LEAD_SOURCE_KEY } from "@/lib/track";

const GA4 = process.env.NEXT_PUBLIC_GA4_ID;
const GADS = process.env.NEXT_PUBLIC_GADS_ID;
const PIXEL = process.env.NEXT_PUBLIC_META_PIXEL_ID;
const SOURCE_PARAMS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid"];

/**
 * Loads GA4, Google Ads and the Meta Pixel only after the visitor accepts cookies,
 * and remembers where the visit came from so the contact form can send it with the lead.
 */
export default function Analytics() {
  const [consented, setConsented] = useState(false);

  useEffect(() => {
    // First page of the visit only: later pages must not overwrite the ad click that brought them here.
    try {
      if (!sessionStorage.getItem(LEAD_SOURCE_KEY)) {
        const q = new URLSearchParams(window.location.search);
        const source: Record<string, string> = { landing_page: window.location.pathname, referrer: document.referrer };
        SOURCE_PARAMS.forEach((k) => {
          const v = q.get(k);
          if (v) source[k] = v;
        });
        sessionStorage.setItem(LEAD_SOURCE_KEY, JSON.stringify(source));
      }
    } catch {
      /* storage blocked: leads just arrive without a source */
    }

    const check = () => {
      try {
        setConsented(localStorage.getItem("cookie-consent") === "accepted");
      } catch {
        setConsented(false);
      }
    };
    check();
    window.addEventListener("cookie-consent", check);
    return () => window.removeEventListener("cookie-consent", check);
  }, []);

  if (!consented) return null;
  const gtagId = GA4 || GADS;

  return (
    <>
      {gtagId && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gtagId}`} strategy="afterInteractive" />
          <Script id="gtag-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());${
              GA4 ? `gtag('config','${GA4}');` : ""
            }${GADS ? `gtag('config','${GADS}');` : ""}`}
          </Script>
        </>
      )}
      {PIXEL && (
        // shortcut: PageView fires once per full load, not on client-side route changes; add a route listener if Meta reporting needs it.
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${PIXEL}');fbq('track','PageView');`}
        </Script>
      )}
    </>
  );
}
