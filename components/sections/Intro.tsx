import Image from "next/image";
import { intro } from "@/content/home";
import type { Photo } from "@/content/types";

/** One photo circle of the ikigai diagram. Positions are % of the square stage. */
function Circle({ photo, className }: { photo: Photo; className: string }) {
  return (
    <div
      className={`absolute aspect-square w-[54%] overflow-hidden rounded-full ring-[6px] ring-sage ${className}`}
    >
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes="(min-width: 1024px) 350px, 50vw"
        placeholder="blur"
        quality={60}
        className="object-cover"
        style={{ objectPosition: photo.position }}
      />
    </div>
  );
}

function Label({
  children,
  className,
}: {
  children: string;
  className: string;
}) {
  return (
    <span
      className={`absolute z-10 rounded-pill bg-paper px-3.5 py-1.5 font-display text-[clamp(0.9375rem,0.8rem+0.6vw,1.375rem)] text-ink sm:px-4 sm:py-2 ${className}`}
    >
      {children}
    </span>
  );
}

export function Intro() {
  const { circles } = intro;
  return (
    <section aria-labelledby="intro-heading" className="py-section">
      <div className="wrap grid items-center gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <h2
            id="intro-heading"
            className="max-w-[9em] font-display text-display-l text-ink"
          >
            {intro.heading}
          </h2>
          <p className="mt-8 max-w-[30rem] text-lead text-ink">{intro.lead}</p>
          <p className="mt-6 max-w-[22rem] text-body text-copy">{intro.body}</p>
          <a
            href={intro.link.href}
            className="mt-8 inline-block font-sans text-small font-semibold text-ink underline decoration-ember decoration-2 underline-offset-[6px] hover:decoration-ink"
          >
            {intro.link.label}
          </a>
        </div>

        {/* Where the circles meet: play, learn, grow, reflect around IKIGAI */}
        <figure className="lg:col-span-6 lg:col-start-7">
          <div className="relative mx-auto aspect-square w-full max-w-[40rem]">
            <Circle
              photo={circles.play}
              className="left-[23%] top-[4%] z-[1]"
            />
            <Circle
              photo={circles.reflect}
              className="bottom-[4%] left-[23%] z-[1]"
            />
            <Circle
              photo={circles.learn}
              className="left-[4%] top-[23%] z-[2]"
            />
            <Circle
              photo={circles.grow}
              className="right-[4%] top-[23%] z-[3]"
            />
            <div className="absolute left-1/2 top-1/2 z-[4] flex aspect-square w-[22%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-ember">
              <span className="font-display text-[clamp(0.8rem,0.55rem+1vw,1.375rem)] text-white">
                IKIGAI
              </span>
            </div>
            <Label className="left-1/2 top-0 -translate-x-1/2 -translate-y-1/3">
              Play
            </Label>
            <Label className="left-0 top-1/2 -translate-y-1/2">Learn</Label>
            <Label className="right-0 top-1/2 -translate-y-1/2">Grow</Label>
            <Label className="bottom-0 left-1/2 -translate-x-1/2 translate-y-1/3">
              Reflect
            </Label>
          </div>
          <figcaption className="sr-only">
            The four IKIGAI circles, play, learn, grow and reflect, meeting at
            IKIGAI in the centre.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
