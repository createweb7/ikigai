import Link from "next/link";
import { EnquirySection } from "@/components/enquiry/EnquirySection";
import { Breadcrumbs } from "@/components/page/parts";
import { EnquireLink } from "@/components/ui/EnquireLink";
import { Accent, ArrowRight, ButtonLink, Eyebrow, PhotoTile } from "@/components/ui/primitives";
import { aare, campLocations, campsCopy } from "@/content/camps";
import { pageMetadata } from "@/lib/metadata";
import { withRupee } from "@/lib/rupee";

export const metadata = pageMetadata({
  title: "IKIGAI Camps: camp locations",
  description:
    "IKIGAI camp locations for public camps and outbound training: Aare Base Camp at Nagalapuram, Andhra Pradesh, with proposed locations in Kodaikanal and Bengaluru.",
  path: "/camps",
  image: aare.hero,
});

export default function CampsPage() {
  const main = campLocations.find((c) => c.status === "available")!;
  const proposed = campLocations.filter((c) => c.status === "proposed");
  return (
    <>
      <Breadcrumbs trail={[{ label: "Home", href: "/" }, { label: "IKIGAI Camps", href: "/camps" }]} />

      <section aria-labelledby="page-heading" className="pb-16 pt-8 lg:pb-20 lg:pt-12">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow>Camp locations</Eyebrow>
            <h1 id="page-heading" className="mt-5 font-display text-display-xl text-teal">
              {campsCopy.heading.replace("Camps", "")}<Accent>Camps</Accent>
            </h1>
          </div>
          <p className="text-lead text-muted lg:col-span-5 lg:self-end">{campsCopy.intro}</p>
        </div>
      </section>

      <section aria-label="Camp locations" className="pb-section">
        <div className="wrap">
          {/* The location with a full page */}
          <article className="group relative grid overflow-hidden rounded-photo bg-teal text-white lg:grid-cols-2" data-band="teal">
            <PhotoTile photo={main.photo} rounded="" sizes="(min-width: 1024px) 50vw, calc(100vw - 2.5rem)" className="aspect-[4/3] lg:aspect-auto lg:min-h-[30rem]" />
            <div className="flex flex-col p-8 lg:p-12">
              <p className="flex flex-wrap items-center gap-2">
                <span className="rounded-pill bg-sand px-3 py-1 font-sans text-label font-semibold text-teal">Open for public camps and groups</span>
              </p>
              <h2 className="mt-6 font-display text-display-m text-white">
                <Link href={`/camps/${main.slug}`} className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-1 group-hover:underline-offset-8">
                  {main.name}
                </Link>
              </h2>
              <p className="mt-2 font-sans text-small text-on-teal">{main.place}</p>
              <p className="mt-6 max-w-[30rem] text-lead text-on-teal">{main.summary}</p>
              <dl className="mt-auto grid grid-cols-2 gap-4 border-t border-rule-dark pt-6 lg:mt-12">
                {aare.facts.slice(1, 3).map((f) => (
                  <div key={f.label}>
                    <dt className="font-sans text-label text-on-teal">{f.label}</dt>
                    <dd className="mt-1 font-display text-title-s text-white">{withRupee(f.value)}</dd>
                    <dd className={`mt-0.5 font-sans text-label ${f.label === "Fee" ? "text-sand" : "text-on-teal"}`}>{f.note}</dd>
                  </div>
                ))}
              </dl>
              <span aria-hidden className="mt-8 inline-flex items-center gap-2 font-sans text-small font-semibold text-white">
                Explore the camp <ArrowRight />
              </span>
            </div>
          </article>

          {/* Proposed locations */}
          <h2 className="mt-section font-display text-display-m text-teal">
            Proposed <Accent>locations</Accent>
          </h2>
          <p className="mt-4 max-w-[38rem] text-body text-muted">For residential and outbound programmes. Venues, activities and facilities are confirmed for each programme before you commit.</p>
          <ul className="mt-10 grid gap-grid md:grid-cols-2">
            {proposed.map((c) => (
              <li key={c.slug} className="flex flex-col rounded-card bg-white p-7 lg:p-9">
                <p className="font-sans text-label font-medium text-muted">Proposed · {c.place}</p>
                <h3 className="mt-3 font-display text-title-l text-teal">{c.name}</h3>
                <p className="mt-3 text-body text-muted">{c.summary}</p>
                <div className="mt-8">
                  <EnquireLink variant="secondary" arrow prefill={{ location: c.locationId }}>
                    Enquire about {c.name}
                  </EnquireLink>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-12">
            <ButtonLink href="/programmes#inbound-outbound" variant="link" arrow>
              Outbound programmes for schools, colleges and teams
            </ButtonLink>
          </div>
        </div>
      </section>

      <EnquirySection heading="Plan a camp for your group." lead="Tell us who's coming, when and where you'd like to go. We'll come back with the options." defaults={{ programme: "aare-base-camp" }} />
    </>
  );
}
