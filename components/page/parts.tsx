import Link from "next/link";
import type { ReactNode } from "react";
import { FaqList } from "@/components/faq/FaqAccordion";
import { WhatsAppIcon } from "@/components/layout/WhatsAppButton";
import { Script } from "@/components/JsonLd";
import { Eyebrow, PhotoTile, SectionHeading } from "@/components/ui/primitives";
import { buttonStyles } from "@/components/ui/primitives";
import { whatsappHref } from "@/content/site";
import type { FaqItem, Photo } from "@/content/types";
import { siteUrl } from "@/lib/site-url";
import { withRupee } from "@/lib/rupee";

export type Crumb = { label: string; href: string };

/** Visible breadcrumbs plus BreadcrumbList structured data. The last crumb is the page itself. */
export function Breadcrumbs({ trail }: { trail: Crumb[] }) {
  const base = siteUrl();
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: new URL(c.href, base).toString() })),
  };
  return (
    <>
      <nav aria-label="Breadcrumb" className="wrap pt-6 lg:pt-10">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 font-sans text-small text-muted">
          {trail.map((c, i) => {
            const last = i === trail.length - 1;
            return (
              <li key={c.href} className="flex items-center gap-2">
                {last ? (
                  <span aria-current="page" className="text-ink">
                    {c.label}
                  </span>
                ) : (
                  <>
                    <Link href={c.href} className="underline decoration-rule underline-offset-4 hover:text-teal hover:decoration-teal">
                      {c.label}
                    </Link>
                    <span aria-hidden className="text-grey">/</span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <Script data={data} />
    </>
  );
}

/** Split hero for inner pages: text on the left, a real photo (or labelled placeholder) on the right. */
export function PageHero({
  eyebrow,
  title,
  promise,
  intro,
  photo,
  photoNeeded,
  actions,
  aside,
}: {
  eyebrow: ReactNode;
  title: ReactNode;
  promise?: ReactNode;
  intro?: ReactNode;
  photo?: Photo;
  photoNeeded?: string;
  actions?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section aria-labelledby="page-heading" className="pb-16 pt-8 lg:pb-24 lg:pt-12">
      <div className="wrap grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 id="page-heading" className="mt-5 font-display text-display-l text-teal">
            {title}
          </h1>
          {promise ? <p className="mt-5 font-display text-title-m italic text-teal-soft">{promise}</p> : null}
          {intro ? <p className="mt-6 max-w-[34rem] text-body text-muted">{intro}</p> : null}
          {actions ? <div className="mt-9 flex flex-wrap items-center gap-3">{actions}</div> : null}
          {aside}
        </div>
        <div className="relative lg:col-span-6">
          <PhotoTile photo={photo} needed={photoNeeded} preload sizes="(min-width: 1024px) 46vw, calc(100vw - 2.5rem)" className="aspect-[4/3] lg:aspect-[5/4]" />
        </div>
      </div>
    </section>
  );
}

export function WhatsAppLink({ message, tone = "dark" }: { message: string; tone?: "dark" | "light" }) {
  return (
    <a href={whatsappHref(message)} target="_blank" rel="noopener noreferrer" className={tone === "dark" ? buttonStyles.link : buttonStyles.linkLight}>
      <WhatsAppIcon className="size-4" />
      Ask on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/** Key facts in a hairline row. Only facts the brief states; anything pending says so. */
export function Facts({ items, label = "Key facts" }: { items: { label: string; value: string; note?: string }[]; label?: string }) {
  return (
    <section aria-label={label} className="wrap">
      <dl className={`grid gap-px overflow-hidden rounded-card bg-rule sm:grid-cols-2 ${items.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
        {items.map((f) => (
          <div key={f.label} className="bg-white p-6 lg:p-7">
            <dt className="font-sans text-label font-medium text-muted">{f.label}</dt>
            <dd className="mt-2 font-display text-title-s text-teal">{withRupee(f.value)}</dd>
            {f.note ? <dd className="mt-1 font-sans text-label text-muted">{f.note}</dd> : null}
          </div>
        ))}
      </dl>
    </section>
  );
}

/** A small photo gallery for a page. A missing photo becomes a labelled placeholder tile. */
export function PageGallery({ heading, photos, needed }: { heading: ReactNode; photos: Photo[]; needed?: string }) {
  // No real photo at all: the hero already shows the placeholder, so skip the gallery.
  if (photos.length === 0) return null;
  const tiles: (Photo | undefined)[] = needed ? [...photos, undefined] : photos;
  // Columns follow the count so no tile is left alone on a row; five tiles = one tall + a 2×2.
  const feature = tiles.length === 5;
  const cols = { 1: "lg:grid-cols-1", 2: "lg:grid-cols-2", 3: "lg:grid-cols-3", 4: "lg:grid-cols-4" }[Math.min(tiles.length, 4) as 1 | 2 | 3 | 4];
  return (
    <section aria-labelledby="gallery-heading" className="pb-section">
      <div className="wrap">
        <h2 id="gallery-heading" className="font-display text-display-m text-teal">
          {heading}
        </h2>
        <ul className={`mt-10 grid grid-cols-2 gap-grid ${feature || tiles.length > 4 ? "lg:grid-cols-3" : cols}`}>
          {tiles.map((p, i) => {
            const big = feature && i === 0;
            return (
              <li key={p ? p.src.src : "placeholder"} className={big ? "col-span-2 lg:col-span-1 lg:row-span-2" : tiles.length % 2 === 1 && i === 0 ? "col-span-2 lg:col-span-1" : ""}>
                <PhotoTile
                  photo={p}
                  needed={needed}
                  sizes={tiles.length >= 4 && !feature ? "(min-width: 1024px) 23vw, 50vw" : "(min-width: 1024px) 30vw, 50vw"}
                  className={big ? "aspect-[4/3] lg:aspect-auto lg:h-full" : tiles.length === 4 ? "aspect-[4/5]" : "aspect-[4/3]"}
                />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/** Page FAQs, with FAQPage structured data built from the same answers. */
export function PageFaq({ heading, intro, items }: { heading: ReactNode; intro?: string; items: FaqItem[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
  };
  return (
    <section id="faq" aria-labelledby="faq-heading" className="pb-section">
      <div className="wrap grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading id="faq-heading" eyebrow="FAQ" heading={heading} size="m" intro={intro} />
        </div>
        <div className="lg:col-span-8">
          <FaqList items={items} />
        </div>
      </div>
      <Script data={data} />
    </section>
  );
}
