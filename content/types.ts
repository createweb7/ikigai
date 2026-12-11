import type { StaticImageData } from "next/image";

/** The 11 programme landing pages (final developer brief, Part 1 §2). Each is also its URL slug. */
export type ProgrammeSlug =
  | "theatre-based-learning"
  | "outbound-training-college-students"
  | "outbound-training-school-students"
  | "outbound-training-corporates"
  | "outbound-training-business-groups"
  | "on-campus-training-schools-colleges"
  | "emotional-intelligence-training"
  | "guest-service-associate-training"
  | "workplace-behaviour-training"
  | "negotiation-skills-game"
  | "money-intelligence-cash-flow-game";

/**
 * Values of the enquiry form's Programme select: the 11 programmes, the camp, and the
 * umbrella areas that have no page of their own yet.
 */
export type ProgrammeId = ProgrammeSlug | "aare-base-camp" | "spiritual" | "personal" | "tqm" | "not-sure";

/** Values of the enquiry form's Location select. */
export type LocationId = "kodaikanal" | "bengaluru" | "aare" | "premises" | "not-sure";

/** Values of the enquiry form's "Who is this for" select. */
export type AudienceId = "school" | "college" | "corporate" | "business-group" | "hotel" | "individual" | "other";

export type EnquiryPrefill = {
  programme?: ProgrammeId;
  location?: LocationId;
  audience?: AudienceId;
  eventTitle?: string;
};

export type Photo = {
  src: StaticImageData;
  /** Describe what is in the photo. Never empty for real photos. */
  alt: string;
  /** CSS object-position, to keep faces and activity in frame when cropped. */
  position?: string;
};

/** Categories used to tag dated events in Upcoming. */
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
