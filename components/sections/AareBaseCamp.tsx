import { withRupee } from "@/lib/rupee";
import Image from "next/image";
import { EnquireLink } from "@/components/ui/EnquireLink";
import { Logo } from "@/components/ui/Logo";
import { aare } from "@/content/aare";

export function AareBaseCamp() {
  const { photo } = aare;
  return (
    <section id={aare.id} aria-labelledby="camp-heading">
      {/* Full-width banner */}
      <div
        className="relative flex min-h-[38rem] items-end overflow-hidden bg-forest text-white lg:min-h-[50rem]"
        data-band="forest"
      >
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="100vw"
          placeholder="blur"
          quality={60}
          className="object-cover"
          style={{ objectPosition: photo.position }}
        />
        <div aria-hidden className="absolute inset-0 bg-forest/30" />
        <div className="wrap relative pb-14 pt-32 lg:pb-20">
          <p className="flex items-center gap-3 font-sans text-[1.0625rem] font-semibold">
            <Logo tone="white" className="w-12" sizes="48px" />
            {aare.kicker}
          </p>
          <h2
            id="camp-heading"
            className="mt-5 max-w-[7em] font-display text-display-feature"
          >
            {aare.heading}
          </h2>
          <p className="mt-6 max-w-[22rem] text-lead">{aare.lead}</p>
          <EnquireLink
            variant="white"
            className="mt-8"
            prefill={{ programme: "aare-camp", location: "aare" }}
          >
            {aare.cta}
          </EnquireLink>
        </div>
      </div>

      <div className="wrap">
        {/* Key facts */}
        <dl className="grid grid-cols-2 border-b border-rule lg:grid-cols-4">
          {aare.facts.map((fact, i) => (
            <div
              key={fact.label}
              className={`py-8 pr-6 lg:py-10 ${i % 2 === 1 ? "border-l border-rule pl-6" : ""} ${
                i >= 2 ? "border-t border-rule lg:border-t-0" : ""
              } ${i > 0 ? "lg:border-l lg:pl-8" : ""} ${i === 2 ? "max-lg:pl-0" : ""}`}
            >
              <dt className="font-sans text-label font-medium text-copy">
                {fact.label}
              </dt>
              <dd className="mt-3 font-sans text-title-m font-semibold leading-[1.45] text-ink">
                {withRupee(fact.value)}
              </dd>
              {fact.note ? (
                <dd
                  className={`mt-1.5 font-sans text-label ${"noteTone" in fact ? "font-medium text-ember-text" : "text-copy"}`}
                >
                  {fact.note}
                </dd>
              ) : null}
            </div>
          ))}
        </dl>

        {/* Pitch + highlights | The plan */}
        <div className="grid gap-16 py-section lg:grid-cols-2 lg:gap-[5.5rem]">
          <div>
            <h3 className="max-w-[10em] font-display text-display-m text-ink">
              {aare.pitch.heading}
            </h3>
            <p className="mt-7 max-w-[30rem] text-lead text-ink">
              {aare.pitch.text}
            </p>
            <ul className="mt-12 grid gap-x-10 sm:grid-cols-2">
              {aare.highlights.map((h) => (
                <li key={h.title} className="border-t border-rule py-6">
                  <h4 className="font-sans text-title-s font-semibold text-ink">
                    {h.title}
                  </h4>
                  <p className="mt-1.5 text-body text-copy">{h.text}</p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-display-m text-ink">
              {aare.plan.heading}
            </h3>
            <div className="mt-10 grid gap-12 sm:grid-cols-2 sm:gap-10">
              {aare.plan.days.map((day) => (
                <div key={day.title}>
                  <h4 className="font-display text-title-l text-ink">
                    {day.title}
                  </h4>
                  <ol className="mt-5">
                    {day.items.map((item) => (
                      <li
                        key={item.time}
                        className="grid grid-cols-[6.75rem_1fr] gap-3 border-t border-rule py-4 lg:grid-cols-[7.5rem_1fr]"
                      >
                        <time className="pt-0.5 font-sans text-small font-semibold text-ember-text">
                          {item.time}
                        </time>
                        <span className="text-body text-ink">{item.text}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Getting there */}
        <div className="grid gap-10 border-t border-rule pt-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <h3 className="font-sans text-display-m font-semibold leading-tight text-ink lg:text-[2.25rem]">
              {aare.route.heading}
            </h3>
            <p className="mt-3 max-w-[26rem] text-body text-copy">
              {aare.route.text}
            </p>
          </div>
          <ol
            className="relative grid gap-7 lg:col-span-8 lg:grid-cols-5 lg:gap-0 lg:pt-1"
            aria-label="Suggested route"
          >
            {aare.route.stops.map((stop, i) => {
              const last = i === aare.route.stops.length - 1;
              return (
                <li
                  key={stop.name}
                  className="relative grid grid-cols-[2rem_1fr] lg:block"
                >
                  {/* connector line: vertical on phones, horizontal on desktop */}
                  {!last ? (
                    <span
                      aria-hidden
                      className="absolute left-[0.5625rem] top-6 h-[calc(100%+0.25rem)] w-0.5 bg-copy/50 lg:left-6 lg:top-[0.5625rem] lg:h-0.5 lg:w-[calc(100%-1.5rem)]"
                    />
                  ) : null}
                  <span
                    aria-hidden
                    className={`relative block size-5 rounded-full border-[3px] ${last ? "border-ember bg-ember" : "border-ink bg-sage"}`}
                  />
                  <span className="lg:mt-4 lg:block">
                    <span className="block font-sans text-title-s font-semibold text-ink">
                      {stop.name}
                    </span>
                    {stop.note ? (
                      <span className="block text-small text-copy">
                        {stop.note}
                      </span>
                    ) : null}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Camp rule */}
        <p className="mt-14 flex flex-col gap-2 bg-butter px-7 py-7 sm:flex-row sm:items-baseline sm:gap-7 sm:px-9">
          <strong className="font-sans text-title-s font-semibold text-ink">
            {aare.rule.label}
          </strong>
          <span className="text-body text-ink">{aare.rule.text}</span>
        </p>
      </div>
      <div className="pb-section" />
    </section>
  );
}
