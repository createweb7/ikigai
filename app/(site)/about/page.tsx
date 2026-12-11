import { EnquirySection } from "@/components/enquiry/EnquirySection";
import { orgId, Script } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/page/parts";
import { EnquireLink } from "@/components/ui/EnquireLink";
import { Accent, CircleMotif, Eyebrow, PhotoTile } from "@/components/ui/primitives";
import { about, founder } from "@/content/founder";
import { method } from "@/content/programmes";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { siteUrl } from "@/lib/site-url";

export const metadata = pageMetadata({
  title: "About IKIGAI and founder Suresh Ramakrishnan",
  description:
    "IKIGAI Training Academy is an experiential learning and human development organisation in Chennai, founded by Suresh Ramakrishnan: corporate trainer, theatre-based learning facilitator and mentor with over 26 years of experience.",
  path: "/about",
  image: founder.photo,
});

export default function AboutPage() {
  const linkedin = site.social.find((s) => s.label === "LinkedIn");
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: founder.name,
    jobTitle: founder.role,
    description: founder.bio[0],
    worksFor: { "@id": orgId() },
    url: new URL("/about", siteUrl()).toString(),
    ...(linkedin ? { sameAs: [linkedin.href] } : {}),
    alumniOf: [{ "@type": "CollegeOrUniversity", name: "Loyola College, Chennai" }],
  };

  return (
    <>
      <Breadcrumbs trail={[{ label: "Home", href: "/" }, { label: "About", href: "/about" }]} />

      {/* About IKIGAI */}
      <section aria-labelledby="page-heading" className="pb-section pt-8 lg:pt-12">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow>{about.heading}</Eyebrow>
            <h1 id="page-heading" className="mt-5 font-display text-display-xl text-teal">
              Learning that brings out <Accent>the best in people</Accent>
            </h1>
          </div>
          <div className="lg:col-span-5 lg:self-end">
            <p className="text-lead text-ink">{about.lead}</p>
            {about.body.map((b) => (
              <p key={b} className="mt-4 text-body text-muted">
                {b}
              </p>
            ))}
          </div>
        </div>

        <div className="wrap mt-16">
          <ol className="grid gap-px overflow-hidden rounded-card bg-rule sm:grid-cols-2 lg:grid-cols-4">
            {method.steps.map((s, i) => (
              <li key={s.title} className="bg-white p-7">
                <span className="font-display text-title-l italic text-teal-soft">{i + 1}</span>
                <h2 className="mt-4 font-display text-title-m text-teal">{s.title}</h2>
                <p className="mt-2 font-sans text-small text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Vision */}
      <section aria-labelledby="vision-heading" className="bg-teal py-section text-white" data-band="teal">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow tone="light">Our vision</Eyebrow>
            <h2 id="vision-heading" className="mt-5 font-display text-display-l text-white">
              {about.vision.heading}
            </h2>
            <CircleMotif className="mt-10" tone="dark" />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            {about.vision.body.map((b, i) => (
              <p key={b} className={i === 0 ? "text-lead text-white" : "mt-5 text-body text-on-teal"}>
                {b}
              </p>
            ))}
            <p className="mt-10 border-t border-rule-dark pt-6 font-display text-title-s italic text-sand">{about.meaning}</p>
          </div>
        </div>
      </section>

      {/* Founder */}
      <section id="founder" aria-labelledby="founder-heading" className="py-section">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <PhotoTile photo={founder.photo} sizes="(min-width: 1024px) 40vw, calc(100vw - 2.5rem)" className="aspect-[4/5]" />
              <ul className="mt-6 flex flex-wrap gap-2">
                {founder.titles.map((t) => (
                  <li key={t} className="rounded-pill bg-mist px-4 py-2 font-sans text-small font-medium text-teal">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Eyebrow>{founder.role}</Eyebrow>
            <h2 id="founder-heading" className="mt-5 font-display text-display-l text-teal">
              {founder.name}
            </h2>
            <blockquote className="mt-8 border-l-2 border-sand pl-6">
              <p className="font-display text-title-l italic text-teal">{founder.tagline}</p>
            </blockquote>
            {founder.bio.map((b, i) => (
              <p key={b} className={`max-w-[40rem] ${i === 0 ? "mt-9 text-lead text-ink" : "mt-5 text-body text-muted"}`}>
                {b}
              </p>
            ))}

            <h3 className="mt-14 font-display text-title-l text-teal">Areas of expertise</h3>
            <ul className="mt-6 border-t border-rule">
              {founder.approach.map((a) => (
                <li key={a.title} className="border-b border-rule py-5">
                  <h4 className="font-sans text-title-s font-semibold text-ink">{a.title}</h4>
                  <p className="mt-2 max-w-[40rem] text-body text-muted">{a.text}</p>
                </li>
              ))}
            </ul>

            <div className="mt-14 grid gap-10 sm:grid-cols-2">
              <div>
                <h3 className="font-display text-title-m text-teal">Qualifications</h3>
                <ul className="mt-5 grid gap-4">
                  {founder.qualifications.map((q) => (
                    <li key={q.title}>
                      <p className="font-sans text-small font-semibold text-ink">{q.title}</p>
                      <p className="font-sans text-small text-muted">
                        {q.by}
                        {"note" in q && q.note ? `, ${q.note}` : ""}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-display text-title-m text-teal">Certifications</h3>
                <ul className="mt-5 grid gap-4">
                  {founder.certifications.map((c) => (
                    <li key={c.title}>
                      <p className="font-sans text-small font-semibold text-ink">{c.title}</p>
                      <p className="font-sans text-small text-muted">{c.by}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <h3 className="mt-14 font-display text-title-m text-teal">Training focus</h3>
            <ul className="mt-5 flex flex-wrap gap-2">
              {founder.focus.map((f) => (
                <li key={f} className="rounded-pill bg-white px-4 py-2 font-sans text-small text-teal ring-1 ring-inset ring-rule">
                  {f}
                </li>
              ))}
            </ul>

            <h3 className="mt-14 font-display text-title-m text-teal">Experience beyond training</h3>
            {founder.experience.map((e) => (
              <p key={e} className="mt-4 max-w-[40rem] text-body text-muted">
                {e}
              </p>
            ))}

            <div className="mt-10">
              <EnquireLink arrow>Invite Suresh to work with your group</EnquireLink>
            </div>
          </div>
        </div>
      </section>

      <EnquirySection />
      <Script data={person} />
    </>
  );
}
