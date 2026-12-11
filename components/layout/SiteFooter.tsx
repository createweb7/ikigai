import { cacheLife } from "next/cache";
import Link from "next/link";
import { campLocations } from "@/content/camps";
import { programmes } from "@/content/programmes";
import { site, whatsappHref } from "@/content/site";
import { Logo } from "@/components/ui/Logo";
import { CircleMotif } from "@/components/ui/primitives";

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await currentYear();
  return (
    <footer className="bg-teal-deep text-white" data-band="teal">
      <div className="wrap py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.4fr)_minmax(0,0.9fr)_minmax(0,1fr)] lg:gap-10">
          <div>
            <Logo tone="white" className="w-[5.5rem]" sizes="88px" />
            <p className="mt-6 font-display text-title-m text-white">{site.tagline}.</p>
            <p className="mt-2 font-sans text-small text-on-teal">{site.supporting}</p>
            <CircleMotif className="mt-8" size={2.25} tone="dark" />
          </div>

          <div>
            <h2 className="font-sans text-small font-semibold text-sand">Programmes</h2>
            <ul className="mt-4 grid gap-x-6 gap-y-2 font-sans text-small text-on-teal sm:grid-cols-2">
              {programmes.map((p) => (
                <li key={p.slug}>
                  <Link href={`/programmes/${p.slug}`} className="hover:text-white hover:underline">
                    {p.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-sans text-small font-semibold text-sand">Explore</h2>
            <ul className="mt-4 space-y-2 font-sans text-small text-on-teal">
              <li>
                <Link href="/programmes" className="hover:text-white hover:underline">All nine programme areas</Link>
              </li>
              {campLocations
                .filter((c) => c.status === "available")
                .map((c) => (
                  <li key={c.slug}>
                    <Link href={`/camps/${c.slug}`} className="hover:text-white hover:underline">{c.name}</Link>
                  </li>
                ))}
              <li>
                <Link href="/camps" className="hover:text-white hover:underline">IKIGAI Camps</Link>
              </li>
              <li>
                <Link href="/#upcoming" className="hover:text-white hover:underline">Upcoming programmes</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white hover:underline">About IKIGAI and the founder</Link>
              </li>
              <li>
                <Link href="/#faq" className="hover:text-white hover:underline">FAQ</Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-sans text-small font-semibold text-sand">Contact</h2>
            <ul className="mt-4 space-y-2 font-sans text-small text-on-teal">
              <li>Chennai, India</li>
              <li>
                <a href={site.phoneHref} className="hover:text-white hover:underline">{site.phoneDisplay}</a>
              </li>
              <li>
                <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline">
                  WhatsApp<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="break-all hover:text-white hover:underline">{site.email}</a>
              </li>
            </ul>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 font-sans text-small">
              {site.social.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">
                    {s.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-rule-dark pt-6 font-sans text-label text-on-teal sm:flex-row sm:justify-between">
          <p>
            © {year} {site.name}. Enquiries only: nothing is booked or paid on this website.
          </p>
          {/* TODO(launch): Privacy policy, Terms and Cancellation & refund links once the texts exist (brief §11). */}
          <p>Experiential learning and life skills, Chennai.</p>
        </div>
      </div>
    </footer>
  );
}
