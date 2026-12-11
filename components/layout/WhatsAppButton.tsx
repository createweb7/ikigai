"use client";

import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { whatsappHref } from "@/content/site";

/** WhatsApp glyph, drawn inline (no icon font). */
export function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" width="22" height="22" className={className} fill="currentColor">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2Zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.55-3.7 8.24-8.24 8.24Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.16.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.17-.47-.29Z" />
    </svg>
  );
}

function subscribeScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

/**
 * Floating WhatsApp enquiry button (brief Part 2 §11). On the home page it waits until the
 * visitor scrolls, so it does not sit on the full-screen hero's slide controls.
 */
export function WhatsAppButton() {
  const pathname = usePathname();
  const pastHero = useSyncExternalStore(subscribeScroll, () => window.scrollY > window.innerHeight * 0.4, () => false);
  const hidden = pathname === "/" && !pastHero;
  return (
    <a
      href={whatsappHref()}
      target="_blank"
      rel="noopener noreferrer"
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
      className={`fixed bottom-5 right-5 z-40 transition-[opacity,translate,background-color] duration-300 ${hidden ? "pointer-events-none translate-y-3 opacity-0" : ""} inline-flex items-center gap-2 rounded-pill bg-teal py-3 pl-3.5 pr-4 font-sans text-small font-semibold text-white ring-1 ring-white/20 hover:bg-teal-soft sm:bottom-7 sm:right-7`}
    >
      <WhatsAppIcon className="text-sand" />
      <span>
        WhatsApp<span className="sr-only"> IKIGAI (opens in a new tab)</span>
      </span>
    </a>
  );
}
