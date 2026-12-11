import { Accent, ButtonLink, CircleMotif, Eyebrow } from "@/components/ui/primitives";

export default function NotFound() {
  return (
    <section aria-labelledby="page-heading" className="py-section">
      <div className="wrap max-w-[48rem]">
        <CircleMotif />
        <Eyebrow className="mt-10">Page not found</Eyebrow>
        <h1 id="page-heading" className="mt-5 font-display text-display-l text-teal">
          This page has <Accent>moved on</Accent>
        </h1>
        <p className="mt-6 text-lead text-muted">The link may be old, or the page may not exist yet. Start from our programmes or the home page.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/programmes" arrow>
            See all programmes
          </ButtonLink>
          <ButtonLink href="/" variant="secondary">
            Home
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
