import { EnquireLink } from "@/components/ui/EnquireLink";
import { Accent, SectionHeading } from "@/components/ui/primitives";
import { upcomingCopy } from "@/content/home";
import { getUpcomingProgrammes } from "@/lib/upcoming";
import { UpcomingList } from "./UpcomingList";

/**
 * Upcoming public programmes, kept from the existing site with its public/private
 * distinction (brief Part 3 C): public dates anyone can join, and private dates on request.
 */
export async function Upcoming() {
  const programmes = await getUpcomingProgrammes();
  return (
    <section id="upcoming" aria-labelledby="upcoming-heading" className="py-section">
      <div className="wrap">
        <SectionHeading id="upcoming-heading" eyebrow="Calendar" heading={<>Upcoming <Accent>programmes</Accent></>} intro={upcomingCopy.intro} />

        <div className="mt-stack">
          {programmes.length > 0 ? (
            <UpcomingList programmes={programmes} />
          ) : (
            <p className="rounded-card bg-white px-7 py-10 text-lead text-ink">{upcomingCopy.empty}</p>
          )}
        </div>

        <div className="mt-8 flex flex-col gap-5 rounded-card bg-mist p-7 sm:flex-row sm:items-center sm:justify-between lg:px-10">
          <p className="font-display text-title-s text-teal">{upcomingCopy.privatePrompt}</p>
          <EnquireLink variant="primary" arrow prefill={{ programme: "not-sure" }} className="shrink-0">
            {upcomingCopy.privateLink}
          </EnquireLink>
        </div>
      </div>
    </section>
  );
}
