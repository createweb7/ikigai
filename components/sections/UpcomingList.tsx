"use client";

import { withRupee } from "@/lib/rupee";

import { useId, useMemo, useState } from "react";
import { EnquireLink } from "@/components/ui/EnquireLink";
import type { EventStatus, ProgrammeCategory, UpcomingProgramme } from "@/content/types";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHS_LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

const categories: Record<ProgrammeCategory, { label: string; tag: string }> = {
  camping: { label: "Camping", tag: "bg-tag-camping" },
  theatre: { label: "Theatre", tag: "bg-tag-theatre" },
  game: { label: "Game-based", tag: "bg-tag-game" },
  outbound: { label: "Outbound", tag: "bg-tag-outbound" },
  corporate: { label: "Corporate", tag: "bg-sage" },
  other: { label: "Other", tag: "bg-sage" },
};

const statusLabel: Record<Exclude<EventStatus, "upcoming">, string> = {
  postponed: "Postponed",
  cancelled: "Cancelled",
  full: "Full",
};

/** "2026-12-06" → { day: "06", month: "Dec" } without timezone surprises. */
function splitDate(iso: string) {
  const [, m, d] = iso.split("-");
  return { day: d, month: MONTHS[Number(m) - 1] };
}

function Pill({ pressed, onClick, children }: { pressed: boolean; onClick: () => void; children: string }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={`rounded-pill px-[1.125rem] py-2.5 font-sans text-small font-medium transition-colors ${
        pressed ? "bg-forest text-white" : "text-ink ring-1 ring-inset ring-ink/25 hover:ring-ink"
      }`}
    >
      {children}
    </button>
  );
}

export function UpcomingList({ programmes }: { programmes: UpcomingProgramme[] }) {
  const monthId = useId();
  const [category, setCategory] = useState<ProgrammeCategory | "all">("all");
  const [month, setMonth] = useState("all");

  // Only offer filters that match something.
  const presentCategories = useMemo(
    () => (Object.keys(categories) as ProgrammeCategory[]).filter((c) => programmes.some((p) => p.category === c)),
    [programmes],
  );
  const months = useMemo(() => [...new Set(programmes.map((p) => p.startDate.slice(0, 7)))], [programmes]);

  const shown = programmes.filter(
    (p) => (category === "all" || p.category === category) && (month === "all" || p.startDate.startsWith(month)),
  );

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6">
        <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filter by type">
          <Pill pressed={category === "all"} onClick={() => setCategory("all")}>
            All
          </Pill>
          {presentCategories.map((c) => (
            <Pill key={c} pressed={category === c} onClick={() => setCategory(c)}>
              {categories[c].label}
            </Pill>
          ))}
        </div>
        <div className="relative">
          <label htmlFor={monthId} className="sr-only">
            Filter by month
          </label>
          <select
            id={monthId}
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            className="cursor-pointer appearance-none bg-transparent py-2 pl-2 pr-6 font-sans text-small font-semibold text-ink"
          >
            <option value="all">Any month</option>
            {months.map((m) => {
              const [y, mm] = m.split("-");
              return (
                <option key={m} value={m}>
                  {MONTHS_LONG[Number(mm) - 1]} {y}
                </option>
              );
            })}
          </select>
          <svg aria-hidden className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2" width="10" height="7" viewBox="0 0 10 7" fill="currentColor">
            <path d="M0 0h10L5 7z" />
          </svg>
        </div>
      </div>

      <p role="status" className="sr-only">
        {shown.length} {shown.length === 1 ? "programme" : "programmes"} shown
      </p>
      <ul className="border-t border-ink/80">
        {shown.length === 0 ? (
          <li className="border-b border-rule py-10 text-body text-copy">Nothing matches these filters.</li>
        ) : (
          shown.map((p) => {
            const { day, month: mon } = splitDate(p.startDate);
            const cat = categories[p.category];
            const cancelled = p.status === "cancelled";
            return (
              <li
                key={p.id}
                className="grid grid-cols-2 gap-x-6 gap-y-4 border-b border-rule py-7 lg:grid-cols-[11.25rem_minmax(0,26rem)_17rem_minmax(0,1fr)_auto] lg:items-center lg:gap-y-0"
              >
                <p className="col-span-2 flex items-baseline gap-3 lg:col-span-1 lg:block">
                  <span className={`font-condensed text-date text-ink ${cancelled ? "line-through decoration-2" : ""}`}>
                    {day} {mon}
                  </span>
                  {p.durationLabel ? (
                    <span className="font-sans text-label text-ink lg:mt-1 lg:block">{p.durationLabel}</span>
                  ) : null}
                </p>

                <div className="col-span-2 lg:col-span-1 lg:pr-8">
                  <p className="flex flex-wrap gap-2">
                    <span className={`rounded-pill px-3 py-1 font-sans text-label font-medium text-ink ${cat.tag}`}>{cat.label}</span>
                    {p.status !== "upcoming" ? (
                      <span className="rounded-pill bg-forest px-3 py-1 font-sans text-label font-semibold text-white">
                        {statusLabel[p.status]}
                      </span>
                    ) : null}
                  </p>
                  <h3 className="mt-2.5 font-display text-title-m text-ink">{p.title}</h3>
                  {p.shortDescription ? <p className="mt-2 text-small text-copy">{p.shortDescription}</p> : null}
                </div>

                <p>
                  <span className="block font-sans text-small font-semibold text-ink">{p.location}</span>
                  {p.locationDetail ? <span className="block text-small text-copy">{p.locationDetail}</span> : null}
                </p>

                <p>
                  {p.fee ? <span className="block font-sans text-small font-semibold text-ink">{withRupee(p.fee)}</span> : null}
                  {p.feeDetail ? <span className="block text-small text-copy">{p.feeDetail}</span> : null}
                </p>

                <div className="col-span-2 lg:col-span-1 lg:justify-self-end">
                  {cancelled ? (
                    <span className="font-sans text-small font-semibold text-copy">No longer running</span>
                  ) : (
                    <EnquireLink
                      prefill={{ programme: p.programme, location: p.locationId, eventTitle: p.title }}
                      aria-label={`Enquire about ${p.title}, ${day} ${mon}`}
                      className="px-[1.375rem] py-3"
                    >
                      Enquire
                    </EnquireLink>
                  )}
                </div>
              </li>
            );
          })
        )}
      </ul>
    </div>
  );
}
