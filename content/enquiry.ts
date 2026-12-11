import type { AudienceId, LocationId, ProgrammeId, ProgrammeSlug } from "./types";

// Kept separate from content/programmes.ts so the form (and its lazy-loaded validator) does not
// pull in every photo. The Record type makes sure all 11 programmes are listed.
const programmeLabels: Record<ProgrammeSlug, string> = {
  "theatre-based-learning": "Theatre-Based Learning",
  "outbound-training-college-students": "Outbound camps for college students",
  "outbound-training-school-students": "Outbound camps for school students",
  "outbound-training-corporates": "Outbound training for corporates",
  "outbound-training-business-groups": "Outbound for business groups (BNI, Rotary)",
  "on-campus-training-schools-colleges": "On-campus training for schools & colleges",
  "emotional-intelligence-training": "Corporate training: Emotional Intelligence",
  "guest-service-associate-training": "Guest Service Associate (GSA) training",
  "workplace-behaviour-training": "Workplace behaviour & professional effectiveness",
  "negotiation-skills-game": "Game-based learning: Negotiation Skills",
  "money-intelligence-cash-flow-game": "Game-based learning: Money Intelligence (Cash Flow Game)",
};

/**
 * Options for the Programme select, grouped the way the site is organised:
 * the 11 programme pages, then the camp, then umbrella areas without a page yet.
 */
export const programmeGroups: { label: string; options: { value: ProgrammeId; label: string }[] }[] = [
  {
    label: "Programmes",
    options: (Object.entries(programmeLabels) as [ProgrammeSlug, string][]).map(([value, label]) => ({ value, label })),
  },
  { label: "Camps", options: [{ value: "aare-base-camp", label: "Aare Base Camp" }] },
  {
    label: "Other areas",
    options: [
      { value: "spiritual", label: "Spiritual & inner development" },
      { value: "personal", label: "Personal & professional development" },
      { value: "tqm", label: "TQM training" },
      { value: "not-sure", label: "Not sure yet" },
    ],
  },
];

export const programmeOptions = programmeGroups.flatMap((g) => g.options);

/** "Who is this for" (brief §11: "a common enquiry form with audience type…"). */
export const audienceOptions: { value: AudienceId; label: string }[] = [
  { value: "school", label: "A school" },
  { value: "college", label: "A college or university" },
  { value: "corporate", label: "A company or industry" },
  { value: "business-group", label: "A business group (BNI, Rotary, association)" },
  { value: "hotel", label: "A hotel or resort" },
  { value: "individual", label: "Myself, friends or family" },
  { value: "other", label: "Other" },
];

/** Options for the Location select. */
export const locationOptions: { value: LocationId; label: string }[] = [
  { value: "premises", label: "At our premises (inbound)" },
  { value: "aare", label: "Nagalapuram – Aare Base Camp" },
  { value: "kodaikanal", label: "Kodaikanal" },
  { value: "bengaluru", label: "Bengaluru" },
  { value: "not-sure", label: "Not sure" },
];

export const enquiryCopy = {
  heading: "Let's design a learning experience for your group.",
  lead: "Tell us about your institution, organisation or group. We will work with you to identify a suitable programme, format and learning objective.",
  writeToUs: "Or reach us directly",
  submit: "Send enquiry",
  disclaimer: "Your enquiry goes straight to the IKIGAI inbox. Nothing is booked or paid online.",
};
