// "Who we work with": the audience pathways (final brief §3 and Part 2 §5).
import { photos } from "./photos";
import type { AudienceId, Photo, ProgrammeSlug } from "./types";

export type Audience = {
  id: AudienceId;
  label: string;
  text: string;
  photo: Photo;
  programmes: ProgrammeSlug[];
};

export const audiences: Audience[] = [
  {
    id: "school",
    label: "Schools",
    text: "Student camps and on-campus programmes that develop confidence, teamwork, communication and essential life skills.",
    photo: photos.campGroup,
    programmes: ["outbound-training-school-students", "on-campus-training-schools-colleges", "theatre-based-learning"],
  },
  {
    id: "college",
    label: "Colleges",
    text: "Outbound camps, campus readiness and experiential programmes that prepare students for personal and professional challenges.",
    photo: photos.collegeCircle,
    programmes: [
      "outbound-training-college-students",
      "on-campus-training-schools-colleges",
      "money-intelligence-cash-flow-game",
      "negotiation-skills-game",
    ],
  },
  {
    id: "corporate",
    label: "Corporates & industries",
    text: "Emotional intelligence, workplace behaviour, leadership, team development and professional effectiveness.",
    photo: photos.boardroomSession,
    programmes: ["outbound-training-corporates", "emotional-intelligence-training", "workplace-behaviour-training"],
  },
  {
    id: "business-group",
    label: "Business groups",
    text: "Outdoor fellowship and collaborative experiences for BNI, Rotary Clubs and professional associations.",
    photo: photos.campusHills,
    programmes: ["outbound-training-business-groups", "negotiation-skills-game", "money-intelligence-cash-flow-game"],
  },
  {
    id: "hotel",
    label: "Hotels & resorts",
    text: "Guest Service Associate training and service-behaviour development.",
    photo: photos.gsaCircle,
    programmes: ["guest-service-associate-training", "workplace-behaviour-training"],
  },
];
