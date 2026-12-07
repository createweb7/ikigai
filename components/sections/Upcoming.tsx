import { SectionHeader } from "@/components/ui/SectionHeader";
import { EnquireLink } from "@/components/ui/EnquireLink";
import { upcomingCopy } from "@/content/home";
import { getUpcomingProgrammes } from "@/lib/upcoming";
import { UpcomingList } from "./UpcomingList";

export async function Upcoming() {
  const programmes = await getUpcomingProgrammes();
  return (
    <section id="upcoming" aria-labelledby="upcoming-heading" className="bg-paper py-section">
      <div className="wrap">
        <SectionHeader headingId="upcoming-heading" heading={upcomingCopy.heading}>
          {upcomingCopy.intro}
        </SectionHeader>

        <div className="mt-stack">
          {programmes.length > 0 ? (
            <UpcomingList programmes={programmes} />
          ) : (
            <p className="border-y border-ink/80 py-10 text-lead text-ink">{upcomingCopy.empty}</p>
          )}
        </div>

        <p className="mt-8 text-body text-copy">
          {upcomingCopy.privatePrompt}{" "}
          <EnquireLink variant="underline" prefill={{ programme: "not-sure" }}>
            {upcomingCopy.privateLink}
          </EnquireLink>
        </p>
      </div>
    </section>
  );
}
