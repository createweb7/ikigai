import Link from "next/link";
import { EnquirySection } from "@/components/enquiry/EnquirySection";
import { Breadcrumbs } from "@/components/page/parts";
import { EnquireLink } from "@/components/ui/EnquireLink";
import { Accent, ArrowRight, ButtonLink, Eyebrow, PhotoTile } from "@/components/ui/primitives";
import { audiences } from "@/content/audiences";
import { categories } from "@/content/categories";
import { programmesIn } from "@/content/programmes";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Programmes: nine areas of experiential learning",
  description:
    "Theatre-based learning, outbound camps, game-based learning, corporate training, GSA training, camping and more. Nine programme areas and 11 detailed programmes from IKIGAI Training Academy, Chennai.",
  path: "/programmes",
});

export default function ProgrammesPage() {
  return (
    <>
      <Breadcrumbs trail={[{ label: "Home", href: "/" }, { label: "Programmes", href: "/programmes" }]} />

      <section aria-labelledby="page-heading" className="pb-16 pt-8 lg:pb-20 lg:pt-12">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow>Programmes</Eyebrow>
            <h1 id="page-heading" className="mt-5 font-display text-display-xl text-teal">
              Nine areas. <Accent>Eleven programmes.</Accent>
            </h1>
          </div>
          <div className="lg:col-span-5 lg:self-end">
            <p className="text-lead text-muted">
              Our nine areas are the broad shape of what IKIGAI offers. Within them, 11 programmes each have their own page, with who they are for, what participants gain and how the learning works.
            </p>
          </div>
        </div>

        {/* Quick finder by audience */}
        <div className="wrap mt-12">
          <p className="font-sans text-small font-medium text-muted">Planning for</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {audiences.map((a) => (
              <li key={a.id}>
                <Link href={`/#who-${a.id}`} className="inline-flex rounded-pill bg-white px-4 py-2 font-sans text-small font-medium text-teal ring-1 ring-inset ring-rule hover:ring-teal">
                  {a.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-label="The nine programme areas" className="pb-section">
        <div className="wrap">
        <ol className="border-t border-teal/70">
          {categories.map((c) => {
            const items = programmesIn(c.id);
            return (
              <li key={c.id} id={c.id} className="grid gap-8 border-b border-rule py-12 lg:grid-cols-12 lg:gap-10 lg:py-16">
                <div className="lg:col-span-4">
                  <div className="flex items-baseline gap-4">
                    <span className="font-display text-display-m italic leading-none text-teal-soft">{c.letter}</span>
                    <span className="rounded-pill bg-mist px-3 py-1 font-sans text-label font-medium text-teal">{c.mode}</span>
                  </div>
                  <h2 className="mt-5 font-display text-title-l text-teal">{c.title}</h2>
                  <p className="mt-3 max-w-[22rem] text-body text-muted">{c.text}</p>
                  {items.length === 0 ? (
                    <div className="mt-6">
                      {c.href ? (
                        <ButtonLink href={c.href} variant="secondary" arrow>
                          Explore Aare Base Camp
                        </ButtonLink>
                      ) : (
                        <EnquireLink variant="secondary" arrow prefill={{ programme: c.enquiry }}>
                          Enquire about {c.title.split(" ")[0] === "TQM" ? "TQM training" : "this area"}
                        </EnquireLink>
                      )}
                    </div>
                  ) : null}
                </div>

                <div className="lg:col-span-8">
                  {items.length > 0 ? (
                    <ul className="grid gap-grid sm:grid-cols-2">
                      {items.map((p) => (
                        <li key={p.slug} className="group relative flex flex-col">
                          <PhotoTile photo={p.hero} needed={p.photoNeeded} sizes="(min-width: 1024px) 26vw, (min-width: 640px) 45vw, calc(100vw - 2.5rem)" className="aspect-[16/10]" />
                          <div className="mt-4 flex items-start justify-between gap-4">
                            <div>
                              <p className="font-sans text-label text-muted">Programme {p.number}</p>
                              <h3 className="mt-1 font-display text-title-m text-teal">
                                <Link href={`/programmes/${p.slug}`} className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
                                  {p.title}
                                </Link>
                              </h3>
                              <p className="mt-1 font-sans text-small text-muted">{p.promise}</p>
                            </div>
                            <span aria-hidden className="mt-1 grid size-9 shrink-0 place-items-center rounded-full bg-mist text-teal transition-colors group-hover:bg-teal group-hover:text-white">
                              <ArrowRight />
                            </span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <PhotoTile photo={c.photo} needed={`A photo for ${c.title}`} sizes="(min-width: 1024px) 60vw, calc(100vw - 2.5rem)" className="aspect-[4/3] sm:aspect-[21/9]" />
                  )}
                </div>
              </li>
            );
          })}
        </ol>
        </div>
      </section>

      <EnquirySection
        heading="Not sure which programme fits?"
        lead="Tell us about your group and what you'd like to achieve. We'll suggest a programme, format and venue."
        defaults={{ programme: "not-sure" }}
      />
    </>
  );
}
