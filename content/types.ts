import type { StaticImageData } from "next/image";

/** Values of the enquiry form's Programme select. Every Enquire button pre-selects one. */
export type ProgrammeId =
  | "aare-camp"
  | "outbound-3day"
  | "inbound"
  | "theatre"
  | "game-based"
  | "cash-flow"
  | "corporate"
  | "spiritual"
  | "personal"
  | "tqm"
  | "gsa"
  | "not-sure";

/** Values of the enquiry form's Location select. */
export type LocationId = "kodaikanal" | "bengaluru" | "aare" | "premises" | "not-sure";

export type EnquiryPrefill = { programme?: ProgrammeId; location?: LocationId; eventTitle?: string };

export type Photo = {
  src: StaticImageData;
  /** Describe what is in the photo. Never empty for real photos. */
  alt: string;
  /** CSS object-position, to keep faces and activity in frame when cropped. */
  position?: string;
};

export type ProgrammeCategory = "camping" | "theatre" | "game" | "outbound" | "corporate" | "other";

export type EventStatus = "upcoming" | "postponed" | "cancelled" | "full";

/** One dated public programme in the Upcoming section. Mirrors the Sanity "programme" schema. */
export type UpcomingProgramme = {
  id: string;
  title: string;
  category: ProgrammeCategory;
  /** ISO date, YYYY-MM-DD */
  startDate: string;
  /** ISO date, YYYY-MM-DD; the day the programme ends (same as start for one-day events) */
  endDate?: string;
  /** Free text under the date, e.g. "Sat to Sun" or "3 days" */
  durationLabel?: string;
  location: string;
  locationDetail?: string;
  /** Only when confirmed. Free text, e.g. "₹1,800" or "Fee on enquiry" */
  fee?: string;
  feeDetail?: string;
  shortDescription?: string;
  status: EventStatus;
  programme: ProgrammeId;
  locationId?: LocationId;
  image?: { url: string; alt: string };
};

export type FaqItem = { q: string; a: string };
export type FaqTopic = { id: string; label: string; items: FaqItem[] };
