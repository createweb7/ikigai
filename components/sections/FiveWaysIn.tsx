import Image from "next/image";
import { EnquireLink } from "@/components/ui/EnquireLink";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { fiveWaysIn, type Highlight } from "@/content/home";

/** Three overlapping circles from the logo, used where there is no photo yet. */
function CircleMotif({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`flex ${className}`}>
      <span className="size-[4.25rem] rounded-full bg-sun/90 mix-blend-multiply" />
      <span className="-ml-6 size-[4.25rem] rounded-full bg-blush/80 mix-blend-multiply" />
      <span className="-ml-6 size-[4.25rem] rounded-full bg-clay/80 mix-blend-multiply" />
    </div>
  );
}

function Tile({
  item,
  aspect,
  sizes,
}: {
  item: Highlight;
  aspect: string;
  sizes: string;
}) {
  const title = <span className="relative">{item.title}</span>;
  return (
    <article className="group relative">
      <div className={`relative overflow-hidden ${aspect}`}>
        {item.photo ? (
          <Image
            src={item.photo.src}
            alt={item.photo.alt}
            fill
            sizes={sizes}
            placeholder="blur"
            quality={60}
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            style={{ objectPosition: item.photo.position }}
          />
        ) : (
          // No real photo: a plain colour tile (design rule).
          <div className="absolute inset-0 flex flex-col justify-between bg-butter p-7">
            <CircleMotif />
            <p
              aria-hidden
              className="font-display text-[clamp(2rem,1.6rem+1.6vw,2.75rem)] leading-none text-ink"
            >
              {item.title}
            </p>
          </div>
        )}
      </div>
      <h3 className="mt-5 font-display text-title-l text-ink">
        {/* The whole tile is clickable through the title link's ::after. */}
        {item.href ? (
          <a
            href={item.href}
            className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-ember group-hover:decoration-2 group-hover:underline-offset-[6px]"
          >
            {title}
          </a>
        ) : (
          <EnquireLink
            variant="plain"
            prefill={{ programme: item.programme, location: item.location }}
            className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-ember group-hover:decoration-2 group-hover:underline-offset-[6px]"
            aria-label={`${item.title}: enquire`}
          >
            {title}
          </EnquireLink>
        )}
      </h3>
      <p className="mt-2 max-w-[20rem] text-body text-copy">{item.text}</p>
    </article>
  );
}

export function FiveWaysIn() {
  const [theatre, outbound, cashFlow, camping, corporate] = fiveWaysIn.items;
  return (
    <section
      id="programmes"
      aria-labelledby="ways-heading"
      className="pb-section"
    >
      <div className="wrap">
        <SectionHeader headingId="ways-heading" heading={fiveWaysIn.heading}>
          {fiveWaysIn.intro}
        </SectionHeader>

        {/* Uneven, magazine-style grid (design) */}
        <div className="mt-stack grid gap-x-grid gap-y-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <Tile
              item={theatre}
              aspect="aspect-[4/3]"
              sizes="(min-width: 768px) 56vw, calc(100vw - 2.5rem)"
            />
          </div>
          <div className="md:col-span-5 md:mt-24 lg:mt-36">
            <Tile
              item={outbound}
              aspect="aspect-[7/5]"
              sizes="(min-width: 768px) 40vw, calc(100vw - 2.5rem)"
            />
          </div>
        </div>
        <div className="mt-12 grid gap-x-grid gap-y-12 sm:grid-cols-2 md:mt-10 md:grid-cols-3">
          <Tile
            item={cashFlow}
            aspect="aspect-[11/10]"
            sizes="(min-width: 768px) 32vw, (min-width: 640px) 50vw, calc(100vw - 2.5rem)"
          />
          <Tile
            item={camping}
            aspect="aspect-[11/10]"
            sizes="(min-width: 768px) 32vw, (min-width: 640px) 50vw, calc(100vw - 2.5rem)"
          />
          <Tile
            item={corporate}
            aspect="aspect-[11/10]"
            sizes="(min-width: 768px) 32vw, (min-width: 640px) 50vw, calc(100vw - 2.5rem)"
          />
        </div>
      </div>
    </section>
  );
}
