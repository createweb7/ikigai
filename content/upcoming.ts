// Upcoming public programmes: fallback data when Sanity is not available.
//
// Empty on purpose: the brief says never invent dates, fees or availability, and
// the design deck says the dates in the PDF are samples for the layout. Real
// programmes are added in the Studio (/studio), or here as a fallback.
import type { UpcomingProgramme } from "./types";

export const upcomingProgrammes: UpcomingProgramme[] = [];

/**
 * The PDF's sample rows. ONLY for layout checks: shown when
 * NEXT_PUBLIC_SHOW_SAMPLE_EVENTS=1 is set locally. Never set it in production.
 */
export const sampleProgrammes: UpcomingProgramme[] = [
  {
    id: "sample-aare",
    title: "Aare Base Camp weekend",
    category: "camping",
    startDate: "2026-12-06",
    endDate: "2026-12-07",
    durationLabel: "Sat to Sun",
    location: "Aare Village",
    locationDetail: "Nagalapuram, AP",
    fee: "₹1,800",
    feeDetail: "Sample row",
    status: "upcoming",
    programme: "aare-base-camp",
    locationId: "aare",
  },
  {
    id: "sample-playback",
    title: "Playback Theatre open workshop",
    category: "theatre",
    startDate: "2026-12-13",
    durationLabel: "Saturday",
    location: "Chennai",
    locationDetail: "Venue to be announced",
    fee: "Fee on enquiry",
    feeDetail: "Open to all",
    status: "upcoming",
    programme: "theatre-based-learning",
  },
  {
    id: "sample-cashflow",
    title: "Cash Flow Game evening",
    category: "game",
    startDate: "2026-12-20",
    durationLabel: "Saturday",
    location: "Chennai",
    locationDetail: "Venue to be announced",
    fee: "Fee on enquiry",
    feeDetail: "Ages 16 and up",
    status: "full",
    programme: "money-intelligence-cash-flow-game",
  },
  {
    id: "sample-outbound",
    title: "Three-day outbound programme",
    category: "outbound",
    startDate: "2027-01-15",
    endDate: "2027-01-17",
    durationLabel: "3 days",
    location: "Kodaikanal",
    locationDetail: "Residential",
    fee: "By proposal",
    feeDetail: "For teams",
    status: "postponed",
    programme: "outbound-training-corporates",
    locationId: "kodaikanal",
  },
];
