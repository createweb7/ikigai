import Image from "next/image";
import { founder } from "@/content/home";

export function Founder() {
  return (
    <section
      id="about"
      aria-labelledby="founder-heading"
      className="bg-forest py-section text-white"
      data-band="forest"
    >
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-8">
        <div className="relative aspect-[5/7] w-full max-w-[32rem] overflow-hidden lg:col-span-5">
          <Image
            src={founder.photo.src}
            alt={founder.photo.alt}
            fill
            sizes="(min-width: 1024px) 36vw, (min-width: 512px) 512px, 100vw"
            placeholder="blur"
            quality={60}
            className="object-cover"
            style={{ objectPosition: founder.photo.position }}
          />
        </div>

        <div className="lg:col-span-7 lg:pl-14">
          <h2
            id="founder-heading"
            className="font-sans text-title-s font-semibold text-white"
          >
            {founder.name}
          </h2>
          <p className="mt-2 font-sans text-small text-mist">{founder.role}</p>
          <blockquote className="mt-8 max-w-[13em] font-serif-italic text-quote text-white">
            <p>&ldquo;{founder.quote}&rdquo;</p>
          </blockquote>
          <dl className="mt-12 grid gap-x-12 gap-y-7 border-t border-rule-dark pt-10 sm:grid-cols-2">
            {founder.credentials.map((c) => (
              <div key={c.label}>
                <dt className="font-sans text-small font-semibold text-gold">
                  {c.label}
                </dt>
                <dd className="mt-1 text-body text-white/90">{c.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
