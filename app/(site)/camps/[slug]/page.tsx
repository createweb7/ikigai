import { notFound } from "next/navigation";
import { EnquirySection } from "@/components/enquiry/EnquirySection";
import { Script } from "@/components/JsonLd";
import { Breadcrumbs, Facts, PageFaq, PageGallery, PageHero, WhatsAppLink } from "@/components/page/parts";
import { EnquireLink } from "@/components/ui/EnquireLink";
import { Accent, ButtonLink, Check, CircleMotif, Eyebrow } from "@/components/ui/primitives";
import { aare, campLocations } from "@/content/camps";
import { pageMetadata } from "@/lib/metadata";
import { siteUrl } from "@/lib/site-url";

// Only locations with confirmed operations get a page (brief §6). Today that is Aare Base Camp.
const camps = { [aare.slug]: aare };

// The whole page is static. An unknown slug then renders in full before the response starts,
// so notFound() can send a real 404 instead of a 200 shell.
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return Object.keys(camps).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/camps/[slug]">) {
  const { slug } = await params;
  const camp = camps[slug];
  if (!camp) return {};
  return pageMetadata({ title: camp.seo.title, description: camp.seo.description, path: `/camps/${camp.slug}`, image: camp.hero });
}

export default async function CampPage({ params }: PageProps<"/camps/[slug]">) {
  const { slug } = await params;
  const camp = camps[slug];
  if (!camp) notFound();
  const prefill = { programme: "aare-base-camp", location: "aare", audience: "individual" } as const;
  const whatsapp = "Hello IKIGAI, I'd like to know about the next Aare Base Camp.";
  const others = campLocations.filter((c) => c.status === "proposed");

  const place = {
    "@context": "https://schema.org",
    "@type": "Campground",
    name: camp.name,
    description: camp.intro,
    url: new URL(`/camps/${camp.slug}`, siteUrl()).toString(),
    image: new URL(camp.hero.src.src, siteUrl()).toString(),
    address: { "@type": "PostalAddress", addressLocality: "Nagalapuram", addressRegion: "Andhra Pradesh", addressCountry: "IN" },
    amenityFeature: camp.highlights.map((h) => ({ "@type": "LocationFeatureSpecification", name: h.title, value: true })),
  };

  return (
    <>
      <Breadcrumbs
        trail={[
          { label: "Home", href: "/" },
          { label: "IKIGAI Camps", href: "/camps" },
          { label: camp.name, href: `/camps/${camp.slug}` },
        ]}
      />

      <PageHero
        eyebrow={`${camp.name} · ${camp.place}`}
        title={
          <>
            <span className="sr-only">{camp.name}: </span>A weekend that <Accent>resets you</Accent>
          </>
        }
        intro={camp.lead}
        photo={camp.hero}
        actions={
          <>
            <EnquireLink arrow prefill={prefill}>
              Enquire about the next camp
            </EnquireLink>
            <WhatsAppLink message={whatsapp} />
          </>
        }
      />

      <Facts items={camp.facts} label={`${camp.name}: key facts`} />

      {/* Intro and the six highlights (kept from the existing site) */}
      <section aria-labelledby="highlights-heading" className="py-section">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow>What to expect</Eyebrow>
            <h2 id="highlights-heading" className="mt-5 font-display text-display-m text-teal">
              Friends, family and <Accent>the outdoors</Accent>
            </h2>
            <p className="mt-6 text-body text-muted">{camp.intro}</p>
          </div>
          <ul className="grid gap-px self-start overflow-hidden rounded-card bg-rule sm:grid-cols-2 lg:col-span-7">
            {camp.highlights.map((h) => (
              <li key={h.title} className="flex gap-4 bg-white p-6">
                <Check className="mt-0.5 text-teal" />
                <span>
                  <span className="block font-sans text-body font-semibold text-ink">{h.title}</span>
                  <span className="mt-1 block font-sans text-small text-muted">{h.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Itinerary */}
      <section aria-labelledby="itinerary-heading" className="bg-teal py-section text-white" data-band="teal">
        <div className="wrap">
          <Eyebrow tone="light">Itinerary</Eyebrow>
          <h2 id="itinerary-heading" className="mt-5 font-display text-display-m text-white">
            Two days, <Accent tone="light">one night</Accent>
          </h2>
          <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-16">
            {camp.itinerary.map((d) => (
              <div key={d.day}>
                <h3 className="font-display text-title-l italic text-sand">{d.day}</h3>
                <ol className="mt-5 border-t border-rule-dark">
                  {d.items.map((it) => (
                    <li key={it.time} className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-rule-dark py-4">
                      <span className="font-sans text-small font-semibold tabular-nums text-white">{it.time}</span>
                      <span className="font-sans text-body text-on-teal">{it.text}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>

          {/* Route */}
          <div className="mt-16 border-t border-rule-dark pt-10">
            <h3 className="font-display text-title-m text-white">Getting there from Chennai</h3>
            <ol className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-3">
              {camp.route.map((stop, i) => (
                <li key={stop} className="flex items-center gap-3">
                  <span className={`rounded-pill px-4 py-2 font-sans text-small font-medium ${i === camp.route.length - 1 ? "bg-sand text-teal" : "text-white ring-1 ring-inset ring-rule-dark"}`}>{stop}</span>
                  {i < camp.route.length - 1 ? (
                    <span aria-hidden className="h-px w-5 bg-on-teal/50" />
                  ) : null}
                </li>
              ))}
            </ol>
            <p className="mt-5 font-sans text-small text-on-teal">{camp.routeNote}</p>
          </div>
        </div>
      </section>

      {/* Camp rule, and what is confirmed with each group */}
      <section aria-label="Before you come" className="py-section">
        <div className="wrap grid gap-grid lg:grid-cols-2">
          <div className="flex flex-col justify-between gap-10 rounded-card bg-sand-soft p-8 lg:p-10">
            <CircleMotif />
            <div>
              <h2 className="font-display text-title-l text-teal">Camp rule</h2>
              <p className="mt-3 text-lead text-ink">{camp.rule}</p>
            </div>
          </div>
          <div className="rounded-card bg-white p-8 lg:p-10">
            <h2 className="font-display text-title-l text-teal">Confirmed with you when you enquire</h2>
            <p className="mt-3 text-body text-muted">We share these details with each group before the camp.</p>
            <ul className="mt-6 border-t border-rule">
              {camp.toConfirm.map((t) => (
                <li key={t} className="border-b border-rule py-3 font-sans text-body text-ink">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <PageGallery heading={<>Life at <Accent>Aare</Accent></>} photos={camp.gallery.slice(1)} />

      <PageFaq heading={<>Camp <Accent>questions</Accent></>} items={camp.faqs} />

      <section aria-labelledby="others-heading" className="pb-section">
        <div className="wrap">
        <div className="flex flex-col gap-6 rounded-card bg-mist p-8 lg:flex-row lg:items-center lg:justify-between lg:p-10">
          <div>
            <h2 id="others-heading" className="font-display text-title-l text-teal">
              Other camp locations
            </h2>
            <p className="mt-2 font-sans text-small text-muted">Proposed for outbound programmes: {others.map((o) => o.name).join(" and ")}.</p>
          </div>
          <ButtonLink href="/camps" variant="secondary" arrow className="shrink-0">
            All camp locations
          </ButtonLink>
        </div>
        </div>
      </section>

      <EnquirySection heading="Join the next camp at Aare." lead="Tell us who's coming and which weekend suits you. We'll confirm the date, what the fee covers and the meeting point." defaults={prefill} whatsappMessage={whatsapp} />
      <Script data={place} />
    </>
  );
}
