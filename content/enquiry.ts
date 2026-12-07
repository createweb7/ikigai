import type { LocationId, ProgrammeId } from "./types";

/** Options for the Programme select, in display order. */
export const programmeOptions: { value: ProgrammeId; label: string }[] = [
  { value: "aare-camp", label: "Aare Base Camp weekend" },
  { value: "outbound-3day", label: "Three-day outbound programme" },
  { value: "inbound", label: "Inbound training at our premises" },
  { value: "theatre", label: "Theatre-based learning / Playback Theatre" },
  { value: "cash-flow", label: "Cash Flow Game" },
  { value: "game-based", label: "Game-based learning" },
  { value: "corporate", label: "Corporate & industry training" },
  { value: "spiritual", label: "Spiritual & inner development" },
  { value: "personal", label: "Personal & professional development" },
  { value: "tqm", label: "TQM training" },
  { value: "gsa", label: "Guest Service Associate training" },
  { value: "not-sure", label: "Not sure yet" },
];

/** Options for the Location select (fixed list from the brief). */
export const locationOptions: { value: LocationId; label: string }[] = [
  { value: "kodaikanal", label: "Kodaikanal" },
  { value: "bengaluru", label: "Bengaluru" },
  { value: "aare", label: "Andhra Pradesh – Aare" },
  { value: "premises", label: "At our premises" },
  { value: "not-sure", label: "Not sure" },
];

export const enquiryCopy = {
  heading: "Tell us about your group.",
  lead: "Send an enquiry and we'll reply by email with a programme idea, dates and a quote.",
  writeToUs: "Or write to us",
  submit: "Send enquiry",
  disclaimer: "Your enquiry goes straight to the IKIGAI inbox. Nothing is booked or paid online.",
};
