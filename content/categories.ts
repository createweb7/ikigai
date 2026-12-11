// The nine programme categories: IKIGAI's broader offering, kept from the existing website
// (final brief, Part 3 A). The 11 programme pages sit beneath them; the categories are not
// replaced by the pages.
import { photos } from "./photos";
import type { CategoryId } from "./programmes";
import type { Photo, ProgrammeId } from "./types";

export type Category = {
  id: CategoryId;
  letter: string;
  title: string;
  text: string;
  mode: string;
  photo?: Photo;
  /** A page for the whole area, when there is one (camping → the camp page) */
  href?: string;
  /** Programme select value for areas without their own page */
  enquiry?: ProgrammeId;
};

export const categories: Category[] = [
  {
    id: "inbound-outbound",
    letter: "A",
    title: "Inbound & Outbound Training",
    text: "At your campus or ours, built around your group.",
    mode: "Inbound and outbound",
    photo: photos.collegeCircle,
  },
  {
    id: "theatre",
    letter: "B",
    title: "Theatre-Based Learning",
    text: "Playback Theatre and psychodrama for teams and classrooms.",
    mode: "Inbound and outbound",
    photo: photos.theatreStage,
  },
  {
    id: "game-based",
    letter: "C",
    title: "Game-Based Learning",
    text: "Simulations, including the Cash Flow Game.",
    mode: "Inbound and public sessions",
    photo: photos.cashFlow,
  },
  {
    id: "corporate-industry",
    letter: "D",
    title: "Corporate & Industry Training",
    text: "Leadership, communication and emotional intelligence.",
    mode: "Inbound and outbound",
    photo: photos.eiSession,
  },
  {
    id: "spiritual",
    letter: "E",
    title: "Spiritual & Inner Development",
    text: "Mindfulness, meditation and reflection.",
    mode: "Outbound",
    photo: photos.meditation,
    enquiry: "spiritual",
  },
  {
    id: "personal-professional",
    letter: "F",
    title: "Personal & Professional Development",
    text: "Personality, time management and first-time managers.",
    mode: "Inbound and public sessions",
    photo: photos.classroom,
    enquiry: "personal",
  },
  {
    id: "camping",
    letter: "G",
    title: "Camping & Hiking",
    text: "Aare Base Camp and guided treks.",
    mode: "Public camps and private groups",
    photo: photos.aareWaterfall,
    href: "/camps/aare-base-camp",
    enquiry: "aare-base-camp",
  },
  {
    id: "tqm",
    letter: "H",
    title: "TQM Training",
    text: "Total Quality Management for factories, in Tamil and English.",
    mode: "Inbound",
    enquiry: "tqm",
  },
  {
    id: "gsa",
    letter: "I",
    title: "Guest Service Associate Training",
    text: "Grooming, etiquette and guest handling for hotels and retail.",
    mode: "Inbound",
    photo: photos.gsaCircle,
  },
];

export function getCategory(id: CategoryId) {
  return categories.find((c) => c.id === id)!;
}
