import Link from "next/link";
import { notFound } from "next/navigation";
import { EnquirySection } from "@/components/enquiry/EnquirySection";
import { orgId, Script } from "@/components/JsonLd";
import { Breadcrumbs, Facts, PageFaq, PageGallery, PageHero, WhatsAppLink } from "@/components/page/parts";
import { EnquireLink } from "@/components/ui/EnquireLink";
import { Accent, ArrowRight, Check, CircleMotif, Eyebrow, PhotoTile } from "@/components/ui/primitives";
import { getCategory } from "@/content/categories";
import { enquireLabel, getProgramme, method, programmes } from "@/content/programmes";
import { pageMetadata } from "@/lib/metadata";
import { siteUrl } from "@/lib/site-url";
import type { Programme } from "@/content/programmes";

const audienceTitle = (a: Programme["audiences"][number]) => (typeof a === "string" ? a : a.title);

// The whole page is static. An unknown slug then renders in full before the response starts,
// so notFound() can send a real 404 instead of a 200 shell.
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return programmes.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/programmes/[slug]">) {
  const { slug } = await params;
  const p = getProgramme(slug);
  if (!p) return {};
  return pageMetadata({ title: p.seo.title, description: p.seo.description, path: `/programmes/${p.slug}`, image: p.hero });
}

export default async function ProgrammePage({ params }: PageProps<"/programmes/[slug]">) {
  const { slug } = await params;
  const p = getProgramme(slug);
  if (!p) notFound();
  const category = getCategory(p.category);
  const related = p.related.map((s) => getProgramme(s)!);
  const prefill = { programme: p.slug, ...p.enquiry };
  const whatsapp = `Hello IKIGAI, I'd like to know more about ${p.title}.`;

  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: p.title,
    description: p.intro,
    serviceType: category.title,
    url: new URL(`/programmes/${p.slug}`, siteUrl()).toString(),
    provider: { "@id": orgId() },
    areaServed: { "@type": "Country", name: "India" },
    audience: p.audiences.map((a) => ({ "@type": "Audience", audienceType: audienceTitle(a) })),
  };

  return (
    <>
      <Breadcrumbs
        trail={[
          { label: "Home", href: "/" },
          { label: "Programmes", href: "/programmes" },
          { label: p.shortTitle, href: `/programmes/${p.slug}` },
        ]}
      />

      <PageHero
        eyebrow={
          <>
            Programme {p.number} · <Link href={`/programmes#${category.id}`} className="underline decoration-rule underline-offset-4 hover:text-teal">{category.title}</Link>
          </>
        }
        title={p.title}
        promise={p.promise}
        intro={p.intro}
        photo={p.hero}
        photoNeeded={p.photoNeeded}
        actions={
          <>
            <EnquireLink arrow prefill={prefill}>
              {enquireLabel}
            </EnquireLink>
            <WhatsAppLink message={whatsapp} />
          </>
        }
      />

      <Facts items={p.facts} label={`${p.shortTitle}: key facts`} />

      {p.overview ? (
        <section aria-labelledby="overview-heading" className="pt-section">
          <div className="wrap grid gap-8 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <Eyebrow>Programme overview</Eyebrow>
              <h2 id="overview-heading" className="mt-5 font-display text-display-m text-teal">
                {p.overview.heading[0]} <Accent>{p.overview.heading[1]}</Accent>
              </h2>
            </div>
            <div className="space-y-5 lg:col-span-6 lg:col-start-7 lg:pt-12">
              {p.overview.paragraphs.map((t, i) => (
                <p key={i} className={i === 0 ? "text-lead text-ink" : "text-body text-muted"}>
                  {t}
                </p>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Who it is for, and what participants gain */}
      <section aria-label="Who it is for and what participants gain" className="py-section">
        <div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <Eyebrow>Who it is for</Eyebrow>
            <h2 className="mt-5 font-display text-display-m text-teal">
              Designed for <Accent>your group</Accent>
            </h2>
            <ul className="mt-9 border-t border-rule">
              {p.audiences.map((a, i) => (
                <li key={audienceTitle(a)} className="flex items-baseline gap-5 border-b border-rule py-4">
                  <span className="font-display text-title-s italic text-teal-soft">0{i + 1}</span>
                  {typeof a === "string" ? (
                    <span className="font-sans text-body font-medium text-ink">{a}</span>
                  ) : (
                    <span>
                      <span className="block font-sans text-body font-semibold text-ink">{a.title}</span>
                      <span className="mt-1 block font-sans text-small text-muted">{a.text}</span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <Eyebrow>{p.outcomesLabel?.eyebrow ?? "Learning outcomes"}</Eyebrow>
            <h2 className="mt-5 font-display text-display-m text-teal">
              {p.outcomesLabel ? (
                <>
                  {p.outcomesLabel.heading[0]} <Accent>{p.outcomesLabel.heading[1]}</Accent>
                </>
              ) : (
                <>
                  What participants <Accent>take back</Accent>
                </>
              )}
            </h2>
            <ul className="mt-9 grid gap-3">
              {p.outcomes.map((o) => (
                <li key={o} className="flex items-start gap-4 rounded-card bg-white px-5 py-4">
                  <Check className="mt-0.5 text-teal" />
                  <span className="font-sans text-body text-ink">{o}</span>
                </li>
              ))}
            </ul>
            {p.outcomesNote ? <p className="mt-6 border-l-2 border-sand pl-5 font-sans text-body text-muted">{p.outcomesNote}</p> : null}
          </div>
        </div>
      </section>

      {p.benefits ? (
        <section aria-labelledby="benefits-heading" className="bg-stone py-section">
          <div className="wrap">
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <Eyebrow>Key benefits</Eyebrow>
                <h2 id="benefits-heading" className="mt-5 font-display text-display-m text-teal">
                  What it builds in <Accent>your team</Accent>
                </h2>
              </div>
              <CircleMotif className="hidden lg:col-span-2 lg:col-start-11 lg:flex lg:justify-end lg:self-end" />
            </div>
            <ol className="mt-stack grid gap-px overflow-hidden rounded-card bg-rule sm:grid-cols-2 lg:grid-cols-3">
              {p.benefits.map((b, i) => (
                <li key={b.title} className="bg-stone p-7 lg:p-9">
                  <span className="font-display text-title-l italic leading-none text-teal-soft">0{i + 1}</span>
                  <h3 className="mt-5 font-display text-title-m text-teal">{b.title}</h3>
                  <p className="mt-2 font-sans text-small text-muted">{b.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ) : null}

      {/* Methodology: the same four steps behind every IKIGAI programme */}
      <section aria-labelledby="method-heading" className="bg-teal py-section text-white" data-band="teal">
        <div className="wrap">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow tone="light">Methodology</Eyebrow>
              <h2 id="method-heading" className="mt-5 font-display text-display-m text-white">
                {method.heading}
              </h2>
            </div>
            <p className="text-lead text-on-teal lg:col-span-6 lg:col-start-7 lg:self-end">{method.intro}</p>
          </div>
          <ol className="mt-14 grid gap-px overflow-hidden rounded-card bg-rule-dark sm:grid-cols-2 lg:grid-cols-4">
            {method.steps.map((s, i) => (
              <li key={s.title} className="bg-teal p-7 lg:p-8">
                <span className="font-display text-display-m italic leading-none text-sand">{i + 1}</span>
                <h3 className="mt-6 font-display text-title-m text-white">{s.title}</h3>
                <p className="mt-2 font-sans text-small text-on-teal">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {p.stories?.map((st, i) => (
        <section key={st.eyebrow} aria-labelledby={`story-${i}`} className="pt-section">
          <div className={`wrap grid gap-8 lg:grid-cols-12 lg:gap-14 ${i > 0 ? "border-t border-rule pt-section" : ""}`}>
            <div className="lg:col-span-6">
              <Eyebrow>{st.eyebrow}</Eyebrow>
              <h2 id={`story-${i}`} className="mt-5 font-display text-display-m text-teal">
                {st.heading[0]} <Accent>{st.heading[1]}</Accent>
              </h2>
            </div>
            <div className="space-y-5 lg:col-span-5 lg:col-start-8 lg:pt-12">
              {st.paragraphs.map((t, j) => (
                <p key={j} className="text-body text-muted">
                  {t}
                </p>
              ))}
            </div>
          </div>
        </section>
      ))}

      <div className="pt-section">
        <PageGallery heading={<>In the <Accent>session</Accent></>} photos={p.hero ? [p.hero, ...p.gallery].slice(0, 5) : p.gallery} needed={p.photoNeeded} />
      </div>

      {p.venues ? (
        <section aria-labelledby="venue-heading" className="pb-section">
          <div className="wrap">
            <div className="border-t border-rule pt-10">
              <Eyebrow>Where it happens</Eyebrow>
              <h2 id="venue-heading" className="mt-5 font-display text-display-m text-teal">
                At our space, or <Accent>at yours</Accent>
              </h2>
            </div>
            <ul className="mt-stack grid gap-grid md:grid-cols-2">
              {p.venues.map((v, i) => (
                <li key={v.title} className={`rounded-card p-7 lg:p-9 ${i === 0 ? "bg-teal text-white" : "bg-mist"}`} data-band={i === 0 ? "teal" : undefined}>
                  <h3 className={`font-display text-title-m ${i === 0 ? "text-white" : "text-teal"}`}>{v.title}</h3>
                  {i === 0 ? (
                    <address className="mt-2 font-sans text-body not-italic text-on-teal">{v.text}</address>
                  ) : (
                    <p className="mt-2 font-sans text-body text-muted">{v.text}</p>
                  )}
                </li>
              ))}
            </ul>
            {p.requirements ? (
              <div className="mt-10 grid gap-6 lg:grid-cols-12">
                <h3 className="font-display text-title-m text-teal lg:col-span-4">If we come to you</h3>
                <ul className="border-t border-rule lg:col-span-8">
                  {p.requirements.map((r) => (
                    <li key={r} className="flex items-start gap-4 border-b border-rule py-4">
                      <Check className="mt-0.5 shrink-0 text-teal" />
                      <span className="font-sans text-body text-ink">{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      <PageFaq heading={<>{p.shortTitle}: <Accent>questions</Accent></>} intro="Answers to what groups usually ask before they enquire." items={p.faqs} />

      {/* Related programmes */}
      <section aria-labelledby="related-heading" className="pb-section">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-4 border-t border-rule pt-10">
            <h2 id="related-heading" className="font-display text-display-m text-teal">
              Related <Accent>programmes</Accent>
            </h2>
            <Link href="/programmes" className="group inline-flex items-center gap-2 font-sans text-small font-semibold text-teal underline decoration-teal/25 underline-offset-[6px] hover:decoration-teal">
              All programmes <ArrowRight />
            </Link>
          </div>
          <ul className="mt-10 grid gap-grid md:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug} className="group relative">
                <PhotoTile photo={r.hero} needed={r.photoNeeded} sizes="(min-width: 768px) 30vw, calc(100vw - 2.5rem)" className="aspect-[16/10]" />
                <p className="mt-4 font-sans text-label text-muted">Programme {r.number}</p>
                <h3 className="mt-1 font-display text-title-m text-teal">
                  <Link href={`/programmes/${r.slug}`} className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
                    {r.title}
                  </Link>
                </h3>
                <p className="mt-1 font-sans text-small text-muted">{r.promise}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <EnquirySection
        heading={`Plan ${p.title} for your group.`}
        lead="Tell us about your group and what you'd like them to take back. We'll suggest a format, duration and venue."
        defaults={prefill}
        whatsappMessage={whatsapp}
      />
      <Script data={service} />
    </>
  );
}
