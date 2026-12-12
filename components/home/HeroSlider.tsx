"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState, type KeyboardEvent, type ReactNode } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ArrowRight } from "@/components/ui/primitives";
import type { HeroSlide } from "@/content/home";
import { useReducedMotion } from "@/lib/useReducedMotion";

// The brief asks for movement that is "subtle, slow and optional".
const SLIDE_MS = 5000;

/**
 * Full-screen hero: the five featured highlights as a slow photo slider behind the headline
 * (`children`). Pause/next, slide dots, keyboard, swipe, reduced motion.
 */
export function HeroSlider({ slides, children }: { slides: HeroSlide[]; children: ReactNode }) {
  const reduced = useReducedMotion();
  // Created once (lazy state), so the plugin survives re-renders.
  const [autoplay] = useState(() =>
    Autoplay({ delay: SLIDE_MS, playOnInit: false, stopOnInteraction: false, stopOnMouseEnter: false, stopOnFocusIn: false }),
  );
  const [viewportRef, api] = useEmblaCarousel({ loop: true, duration: 34 }, [autoplay]);
  const [selected, setSelected] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [panKey, setPanKey] = useState(0);
  // Only the first photo loads with the page; the rest follow once it has loaded.
  const [loadRest, setLoadRest] = useState(false);
  useEffect(() => {
    const start = () => setLoadRest(true);
    if (document.readyState === "complete") {
      const t = window.setTimeout(start, 600);
      return () => window.clearTimeout(t);
    }
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  useEffect(() => {
    if (!api) return;
    const onSelect = () => {
      setSelected(api.selectedScrollSnap());
      setPanKey((k) => k + 1);
    };
    const onPlay = () => setPlaying(true);
    const onStop = () => setPlaying(false);
    api.on("select", onSelect).on("autoplay:play", onPlay).on("autoplay:stop", onStop);
    return () => {
      api.off("select", onSelect).off("autoplay:play", onPlay).off("autoplay:stop", onStop);
    };
  }, [api]);

  // Autoplay only when motion is welcome; stop at once if the setting changes.
  useEffect(() => {
    const plugin = api?.plugins().autoplay;
    if (!plugin) return;
    if (reduced) plugin.stop();
    else plugin.play();
  }, [api, reduced]);

  const togglePlay = useCallback(() => {
    const plugin = api?.plugins().autoplay;
    if (!plugin) return;
    if (plugin.isPlaying()) plugin.stop();
    else plugin.play();
  }, [api]);
  const go = useCallback(
    (dir: 1 | -1) => {
      if (dir === 1) api?.scrollNext();
      else api?.scrollPrev();
      api?.plugins().autoplay?.reset();
    },
    [api],
  );

  function onKeyDown(e: KeyboardEvent<HTMLElement>) {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(-1);
    }
  }

  const current = slides[selected];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured highlights"
      onKeyDown={onKeyDown}
      data-band="teal"
      // Fills the rest of the first screen under the cream header (4.75rem, 5.5rem on desktop).
      className="relative flex min-h-[max(36rem,calc(100svh-4.75rem))] flex-col overflow-hidden bg-teal-deep text-white lg:min-h-[max(36rem,min(calc(100svh-5.5rem),58rem))]"
    >
      {/* Slides */}
      <div ref={viewportRef} className="absolute inset-0 overflow-hidden">
        <div className="flex h-full touch-pan-y">
          {slides.map((slide, i) => {
            const active = i === selected;
            return (
              <div
                key={slide.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${slides.length}: ${slide.label}`}
                aria-hidden={!active}
                className="relative h-full min-w-0 flex-[0_0_100%] overflow-hidden"
              >
                {i === 0 || loadRest ? (
                  <div
                    key={active ? panKey : "idle"}
                    className={`absolute inset-0 ${active && !reduced ? "animate-hero-pan" : ""} ${active && !playing ? "[animation-play-state:paused]" : ""}`}
                  >
                    <Image
                      src={slide.photo.src}
                      alt={slide.photo.alt}
                      fill
                      sizes="100vw"
                      quality={60}
                      placeholder="blur"
                      preload={i === 0}
                      fetchPriority={i === 0 ? "high" : "auto"}
                      loading={i === 0 ? "eager" : "lazy"}
                      className="object-cover"
                      style={{ objectPosition: slide.photo.position }}
                    />
                  </div>
                ) : null}
                {/* Flat scrim for legibility (no gradient), as in the design */}
                <div aria-hidden className="absolute inset-0 bg-teal-deep/55" />
              </div>
            );
          })}
        </div>
      </div>

      <div className="wrap relative flex flex-1 flex-col justify-end gap-12 pb-24 pt-20 lg:flex-row lg:items-end lg:justify-between lg:gap-16 lg:pt-24">
        <div className="max-w-[46rem]">{children}</div>

        {/* The highlight shown, linking to its page, and the slide controls */}
        <div className="w-full shrink-0 border-t border-white/30 pt-5 lg:w-[21rem]">
          <div aria-live={playing ? "off" : "polite"} aria-atomic="true" className="min-h-[4.75rem]">
            <p className="font-sans text-label font-semibold text-white/80">
              {String(selected + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")} · Featured
            </p>
            <Link href={current.href} className="group mt-1.5 block">
              <span className="flex items-center gap-2 font-display text-title-m text-white group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
                {current.label}
                <ArrowRight />
              </span>
              <span className="mt-1 block font-sans text-small text-white/85">{current.line}</span>
            </Link>
          </div>
          <div className="mt-5 flex items-center justify-between gap-4">
            <div className="flex items-center" role="group" aria-label="Choose a slide">
              {slides.map((slide, i) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => {
                    api?.scrollTo(i);
                    api?.plugins().autoplay?.reset();
                  }}
                  aria-label={`Slide ${i + 1}: ${slide.label}`}
                  aria-current={i === selected ? "true" : undefined}
                  className="relative h-8 w-6"
                >
                  {/* 24px target; the circles overlap like the logo's */}
                  <span
                    className={`pointer-events-none absolute left-1/2 top-1/2 size-[1.375rem] -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] transition-colors ${
                      i === selected ? "border-sand bg-sand" : "border-white/85 hover:bg-white/20"
                    }`}
                  />
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={playing ? "Pause slideshow" : "Play slideshow"}
                className="grid size-11 place-items-center rounded-full text-white ring-[1.5px] ring-inset ring-white/85 transition-colors hover:bg-white/15"
              >
                {playing ? (
                  <svg aria-hidden width="12" height="14" viewBox="0 0 14 16" fill="currentColor">
                    <rect x="1" y="1" width="4" height="14" rx="1" />
                    <rect x="9" y="1" width="4" height="14" rx="1" />
                  </svg>
                ) : (
                  <svg aria-hidden width="12" height="14" viewBox="0 0 14 16" fill="currentColor">
                    <path d="M2 1.5v13a.5.5 0 0 0 .76.43l10.5-6.5a.5.5 0 0 0 0-.86L2.76 1.07A.5.5 0 0 0 2 1.5Z" />
                  </svg>
                )}
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next slide"
                className="grid size-11 place-items-center rounded-full bg-white text-teal transition-colors hover:bg-sand"
              >
                <ArrowRight />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
