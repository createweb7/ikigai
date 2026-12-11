"use client";

import { useId, useMemo, useState } from "react";
import { EnquireLink } from "@/components/ui/EnquireLink";
import type { EventStatus, ProgrammeCategory, UpcomingProgramme } from "@/content/types";
import { withRupee } from "@/lib/rupee";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHS_LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

const categoryLabel: Record<ProgrammeCategory, string> = {
  camping: "Camping",
  theatre: "Theatre",
  game: "Game-based",
  outbound: "Outbound",
  corporate: "Corporate",
  other: "Other",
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
      className={`rounded-pill px-4 py-2 font-sans text-small font-medium transition-colors ${
        pressed ? "bg-teal text-white" : "bg-white text-teal ring-1 ring-inset ring-rule hover:ring-teal"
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
    () => (Object.keys(categoryLabel) as ProgrammeCategory[]).filter((c) => programmes.some((p) => p.category === c)),
    [programmes],
  );
  const months = useMemo(() => [...new Set(programmes.map((p) => p.startDate.slice(0, 7)))], [programmes]);

  const shown = programmes.filter(
    (p) => (category === "all" || p.category === category) && (month === "all" || p.startDate.startsWith(month)),
  );

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by type">
          <Pill pressed={category === "all"} onClick={() => setCategory("all")}>
            All
          </Pill>
          {presentCategories.map((c) => (
            <Pill key={c} pressed={category === c} onClick={() => setCategory(c)}>
              {categoryLabel[c]}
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
            className="cursor-pointer appearance-none rounded-pill bg-white py-2 pl-4 pr-9 font-sans text-small font-semibold text-teal ring-1 ring-inset ring-rule"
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
          <svg aria-hidden className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-teal" width="10" height="7" viewBox="0 0 10 7" fill="currentColor">
            <path d="M0 0h10L5 7z" />
          </svg>
        </div>
      </div>

      <p role="status" className="sr-only">
        {shown.length} {shown.length === 1 ? "programme" : "programmes"} shown
      </p>
      <ul className="border-t border-teal/70">
        {shown.length === 0 ? (
          <li className="border-b border-rule py-10 text-body text-muted">Nothing matches these filters.</li>
        ) : (
          shown.map((p) => {
            const { day, month: mon } = splitDate(p.startDate);
            const cancelled = p.status === "cancelled";
            return (
              <li
                key={p.id}
                className="grid grid-cols-2 gap-x-6 gap-y-4 border-b border-rule py-7 lg:grid-cols-[9rem_minmax(0,1fr)_14rem_12rem_auto] lg:items-center lg:gap-y-0"
              >
                <p className="col-span-2 flex items-baseline gap-3 lg:col-span-1 lg:block">
                  <span className={`font-display text-display-m leading-none text-teal ${cancelled ? "line-through decoration-2" : ""}`}>{day}</span>
                  <span className="font-display text-title-s italic text-teal-soft lg:ml-2">{mon}</span>
                  {p.durationLabel ? <span className="font-sans text-label text-muted lg:mt-2 lg:block">{p.durationLabel}</span> : null}
                </p>

                <div className="col-span-2 lg:col-span-1 lg:pr-8">
                  <p className="flex flex-wrap gap-2">
                    <span className="rounded-pill bg-mist px-3 py-1 font-sans text-label font-medium text-teal">{categoryLabel[p.category]}</span>
                    {p.status !== "upcoming" ? (
                      <span className="rounded-pill bg-teal px-3 py-1 font-sans text-label font-semibold text-white">{statusLabel[p.status]}</span>
                    ) : null}
                  </p>
                  <h3 className="mt-2.5 font-display text-title-m text-teal">{p.title}</h3>
                  {p.shortDescription ? <p className="mt-2 font-sans text-small text-muted">{p.shortDescription}</p> : null}
                </div>

                <p>
                  <span className="block font-sans text-small font-semibold text-ink">{p.location}</span>
                  {p.locationDetail ? <span className="block font-sans text-small text-muted">{p.locationDetail}</span> : null}
                </p>

                <p>
                  {p.fee ? <span className="block font-sans text-small font-semibold text-ink">{withRupee(p.fee)}</span> : null}
                  {p.feeDetail ? <span className="block font-sans text-small text-muted">{p.feeDetail}</span> : null}
                </p>

                <div className="col-span-2 lg:col-span-1 lg:justify-self-end">
                  {cancelled ? (
                    <span className="font-sans text-small font-semibold text-muted">No longer running</span>
                  ) : (
                    <EnquireLink
                      prefill={{ programme: p.programme, location: p.locationId, eventTitle: p.title }}
                      aria-label={`Enquire about ${p.title}, ${day} ${mon}`}
                      className="px-5 py-3"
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
