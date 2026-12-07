import type { ReactNode } from "react";

/** Big heading on the left, short serif note top-right (as in the PDF). */
export function SectionHeader({
  headingId,
  heading,
  children,
}: {
  /** id of the h2, for the section's aria-labelledby */
  headingId: string;
  heading: string;
  children?: ReactNode;
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
      <h2 id={headingId} className="font-display text-display-l text-ink lg:col-span-8">
        {heading}
      </h2>
      {children ? (
        <p className="max-w-[26rem] text-body text-copy lg:col-span-4 lg:pt-1 lg:text-[1.1875rem] lg:leading-[1.6]">
          {children}
        </p>
      ) : null}
    </div>
  );
}
