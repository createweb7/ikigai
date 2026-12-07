import { cacheLife } from "next/cache";
import { Logo } from "@/components/ui/Logo";
import { EnquireLink } from "@/components/ui/EnquireLink";
import { footer, site } from "@/content/site";

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

const linkClass = "text-body text-white/90 underline-offset-4 hover:text-white hover:underline";

export async function Footer() {
  const year = await currentYear();
  return (
    <footer className="bg-forest pt-section text-white" data-band="forest">
      <div className="wrap">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_17.25rem_17.25rem_15rem] lg:gap-0">
          <div>
            <Logo tone="white" className="w-[5.5rem]" sizes="88px" />
            <p className="mt-6 max-w-[18rem] text-body text-mist">{site.summary}</p>
          </div>

          <nav aria-label="Programmes">
            <h2 className="font-sans text-small font-semibold text-gold">Programmes</h2>
            <ul className="mt-5 space-y-2">
              {footer.programmes.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className={linkClass}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="On this page">
            <h2 className="font-sans text-small font-semibold text-gold">On this page</h2>
            <ul className="mt-5 space-y-2">
              {footer.onThisPage.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className={linkClass}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-sans text-small font-semibold text-gold">Talk to us</h2>
            <ul className="mt-5 space-y-2">
              <li>
                <EnquireLink variant="plain" className={linkClass}>
                  Send an enquiry
                </EnquireLink>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className={linkClass}>
                  {site.email}
                </a>
              </li>
              <li>
                <a href={site.phoneHref} className={linkClass}>
                  {site.phoneDisplay}
                </a>
              </li>
              {site.social.map((s) => (
                <li key={s.label}>
                  <a href={s.href} className={linkClass} target="_blank" rel="noopener noreferrer">
                    {s.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-20 flex flex-wrap justify-between gap-4 border-t border-rule-dark py-8 font-sans text-small text-mist">
          <p>© {year} IKIGAI Training Academy</p>
          {/* Privacy and Terms links go here once the texts exist (launch checklist). */}
        </div>
      </div>
    </footer>
  );
}
