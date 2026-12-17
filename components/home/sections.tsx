import Image from "next/image";
import Link from "next/link";
import { EnquireLink } from "@/components/ui/EnquireLink";
import { Accent, ArrowRight, ButtonLink, Check, CircleMotif, Eyebrow, PhotoTile, SectionHeading } from "@/components/ui/primitives";
import { FaqTopics } from "@/components/faq/FaqAccordion";
import { aare, campLocations } from "@/content/camps";
import { categories } from "@/content/categories";
import { faqCopy, faqTopics } from "@/content/faq";
import { founder } from "@/content/founder";
import { clients, hero, highlights, intro, proof } from "@/content/home";
import { programmes, programmesIn } from "@/content/programmes";
import type { Photo } from "@/content/types";
import { withRupee } from "@/lib/rupee";
import { audiences } from "@/content/audiences";
import { photos } from "@/content/photos";
import { getProgramme } from "@/content/programmes";
import { AudienceTabs } from "./AudienceTabs";
import { HeroSlider } from "./HeroSlider";

/* ---------------- Hero ---------------- */

export function Hero() {
  return (
    <HeroSlider slides={highlights.map(({ id, label, line, photo, href }) => ({ id, label, line, photo, href }))}>
      <Eyebrow tone="light" className="!text-white/90">
        {hero.kicker}
      </Eyebrow>
      <h1 className="mt-6 font-display text-display-xl text-white">
        {hero.headline[0]} <Accent tone="light">{hero.headline[1]}</Accent>
      </h1>
      <p className="mt-6 max-w-[34rem] text-lead text-white/90">{hero.lead}</p>

      <div className="mt-7 flex flex-wrap items-center gap-2">
        <span className="mr-1 font-sans text-small font-medium text-white/85">For</span>
        {hero.audiences.map((a, i) => (
          <a
            key={a}
            href={`#who-${["school", "college", "corporate", "business-group"][i]}`}
            className="rounded-pill bg-teal-deep/40 px-4 py-2 font-sans text-small font-medium text-white ring-1 ring-inset ring-white/45 transition-colors hover:bg-white/15 hover:ring-white"
          >
            {a}
          </a>
        ))}
      </div>

      <div className="mt-9 flex flex-wrap gap-3">
        <ButtonLink href={hero.primary.href} variant="light" arrow>
          {hero.primary.label}
        </ButtonLink>
        <EnquireLink variant="ghostLight">{hero.secondary.label}</EnquireLink>
      </div>
    </HeroSlider>
  );
}

/* ---------------- Proof strip ---------------- */

export function Proof() {
  return (
    <section aria-label="IKIGAI in numbers" className="border-y border-rule bg-white">
      <ul className="wrap grid grid-cols-2 lg:grid-cols-4">
        {proof.map((p, i) => (
          <li
            key={p.unit}
            className={`py-8 lg:py-10 ${i % 2 === 1 ? "pl-5 sm:pl-8" : ""} ${i > 0 ? "lg:pl-8" : ""} ${i % 2 === 1 || i > 1 ? "border-rule" : ""} ${i % 2 === 1 ? "border-l" : ""} ${i === 2 ? "lg:border-l" : ""} ${i > 1 ? "border-t lg:border-t-0" : ""}`}
          >
            <p className="flex items-baseline gap-2">
              <span className="font-display text-display-m text-teal">{p.value}</span>
              <span className="font-sans text-small font-semibold text-teal">{p.unit}</span>
            </p>
            <p className="mt-1 max-w-[14rem] font-sans text-small text-muted">{p.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------------- Intro: learning beyond listening + the IKIGAI circles ---------------- */

function Circle({ photo, className }: { photo: Photo; className: string }) {
  return (
    <div className={`absolute aspect-square w-[54%] overflow-hidden rounded-full ring-[6px] ring-cream ${className}`}>
      <Image src={photo.src} alt="" fill sizes="(min-width: 1024px) 330px, 50vw" placeholder="blur" quality={60} className="object-cover" style={{ objectPosition: photo.position }} />
    </div>
  );
}

function CircleLabel({ children, className }: { children: string; className: string }) {
  return (
    <span className={`absolute z-10 rounded-pill bg-white px-3.5 py-1.5 font-display text-[clamp(0.9375rem,0.8rem+0.5vw,1.25rem)] text-teal sm:px-4 sm:py-2 ${className}`}>
      {children}
    </span>
  );
}

export function Intro() {
  const [theatre, games, outdoors, training] = intro.experiences;
  return (
    <section aria-labelledby="intro-heading" className="py-section">
      <div className="wrap">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <SectionHeading id="intro-heading" eyebrow="Our approach" heading={<>Learning that goes <Accent>beyond listening</Accent></>} />
            {intro.body.map((p, i) => (
              <p key={i} className={`max-w-[34rem] ${i === 0 ? "mt-8 text-lead text-ink" : "mt-5 text-body text-muted"}`}>
                {p}
              </p>
            ))}
            <div className="mt-8">
              <ButtonLink href="/about" variant="link" arrow>
                About IKIGAI
              </ButtonLink>
            </div>
          </div>

          {/* The IKIGAI circles: theatre, games, outdoors and training meeting at IKIGAI */}
          <figure className="lg:col-span-6">
            <div className="relative mx-auto aspect-square w-full max-w-[34rem]">
              <Circle photo={theatre.photo} className="left-[23%] top-[4%] z-[1]" />
              <Circle photo={training.photo} className="bottom-[4%] left-[23%] z-[1]" />
              <Circle photo={games.photo} className="left-[4%] top-[23%] z-[2]" />
              <Circle photo={outdoors.photo} className="right-[4%] top-[23%] z-[3]" />
              <div className="absolute left-1/2 top-1/2 z-[4] flex aspect-square w-[22%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-teal">
                <span className="font-display text-[clamp(0.8rem,0.55rem+0.9vw,1.25rem)] text-white">IKIGAI</span>
              </div>
              <CircleLabel className="left-1/2 top-0 -translate-x-1/2 -translate-y-1/3">Theatre</CircleLabel>
              <CircleLabel className="left-0 top-1/2 -translate-y-1/2">Games</CircleLabel>
              <CircleLabel className="right-0 top-1/2 -translate-y-1/2">Outdoors</CircleLabel>
              <CircleLabel className="bottom-0 left-1/2 -translate-x-1/2 translate-y-1/3">Training</CircleLabel>
            </div>
            <figcaption className="sr-only">Four overlapping circles, theatre, games, outdoors and training, meeting at IKIGAI in the centre.</figcaption>
          </figure>
        </div>

        <ul className="mt-section grid gap-px overflow-hidden rounded-card bg-rule sm:grid-cols-2 lg:grid-cols-4">
          {intro.experiences.map((e, i) => (
            <li key={e.id} className="bg-cream p-7 lg:p-8">
              <p className="font-display text-title-s italic text-teal-soft">0{i + 1}</p>
              <h3 className="mt-4 font-display text-title-l text-teal">{e.title}</h3>
              <p className="mt-2 font-sans text-small text-muted">{e.words}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------- The 11 programmes ---------------- */

/** Every programme page in one numbered list, so the 11 are visible without opening the menu. */
export function ElevenProgrammes() {
  return (
    <section aria-labelledby="eleven-heading" className="bg-teal py-section text-white" data-band="teal">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            id="eleven-heading"
            tone="light"
            eyebrow="Our programmes"
            heading={<>Eleven programmes, <Accent tone="light">each with its own page</Accent></>}
            intro="From theatre and outbound camps to games about money and negotiation. Choose one to see who it is for, what participants gain and how to plan it."
          />
          <ButtonLink href="/programmes" variant="ghostLight" arrow>
            See them by area
          </ButtonLink>
        </div>
        <ol className="mt-stack grid border-t border-rule-dark lg:grid-cols-2 lg:gap-x-14">
          {programmes.map((p) => (
            <li key={p.slug} className="group relative border-b border-rule-dark">
              <div className="flex items-center gap-5 py-5 lg:py-6">
                <span className="w-9 shrink-0 font-display text-title-m italic leading-none text-sand">{p.number}</span>
                {/* Thumbnail only: the title beside it names the programme, so the alt is empty. */}
                <span className="relative hidden size-16 shrink-0 overflow-hidden rounded-full bg-teal-soft sm:block">
                  {p.hero ? (
                    <Image src={p.hero.src} alt="" fill sizes="64px" quality={60} className="object-cover" style={{ objectPosition: p.hero.position }} />
                  ) : (
                    <span className="grid size-full place-items-center bg-sand-soft">
                      <CircleMotif size={1.1} />
                    </span>
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-title-s text-white">
                    <Link href={`/programmes/${p.slug}`} className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
                      {p.title}
                    </Link>
                  </h3>
                  <p className="mt-1 font-sans text-small text-on-teal">{p.descriptor}</p>
                </div>
                <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full ring-1 ring-inset ring-rule-dark transition-colors group-hover:bg-sand group-hover:text-teal group-hover:ring-sand">
                  <ArrowRight />
                </span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------- Five featured highlights ---------------- */

export function Highlights() {
  const [first, ...rest] = highlights;
  return (
    <section aria-labelledby="highlights-heading" className="py-section">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading id="highlights-heading" eyebrow="Featured" heading={<>Five ways <Accent>in</Accent></>} intro="Start with what your group needs. Each highlight leads to a programme in our nine areas." />
          <ButtonLink href="/programmes" variant="secondary" arrow>
            All programmes
          </ButtonLink>
        </div>

        <div className="mt-stack grid gap-grid md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2">
          <HighlightCard item={first} index={0} className="md:col-span-2 lg:col-span-1 lg:row-span-2" tall />
          {rest.map((h, i) => (
            <HighlightCard key={h.id} item={h} index={i + 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function HighlightCard({ item, index, className = "", tall = false }: { item: (typeof highlights)[number]; index: number; className?: string; tall?: boolean }) {
  return (
    <article className={`group relative flex flex-col ${className}`}>
      <div className={`relative overflow-hidden rounded-photo ${tall ? "aspect-[4/5] sm:aspect-[16/9] lg:aspect-auto lg:flex-1" : "aspect-[16/10]"}`}>
        <Image
          src={item.photo.src}
          alt={item.photo.alt}
          fill
          sizes={tall ? "(min-width: 1024px) 33vw, calc(100vw - 2.5rem)" : "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, calc(100vw - 2.5rem)"}
          placeholder="blur"
          quality={60}
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          style={{ objectPosition: item.photo.position }}
        />
        <span className="absolute left-4 top-4 rounded-pill bg-cream/95 px-3 py-1 font-sans text-label font-semibold text-teal">0{index + 1}</span>
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-title-m text-teal">
            {/* The whole card is clickable through the title link's ::after. */}
            <Link href={item.href} className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
              {item.label}
            </Link>
          </h3>
          <p className="mt-1 max-w-[26rem] font-sans text-small text-muted">{item.line}</p>
        </div>
        <span aria-hidden className="mt-1 grid size-9 shrink-0 place-items-center rounded-full bg-mist text-teal transition-colors group-hover:bg-teal group-hover:text-white">
          <ArrowRight />
        </span>
      </div>
    </article>
  );
}

/* ---------------- Nine programme areas ---------------- */

export function ProgrammeAreas({ headingAs = "h2" }: { headingAs?: "h1" | "h2" }) {
  return (
    <section aria-labelledby="areas-heading" className="bg-stone py-section">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            as={headingAs}
            id="areas-heading"
            eyebrow="What we offer"
            heading={<>Nine programme <Accent>areas</Accent></>}
            intro="Inbound programmes come to your premises. Outbound programmes take your group to ours. Our 11 programmes sit within these areas."
          />
        </div>
        <ul className="mt-stack grid gap-grid sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => {
            const items = programmesIn(c.id);
            return (
              <li key={c.id} id={c.id} className="flex flex-col rounded-card bg-cream p-7">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-display text-display-m italic leading-none text-teal-soft">{c.letter}</span>
                  <span className="rounded-pill bg-mist px-3 py-1 font-sans text-label font-medium text-teal">{c.mode}</span>
                </div>
                <h3 className="mt-5 font-display text-title-m text-teal">{c.title}</h3>
                <p className="mt-2 font-sans text-small text-muted">{c.text}</p>
                <div className="mt-auto pt-6">
                  {items.length > 0 ? (
                    <ul className="border-t border-rule">
                      {items.map((p) => (
                        <li key={p.slug} className="border-b border-rule">
                          <Link href={`/programmes/${p.slug}`} className="group flex items-center justify-between gap-3 py-3 font-sans text-small font-semibold text-teal hover:underline">
                            {p.shortTitle}
                            <ArrowRight />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : c.href ? (
                    <ButtonLink href={c.href} variant="link" arrow>
                      Explore Aare Base Camp
                    </ButtonLink>
                  ) : (
                    <EnquireLink variant="link" arrow prefill={{ programme: c.enquiry }}>
                      Enquire about this area
                    </EnquireLink>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ---------------- IKIGAI Camps: Aare Base Camp ---------------- */

export function CampsFeature() {
  const others = campLocations.filter((c) => c.status === "proposed");
  const [waterfall, archery, kayak, , campfire] = aare.gallery;
  return (
    <section id="camps" aria-labelledby="camps-heading" className="bg-teal py-section text-white" data-band="teal">
      <div className="wrap">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Eyebrow tone="light">IKIGAI Camps · {aare.name}</Eyebrow>
            <h2 id="camps-heading" className="mt-5 font-display text-display-l text-white">
              A weekend that <Accent tone="light">resets you</Accent>
            </h2>
            <p className="mt-6 max-w-[30rem] text-lead text-on-teal">{aare.lead}</p>

            <ul className="mt-9 grid gap-x-6 gap-y-4 sm:grid-cols-2">
              {aare.highlights.map((h) => (
                <li key={h.title} className="flex gap-3">
                  <Check className="mt-0.5 text-sand" />
                  <span className="font-sans text-small">
                    <span className="font-semibold text-white">{h.title}</span>
                    <span className="block text-on-teal">{h.text}</span>
                  </span>
                </li>
              ))}
            </ul>

            <dl className="mt-10 grid grid-cols-2 gap-x-4 gap-y-6 border-t border-rule-dark pt-6 sm:grid-cols-3">
              {aare.facts.slice(0, 3).map((f, i) => (
                <div key={f.label} className={i === 0 ? "col-span-2 sm:col-span-1" : ""}>
                  <dt className="font-sans text-label text-on-teal">{f.label}</dt>
                  <dd className="mt-1 font-display text-title-s text-white">{withRupee(f.value)}</dd>
                  <dd className={`mt-0.5 font-sans text-label ${f.label === "Fee" ? "text-sand" : "text-on-teal"}`}>{f.note}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href={`/camps/${aare.slug}`} variant="light" arrow>
                Explore Aare Base Camp
              </ButtonLink>
              <EnquireLink variant="ghostLight" prefill={{ programme: "aare-base-camp", location: "aare", audience: "individual" }}>
                Enquire about the camp
              </EnquireLink>
            </div>
          </div>

          <div className="grid min-h-[26rem] grid-cols-2 grid-rows-2 gap-grid sm:min-h-[34rem] lg:col-span-7 lg:min-h-0">
            <PhotoTile photo={waterfall} sizes="(min-width: 1024px) 28vw, 50vw" className="row-span-2" />
            <PhotoTile photo={archery} sizes="(min-width: 1024px) 28vw, 50vw" />
            <PhotoTile photo={campfire ?? kayak} sizes="(min-width: 1024px) 28vw, 50vw" />
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-rule-dark pt-8 lg:flex-row lg:items-center lg:justify-between">
          <p className="font-sans text-small text-on-teal">
            <span className="font-semibold text-white">Also proposed for outbound programmes: </span>
            {others.map((o) => o.name).join(" and ")}. Venues are confirmed for each programme.
          </p>
          <ButtonLink href="/camps" variant="linkLight" arrow>
            All camp locations
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Founder ---------------- */

export function FounderTeaser() {
  return (
    <section id="about" aria-labelledby="founder-heading" className="py-section">
      <div className="wrap grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="relative lg:col-span-5">
          <PhotoTile photo={founder.photo} sizes="(min-width: 1024px) 40vw, calc(100vw - 2.5rem)" className="aspect-[4/5]" />
          <CircleMotif className="absolute -bottom-5 right-6" size={3.5} />
        </div>
        <div className="lg:col-span-7">
          <Eyebrow>{founder.role}</Eyebrow>
          <h2 id="founder-heading" className="mt-5 font-display text-display-l text-teal">
            {founder.name}
          </h2>
          <p className="mt-3 font-sans text-small font-semibold text-muted">{founder.titles.join(" · ")}</p>
          <blockquote className="mt-9 border-l-2 border-sand pl-6">
            <p className="font-display text-title-l italic text-teal">{founder.tagline}</p>
          </blockquote>
          <p className="mt-8 max-w-[38rem] text-body text-muted">{founder.bio[0]}</p>
          <p className="mt-4 max-w-[38rem] text-body text-muted">{founder.bio[1]}</p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {[founder.qualifications[0], founder.qualifications[1], founder.certifications[0], founder.certifications[2]].map((q) => (
              <li key={q.title} className="rounded-pill bg-white px-4 py-2 font-sans text-label font-medium text-teal ring-1 ring-inset ring-rule">
                {q.title}, {q.by}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/about" arrow>
              Read Suresh&apos;s profile
            </ButtonLink>
            <EnquireLink variant="secondary">Invite Suresh</EnquireLink>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Clients ---------------- */

export function Clients() {
  return (
    <section aria-labelledby="clients-heading" className="pb-section">
      <div className="wrap">
        <div className="rounded-card bg-white p-8 lg:p-12">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 id="clients-heading" className="font-display text-title-l text-teal">
                {clients.heading}
              </h2>
              <p className="mt-3 font-sans text-small text-muted">{clients.intro}</p>
            </div>
            <ul className="flex flex-wrap gap-x-8 gap-y-4 lg:col-span-8 lg:items-center">
              {clients.names.map((n) => (
                <li key={n} className="font-display text-title-s text-teal-soft">
                  {n}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */

export function HomeFaq() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="pb-section">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <SectionHeading id="faq-heading" eyebrow="FAQ" heading={faqCopy.heading} size="m" intro={faqCopy.intro} />
        </div>
        <div className="lg:col-span-8">
          <FaqTopics topics={faqTopics} />
        </div>
      </div>
    </section>
  );
}

/* ---------------- Who we work with ---------------- */

export function Audiences() {
  const items = audiences.map((a) => ({
    ...a,
    programmes: a.programmes.map((slug) => ({ slug, title: getProgramme(slug)!.title })),
  }));
  return (
    <section id="who" aria-labelledby="who-heading" className="py-section">
      <div className="wrap">
        <SectionHeading id="who-heading" eyebrow="Who we work with" heading={<>Built around <Accent>your group</Accent></>} intro="Every programme is designed for the people in the room. Choose who you are planning for." />
        <div className="mt-stack">
          <AudienceTabs items={items} />
        </div>
      </div>
    </section>
  );
}

/* ---------------- Moments: a strip of real session photos ---------------- */

const moments = [photos.gsaActivity, photos.trekStream, photos.theatreStage, photos.collegeCircleWide, photos.aareKayaking, photos.eiSession];

export function Moments() {
  return (
    <section aria-labelledby="moments-heading" className="pb-section">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="moments-heading" className="font-display text-display-m text-teal">
            Moments from our <Accent>programmes</Accent>
          </h2>
          {/* TODO(phase 2): link to the Gallery page once it is approved and built. */}
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-grid md:grid-cols-3 lg:grid-cols-6">
          {moments.map((p, i) => (
            <li key={p.src.src} className={i % 2 === 1 ? "lg:mt-12" : ""}>
              <PhotoTile photo={p} sizes="(min-width: 1024px) 16vw, (min-width: 768px) 33vw, 50vw" className="aspect-[3/4]" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
