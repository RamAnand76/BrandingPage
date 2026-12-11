"use client";

import { MessageCircle, Phone } from "lucide-react";
import { track } from "@/lib/track";

const PHONE = "+917012445960";

/** WhatsApp and call buttons; each click is sent to analytics as contact_click. */
export const ContactLinks = ({ className = "" }: { className?: string }) => (
  <div className={`flex flex-wrap gap-2 ${className}`}>
    <a
      href={`https://wa.me/${PHONE.slice(1)}`}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track("contact_click", { method: "whatsapp" })}
      className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-[13px] text-white outline-none transition-colors hover:border-[#25d366]/60 hover:bg-white/5 focus-visible:ring-2 focus-visible:ring-[#3b82f6]"
    >
      <MessageCircle className="h-4 w-4 text-[#25d366]" /> WhatsApp
    </a>
    <a
      href={`tel:${PHONE}`}
      onClick={() => track("contact_click", { method: "call" })}
      className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-[13px] text-white outline-none transition-colors hover:border-[#3b82f6]/60 hover:bg-white/5 focus-visible:ring-2 focus-visible:ring-[#3b82f6]"
    >
      <Phone className="h-4 w-4 text-[#7ab0ff]" /> Call us
    </a>
  </div>
);
