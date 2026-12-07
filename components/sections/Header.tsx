"use client";

import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { EnquireLink } from "@/components/ui/EnquireLink";
import { nav } from "@/content/site";

/**
 * Transparent over the hero (white type, as in the PDF); turns solid
 * "hill mist" once the page scrolls. Below lg the links move into a menu.
 */
export function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const light = !solid && !open; // white type over the hero photo

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        open ? "border-transparent bg-forest" : solid ? "border-rule bg-sage" : "border-transparent bg-transparent"
      }`}
    >
      <a
        href="#main"
        className="sr-only rounded-pill bg-white px-4 py-2 font-sans text-small font-semibold text-ink focus:not-sr-only focus:absolute focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <div className="wrap flex items-center justify-between gap-6 py-3 lg:py-4">
        <a href="#top" aria-label="IKIGAI Training Academy, back to top" className="shrink-0">
          <Logo
            tone={light || open ? "white" : "colour"}
            className={`transition-[width] duration-300 ${solid ? "w-14 lg:w-16" : "w-16 lg:w-[4.5rem]"}`}
            preload
          />
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-9 font-sans text-[1.0625rem] font-medium">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`underline-offset-[6px] transition-colors hover:underline ${light ? "text-white" : "text-ink"}`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <EnquireLink className="px-7 py-3.5 text-[1.0625rem]">Enquire</EnquireLink>
          <button
            ref={menuButton}
            type="button"
            className={`inline-flex h-12 items-center gap-2.5 rounded-pill px-4 font-sans text-small font-semibold lg:hidden ${
              light ? "bg-forest/70 text-white ring-1 ring-white/70" : open ? "text-white ring-1 ring-white/70" : "text-ink ring-1 ring-ink/40"
            }`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span aria-hidden className="relative block h-3 w-4">
              <span className={`absolute left-0 h-0.5 w-4 bg-current transition-transform ${open ? "top-[5px] rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 top-[10px] h-0.5 w-4 bg-current transition-transform ${open ? "top-[5px] -rotate-45" : ""}`} />
            </span>
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Main"
        hidden={!open}
        className="h-[calc(100svh-4.5rem)] overflow-y-auto bg-forest lg:hidden"
        data-band="forest"
      >
        <ul className="wrap flex flex-col gap-1 pb-10 pt-6">
          {nav.map((item) => (
            <li key={item.href} className="border-b border-rule-dark">
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="block py-5 font-display text-title-l text-white"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
