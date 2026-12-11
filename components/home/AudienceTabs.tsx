"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, useSyncExternalStore, type KeyboardEvent } from "react";
import { EnquireLink } from "@/components/ui/EnquireLink";
import { ArrowRight } from "@/components/ui/primitives";
import type { AudienceId, Photo } from "@/content/types";

export type AudienceItem = {
  id: AudienceId;
  label: string;
  text: string;
  photo: Photo;
  programmes: { slug: string; title: string }[];
};

function subscribeHash(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

/**
 * "Who we work with": one tab per audience (WAI-ARIA tabs, arrow keys move between them).
 * The hero's audience pills link to #who-<id>; the matching tab opens on arrival.
 */
export function AudienceTabs({ items }: { items: AudienceItem[] }) {
  const [active, setActive] = useState<AudienceId>(items[0].id);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  // Open the tab named in the URL hash (on arrival and on every hash change).
  const hash = useSyncExternalStore(subscribeHash, () => window.location.hash, () => "");
  const [seenHash, setSeenHash] = useState("");
  if (hash !== seenHash) {
    setSeenHash(hash);
    const id = hash.replace("#who-", "");
    if (items.some((i) => i.id === id)) setActive(id as AudienceId);
  }

  function onKeyDown(e: KeyboardEvent, index: number) {
    const last = items.length - 1;
    const next = e.key === "ArrowRight" || e.key === "ArrowDown" ? (index === last ? 0 : index + 1)
      : e.key === "ArrowLeft" || e.key === "ArrowUp" ? (index === 0 ? last : index - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    setActive(items[next].id);
    tabs.current[next]?.focus();
  }

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      {/* Anchor targets for #who-<id> links: always in the page, unlike hidden panels. */}
      {items.map((i) => (
        <span key={i.id} id={`who-${i.id}`} className="sr-only" />
      ))}

      <div role="tablist" aria-label="Who we work with" aria-orientation="vertical" className="flex flex-wrap gap-2 lg:col-span-4 lg:flex-col lg:flex-nowrap lg:gap-0 lg:border-t lg:border-rule">
        {items.map((item, index) => {
          const selected = item.id === active;
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabs.current[index] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${item.id}`}
              aria-selected={selected}
              aria-controls={`panel-${item.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(item.id)}
              onKeyDown={(e) => onKeyDown(e, index)}
              className={`group shrink-0 rounded-pill px-4 py-2.5 text-left font-sans text-small font-semibold transition-colors lg:flex lg:items-center lg:justify-between lg:rounded-none lg:border-b lg:border-rule lg:px-0 lg:py-5 lg:font-display lg:text-title-m lg:font-normal ${
                selected ? "bg-teal text-white lg:bg-transparent lg:text-teal" : "bg-white text-teal ring-1 ring-inset ring-rule lg:bg-transparent lg:text-muted lg:ring-0 lg:hover:text-teal"
              }`}
            >
              <span className="flex items-center gap-3">
                <span aria-hidden className={`hidden size-2 rounded-full transition-colors lg:inline-block ${selected ? "bg-sand" : "bg-rule"}`} />
                {item.label}
              </span>
              <span aria-hidden className={`hidden lg:inline ${selected ? "" : "opacity-0"}`}>
                <ArrowRight />
              </span>
            </button>
          );
        })}
      </div>

      {items.map((item) => (
        <div
          key={item.id}
          role="tabpanel"
          id={`panel-${item.id}`}
          aria-labelledby={`tab-${item.id}`}
          hidden={item.id !== active}
          tabIndex={0}
          className="lg:col-span-8"
        >
          <div className="grid gap-8 md:grid-cols-2 md:gap-10">
            <div className="relative aspect-[4/3] overflow-hidden rounded-photo bg-mist md:aspect-auto md:min-h-[22rem]">
              <Image src={item.photo.src} alt={item.photo.alt} fill sizes="(min-width: 1024px) 32vw, (min-width: 768px) 45vw, calc(100vw - 2.5rem)" placeholder="blur" quality={60} className="object-cover" style={{ objectPosition: item.photo.position }} />
            </div>
            <div className="flex flex-col">
              <h3 className="font-display text-title-l text-teal">For {item.label.toLowerCase()}</h3>
              <p className="mt-3 text-body text-muted">{item.text}</p>
              <ul className="mt-6 border-t border-rule">
                {item.programmes.map((p) => (
                  <li key={p.slug} className="border-b border-rule">
                    <Link href={`/programmes/${p.slug}`} className="group flex items-center justify-between gap-3 py-3.5 font-sans text-small font-semibold text-teal hover:underline">
                      {p.title}
                      <ArrowRight />
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <EnquireLink variant="secondary" arrow prefill={{ audience: item.id }}>
                  Enquire for {item.label.toLowerCase()}
                </EnquireLink>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
