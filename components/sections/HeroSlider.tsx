"use client";

import Image from "next/image";
import { useCallback, useEffect, useState, type KeyboardEvent } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { heroSlides, heroStartIndex } from "@/content/home";
import { useReducedMotion } from "@/lib/useReducedMotion";

const SLIDE_MS = 3000; // each title holds for about three seconds (brief §2)

export function HeroSlider() {
  const reduced = useReducedMotion();
  // Created once (lazy state), so the plugin survives re-renders.
  const [autoplay] = useState(() =>
    Autoplay({ delay: SLIDE_MS, playOnInit: false, stopOnInteraction: false, stopOnMouseEnter: false, stopOnFocusIn: false }),
  );
  const [viewportRef, api] = useEmblaCarousel(
    { loop: true, startIndex: heroStartIndex, duration: 32 },
    [autoplay],
  );
  const [selected, setSelected] = useState(heroStartIndex);
  const [playing, setPlaying] = useState(false);
  // Bumped on every slide change so the pan animation restarts.
  const [panKey, setPanKey] = useState(0);
  // Only the first photo loads with the page; the rest follow once it has loaded
  // (they are first seen 3 seconds in), so they don't compete with it.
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

  // Autoplay only when motion is welcome; stop immediately if the setting changes.
  useEffect(() => {
    if (!api) return;
    const plugin = api.plugins().autoplay;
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

  const next = useCallback(() => {
    api?.scrollNext();
    api?.plugins().autoplay?.reset();
  }, [api]);
  const prev = useCallback(() => {
    api?.scrollPrev();
    api?.plugins().autoplay?.reset();
  }, [api]);

  function onKeyDown(e: KeyboardEvent<HTMLElement>) {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    }
  }

  const current = heroSlides[selected];

  return (
    <section
      id="top"
      aria-roledescription="carousel"
      aria-label="Highlights"
      onKeyDown={onKeyDown}
      className="relative h-[max(36rem,min(92svh,58rem))] overflow-hidden bg-forest text-white"
      data-band="forest"
    >
      <h1 className="sr-only">IKIGAI Training Academy: experiential learning through theatre, games and the outdoors</h1>

      {/* Slides */}
      <div ref={viewportRef} className="absolute inset-0 overflow-hidden">
        <div className="flex h-full touch-pan-y">
          {heroSlides.map((slide, i) => {
            const active = i === selected;
            return (
              <div
                key={slide.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${heroSlides.length}: ${slide.label}`}
                aria-hidden={!active}
                className="relative h-full min-w-0 flex-[0_0_100%] overflow-hidden"
              >
                {slide.photo && (i === heroStartIndex || loadRest) ? (
                  <div
                    key={active ? panKey : "idle"}
                    className={`absolute inset-y-0 -left-[5%] w-[110%] ${active && !reduced ? "animate-hero-pan" : ""} ${
                      active && !playing ? "[animation-play-state:paused]" : ""
                    }`}
                  >
                    <Image
                      src={slide.photo.src}
                      alt={slide.photo.alt}
                      fill
                      sizes="110vw"
                      quality={60}
                      placeholder="blur"
                      preload={i === heroStartIndex}
                      fetchPriority={i === heroStartIndex ? "high" : "auto"}
                      loading={i === heroStartIndex ? "eager" : "lazy"}
                      className="object-cover"
                      style={{ objectPosition: slide.photo.position }}
                    />
                  </div>
                ) : slide.photo ? null : (
                  // No photo: plain colour tile with the logo's circles.
                  <div className="absolute inset-0 bg-forest">
                    <div aria-hidden className="absolute right-[6%] top-[16%] flex opacity-90 max-lg:right-[-18%] max-lg:top-[12%]">
                      <span className="size-[min(38vw,26rem)] rounded-full bg-sun/90 mix-blend-screen" />
                      <span className="-ml-[12%] size-[min(38vw,26rem)] rounded-full bg-blush/80 mix-blend-screen" />
                      <span className="-ml-[12%] size-[min(38vw,26rem)] rounded-full bg-clay/70 mix-blend-screen" />
                    </div>
                  </div>
                )}
                {/* Flat scrim for legibility (no gradient) */}
                <div aria-hidden className="absolute inset-0 bg-forest/30" />
              </div>
            );
          })}
        </div>
      </div>

      {/* Text + controls */}
      <div className="wrap relative flex h-full flex-col justify-end pb-10 pt-28 lg:pb-16">
        <div aria-live={playing ? "off" : "polite"} aria-atomic="true">
          <p className="flex items-center gap-4 font-sans text-[1.0625rem] font-medium lg:text-[1.1875rem]">
            <span aria-hidden className="h-0.5 w-8 bg-sun" />
            {current.label}
          </p>
          <h2 className="mt-5 max-w-[9.5em] font-display text-display-xl text-white">{current.headline}</h2>
        </div>

        <div className="mt-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-4 lg:-mt-14 lg:justify-end">
          <div className="flex flex-col items-start gap-3 lg:items-end">
            <div className="flex items-center gap-4">
              <div className="flex items-center" role="group" aria-label="Choose a slide">
                {heroSlides.map((slide, i) => (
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
                    {/* 24px target; the 28px circle overlaps its neighbours, like the logo's circles */}
                    <span
                      className={`pointer-events-none absolute left-1/2 top-1/2 size-7 -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] transition-colors ${
                        i === selected ? "border-sun bg-sun" : "border-white/90 bg-transparent hover:bg-white/20"
                      }`}
                    />
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={togglePlay}
                aria-label={playing ? "Pause slideshow" : "Play slideshow"}
                className="flex size-[3.25rem] items-center justify-center rounded-full border-[1.5px] border-white/90 transition-colors hover:bg-white/15"
              >
                {playing ? (
                  <svg aria-hidden width="14" height="16" viewBox="0 0 14 16" fill="currentColor">
                    <rect x="1" y="1" width="4" height="14" rx="1" />
                    <rect x="9" y="1" width="4" height="14" rx="1" />
                  </svg>
                ) : (
                  <svg aria-hidden width="14" height="16" viewBox="0 0 14 16" fill="currentColor">
                    <path d="M2 1.5v13a.5.5 0 0 0 .76.43l10.5-6.5a.5.5 0 0 0 0-.86L2.76 1.07A.5.5 0 0 0 2 1.5Z" />
                  </svg>
                )}
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next slide"
                className="flex size-[3.25rem] items-center justify-center rounded-full border-[1.5px] border-white/90 transition-colors hover:bg-white/15"
              >
                <svg aria-hidden width="20" height="16" viewBox="0 0 20 16" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M1 8h17M11.5 1.5 18 8l-6.5 6.5" />
                </svg>
              </button>
            </div>
            <p className="min-h-[1.25rem] font-sans text-label text-white/90">{current.caption ?? ""}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
