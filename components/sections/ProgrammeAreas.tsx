import { SectionHeader } from "@/components/ui/SectionHeader";
import { programmeAreas } from "@/content/home";

export function ProgrammeAreas() {
  return (
    <section id="areas" aria-labelledby="areas-heading" className="pb-section">
      <div className="wrap">
        <SectionHeader headingId="areas-heading" heading={programmeAreas.heading}>
          {programmeAreas.intro}
        </SectionHeader>

        <ol className="mt-stack grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
          {programmeAreas.items.map((area) => (
            <li key={area.letter} className="grid grid-cols-[2.25rem_1fr] border-t border-rule pb-10 pt-7 lg:grid-cols-[3.625rem_1fr]">
              <span aria-hidden className="pt-1 font-sans text-[1.125rem] font-semibold text-ember-text">
                {area.letter}
              </span>
              <div>
                <h3 className="font-display text-title-m text-ink">
                  <span className="sr-only">{area.letter}. </span>
                  {area.title}
                </h3>
                <p className="mt-3 text-body text-copy">{area.text}</p>
                <p className="mt-3 font-sans text-label font-semibold text-moss">{area.mode}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
