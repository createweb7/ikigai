"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { nav } from "@/content/site";
import { EnquireLink } from "@/components/ui/EnquireLink";
import { Logo } from "@/components/ui/Logo";
import { ArrowRight } from "@/components/ui/primitives";

export type MenuCategory = {
  id: string;
  letter: string;
  title: string;
  mode: string;
  href?: string;
  programmes: { href: string; title: string }[];
};

function Chevron({ open }: { open: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 12 12" width="12" height="12" className={`transition-transform ${open ? "rotate-180" : ""}`}>
      <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function HeaderClient({ menu }: { menu: MenuCategory[] }) {
  const pathname = usePathname();
  const panelId = useId();
  const mobileId = useId();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const megaButton = useRef<HTMLButtonElement>(null);

  // Close menus when the page changes (adjusted during render, not in an effect).
  const [seenPath, setSeenPath] = useState(pathname);
  if (pathname !== seenPath) {
    setSeenPath(pathname);
    setMegaOpen(false);
    setMobileOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape closes; a click outside the header closes the mega menu.
  useEffect(() => {
    if (!megaOpen && !mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (megaOpen) megaButton.current?.focus();
      setMegaOpen(false);
      setMobileOpen(false);
    };
    const onPointer = (e: PointerEvent) => {
      if (megaOpen && headerRef.current && !headerRef.current.contains(e.target as Node)) setMegaOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [megaOpen, mobileOpen]);

  // No background scrolling under the mobile menu.
  useEffect(() => {
    document.documentElement.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [mobileOpen]);

  const solid = scrolled || megaOpen || mobileOpen;
  // On the home page the header floats over the full-screen hero photo until you scroll.
  const overlay = pathname === "/" && !solid;

  return (
    <header
      ref={headerRef}
      data-band={overlay ? "teal" : undefined}
      className={`sticky top-0 z-50 transition-colors ${overlay ? "bg-transparent" : solid ? "bg-cream/95 shadow-[0_1px_0_var(--color-rule)] backdrop-blur" : "bg-cream"}`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-pill focus:bg-teal focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <div className="wrap flex h-[4.75rem] items-center justify-between gap-6 lg:h-[5.5rem]">
        <Link href="/" className="shrink-0" aria-label="IKIGAI Training Academy, home">
          {/* Both logos are in the page so switching on scroll never waits for a download. */}
          <Logo tone="white" className={`w-[4.5rem] lg:w-[5.25rem] ${overlay ? "" : "hidden"}`} sizes="84px" preload={pathname === "/"} />
          <Logo className={`w-[4.5rem] lg:w-[5.25rem] ${overlay ? "hidden" : ""}`} sizes="84px" preload={pathname !== "/"} />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main" className="hidden lg:block">
          <ul className={`flex items-center gap-1 font-sans text-small font-medium transition-colors ${overlay ? "text-white" : "text-ink"}`}>
            {nav.map((item) =>
              item.menu ? (
                <li key={item.label}>
                  <button
                    ref={megaButton}
                    type="button"
                    aria-expanded={megaOpen}
                    aria-controls={panelId}
                    onClick={() => setMegaOpen((o) => !o)}
                    className={`inline-flex items-center gap-1.5 rounded-pill px-4 py-2.5 transition-colors ${overlay ? "hover:bg-white/15" : "hover:bg-mist"} ${megaOpen || pathname.startsWith("/programmes") ? "bg-mist text-teal" : ""}`}
                  >
                    {item.label}
                    <Chevron open={megaOpen} />
                  </button>
                </li>
              ) : (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className={`inline-block rounded-pill px-4 py-2.5 transition-colors ${overlay ? "hover:bg-white/15" : "hover:bg-mist"} ${pathname === item.href || (item.href !== "/" && !item.href.startsWith("/#") && pathname.startsWith(item.href)) ? "bg-mist text-teal" : ""}`}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <EnquireLink variant={overlay ? "light" : "primary"} className="!px-5 !py-3">
            Enquire
          </EnquireLink>
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls={mobileId}
            onClick={() => setMobileOpen((o) => !o)}
            className={`inline-flex h-12 items-center gap-2 rounded-pill px-4 font-sans text-small font-semibold ring-1 ring-inset lg:hidden ${overlay ? "bg-teal-deep/40 text-white ring-white/50" : "text-teal ring-teal/30"}`}
          >
            <span aria-hidden className="relative block h-3 w-4">
              <span className={`absolute left-0 h-0.5 w-4 bg-current transition-transform ${mobileOpen ? "top-[5px] rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 top-[5px] h-0.5 w-4 bg-current ${mobileOpen ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 h-0.5 w-4 bg-current transition-transform ${mobileOpen ? "top-[5px] -rotate-45" : "top-[10px]"}`} />
            </span>
            {mobileOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {/* Desktop mega menu: the nine categories, with the 11 programme pages under them */}
      <div id={panelId} hidden={!megaOpen} className="absolute inset-x-0 top-full hidden border-t border-rule bg-cream lg:block">
        <div className="wrap grid grid-cols-[minmax(0,1fr)_17rem] gap-10 py-10">
          <ul className="grid grid-cols-3 gap-x-8 gap-y-7">
            {menu.map((c) => (
              <li key={c.id}>
                <p className="flex items-baseline gap-2.5">
                  <span className="font-display text-title-s italic text-teal-soft">{c.letter}</span>
                  {c.href ? (
                    <Link href={c.href} className="font-sans text-small font-semibold text-teal hover:underline">
                      {c.title}
                    </Link>
                  ) : (
                    <Link href={`/programmes#${c.id}`} className="font-sans text-small font-semibold text-teal hover:underline">
                      {c.title}
                    </Link>
                  )}
                </p>
                {c.programmes.length > 0 ? (
                  <ul className="mt-2 space-y-1.5 border-l border-rule pl-[1.35rem]">
                    {c.programmes.map((p) => (
                      <li key={p.href}>
                        <Link
                          href={p.href}
                          aria-current={pathname === p.href ? "page" : undefined}
                          className="font-sans text-small text-muted hover:text-teal hover:underline aria-[current=page]:font-semibold aria-[current=page]:text-teal"
                        >
                          {p.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-1.5 pl-[1.35rem] font-sans text-label text-muted">{c.mode}</p>
                )}
              </li>
            ))}
          </ul>
          <div className="flex flex-col justify-between rounded-card bg-teal p-7 text-white" data-band="teal">
            <div>
              <p className="font-display text-title-m">Not sure where to start?</p>
              <p className="mt-3 font-sans text-small text-on-teal">
                Tell us about your group and we&apos;ll suggest a programme, format and learning objective.
              </p>
            </div>
            <div className="mt-6 space-y-3">
              <Link href="/programmes" className="group flex items-center gap-2 font-sans text-small font-semibold text-white hover:underline">
                See all programmes <ArrowRight />
              </Link>
              <EnquireLink variant="light" className="w-full">
                Plan a programme
              </EnquireLink>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div id={mobileId} hidden={!mobileOpen} className="fixed inset-x-0 bottom-0 top-[4.75rem] overflow-y-auto border-t border-rule bg-cream lg:hidden">
        <nav aria-label="Main" className="wrap py-6">
          <ul className="divide-y divide-rule font-sans">
            {nav.map((item) =>
              item.menu ? (
                <li key={item.label} className="py-2">
                  <MobileProgrammes menu={menu} pathname={pathname} />
                </li>
              ) : (
                <li key={item.label}>
                  <Link href={item.href} onClick={() => setMobileOpen(false)} className="block py-4 text-title-m font-semibold text-teal">
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
          <div className="mt-8 grid gap-3">
            <EnquireLink variant="primary" className="w-full" arrow>
              Enquire about a programme
            </EnquireLink>
          </div>
        </nav>
      </div>
    </header>
  );
}

function MobileProgrammes({ menu, pathname }: { menu: MenuCategory[]; pathname: string }) {
  const [open, setOpen] = useState(pathname.startsWith("/programmes"));
  const id = useId();
  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between py-2 text-left text-title-m font-semibold text-teal"
      >
        Programmes
        <Chevron open={open} />
      </button>
      <div id={id} hidden={!open} className="pb-4">
        <Link href="/programmes" className="mb-4 mt-1 inline-flex items-center gap-2 text-small font-semibold text-teal underline underline-offset-4">
          All nine areas and 11 programmes
        </Link>
        <ul className="space-y-4">
          {menu.map((c) => (
            <li key={c.id}>
              <p className="text-small font-semibold text-ink">
                <span className="mr-2 font-display italic text-teal-soft">{c.letter}</span>
                {c.href ? (
                  <Link href={c.href} className="underline-offset-4 hover:underline">
                    {c.title}
                  </Link>
                ) : (
                  c.title
                )}
              </p>
              {c.programmes.length > 0 ? (
                <ul className="mt-1.5 space-y-1 border-l border-rule pl-4">
                  {c.programmes.map((p) => (
                    <li key={p.href}>
                      <Link href={p.href} className="block py-1 text-small text-muted aria-[current=page]:font-semibold aria-[current=page]:text-teal" aria-current={pathname === p.href ? "page" : undefined}>
                        {p.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
